/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

/**
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import { GeminiAPIProvider } from "./gemini/contexts/GeminiAPIContext";
import { VoiceCommandAgent } from './VoiceCommandAgent';
import { Content, FunctionCall } from '@google/genai';
import {
  Resource,
  RoofingAction,
  TimelineEntry,
  ProcessResult,
  Job,
  ROOFING_ACTIONS,
  STARTING_RESOURCES,
  PRESELECTED_RESOURCES,
  EXAMPLE_JOBS,
  PROCESS_SYSTEM_INSTRUCTION,
  PROCESS_RESPONSE_SCHEMA,
  JOB_VERIFICATION_SYSTEM_INSTRUCTION,
  VERIFICATION_RESPONSE_SCHEMA,
  generateOperationsTools,
  buildOperationsAgentSystemInstruction,
  NANCYE_ADMIN_SYSTEM_INSTRUCTION,
} from './constants';
import { auth, db, loginWithGoogle, handleFirestoreError, OperationType } from './src/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { 
  collection, 
  onSnapshot, 
  setDoc, 
  doc, 
  query, 
  orderBy, 
  Timestamp
} from 'firebase/firestore';
import { 
  User as UserIcon, 
  LogOut, 
  Mic, 
  Shield, 
  MessageSquare,
  Phone,
  Layers,
  Map,
  Database,
  FileText,
  Info,
  Sliders,
  Globe,
  Network,
  Home
} from 'lucide-react';
import { IntelligenceMapView } from './src/components/IntelligenceMapView';
import { HailDatabaseView } from './src/components/HailDatabaseView';
import { MassCityPagesView } from './src/components/MassCityPagesView';
import { AboutSovereignView } from './src/components/AboutSovereignView';
import { RoofingWebsiteView } from './src/components/RoofingWebsiteView';
import { IntelligenceGraphView } from './src/components/IntelligenceGraphView';
import { PropertyIntelligence } from './src/components/PropertyIntelligence';

// ============================================================================
// Ingredient Normalization Helper
// ============================================================================

/**
 * Normalizes ingredient names for case/spacing/symbol insensitive comparison.
 * Removes all non-alphanumeric characters and converts to lowercase.
 */
function normalizeResourceName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Finds a resource in the inventory using normalized name comparison.
 * Returns the actual inventory item if found, null otherwise.
 */
function findResourceInInventory(name: string, inventory: Resource[]): Resource | null {
  const normalizedSearch = normalizeResourceName(name);
  return inventory.find(ing => normalizeResourceName(ing.name) === normalizedSearch) || null;
}

/**
 * Checks if a resource already exists in the inventory using normalized comparison.
 */
function isDuplicateResource(name: string, inventory: Resource[]): boolean {
  return findResourceInInventory(name, inventory) !== null;
}

// ============================================================================
// Ingredient Tile Component
// ============================================================================

interface ResourceTileProps {
  resource: Resource;
  isSelected: boolean;
  isActive: boolean;
  isDisabled: boolean;
  onClick: () => void;
}

function ResourceTile({ resource, isSelected, isActive, isDisabled, onClick }: ResourceTileProps) {
  return (
    <button
      className={`ingredient-tile ${isSelected ? 'selected' : ''} ${isActive ? 'active' : ''}`}
      onClick={onClick}
      title={resource.name}
      data-resource={resource.name}
      disabled={isDisabled}
    >
      <span className="emoji">{resource.emoji}</span>
      <span className="name">{resource.name}</span>
    </button>
  );
}

// ============================================================================
// Action Tile Component
// ============================================================================

interface ActionTileProps {
  action: RoofingAction;
  isActive: boolean;
  isDisabled: boolean;
  onClick: () => void;
}

function ActionTile({ action, isActive, isDisabled, onClick }: ActionTileProps) {
  return (
    <button
      className={`action-tile ${isActive ? 'active' : ''}`}
      onClick={onClick}
      disabled={isDisabled}
      title={action.displayName}
      data-action={action.name}
    >
      <span className="emoji">{action.emoji}</span>
      <span className="name">{action.name}()</span>
    </button>
  );
}

// ============================================================================
// Timeline Item Component
// ============================================================================

interface TimelineItemProps {
  entry: TimelineEntry;
}

function TimelineItem({ entry }: TimelineItemProps) {
  const hasAction = entry.action && entry.resources;
  const hasText = entry.text;
  const isLoading = hasAction && entry.result === null;

  // Text-only entry
  if (hasText && !hasAction) {
    return (
      <div className="timeline-item timeline-text-only">
        <div className="timeline-text-content">
          {entry.text}
        </div>
      </div>
    );
  }

  // Action entry (possibly with text)
  return (
    <div className={`timeline-item ${isLoading ? 'loading' : ''}`}>
      {hasText && (
        <div className="timeline-text-content">
          {entry.text}
        </div>
      )}
      {entry.imageUrl && (
        <div className="timeline-image">
          <img src={entry.imageUrl} alt="Generated Blueprint" referrerPolicy="no-referrer" />
        </div>
      )}
      {hasAction && (
        <>
          <div className="timeline-action">
            <span className="action-name">{entry.action}(</span>
            <span className="action-args">{entry.resources?.join(', ')}</span>
            <span className="action-name">)</span>
          </div>
          <div className="timeline-result">
            <span className="timeline-result-arrow">↳</span>
            {isLoading ? (
              <span className="spinner">⏳</span>
            ) : (
              <>
                <span className="result-emoji">{entry.result!.emoji}</span>
                <span className="result-name">{entry.result!.name}</span>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================================
// Order Card Component
// ============================================================================

interface JobCardProps {
  job: Job;
  isDisabled: boolean;
  onPickUp: (jobId: string) => void;
  onClick: () => void;
}

function JobCard({ job, isDisabled, onPickUp, onClick }: JobCardProps) {
  const statusClass = job.status === 'completed' ? 'completed' :
    job.status === 'failed' ? 'failed' :
      job.status === 'in_progress' ? 'in-progress' : 'not-started';

  const difficultyClass = job.difficulty ? `difficulty-${job.difficulty}` : '';

  return (
    <div 
      className={`order-card ${statusClass} ${isDisabled ? 'disabled' : ''}`}
      onClick={() => !isDisabled && onClick()}
    >
      {job.difficulty && (
        <div className={`order-difficulty ${difficultyClass}`}>
          {job.difficulty}
        </div>
      )}
      <div className="order-emoji">{job.emoji}</div>
      <div className="order-name">{job.name}</div>
      <div className="order-status">
        {job.status === 'completed' && '✅ Completed'}
        {job.status === 'failed' && `❌ ${job.outcome}`}
        {job.status === 'in_progress' && '🔄 Started'}
        {job.status === 'not_started' && 'Not started'}
      </div>
      {job.status === 'not_started' && (
        <button
          className="order-button"
          onClick={(e) => {
            e.stopPropagation();
            onPickUp(job.id);
          }}
          disabled={isDisabled}
        >
          Start
        </button>
      )}
    </div>
  );
}

// ============================================================================
// Add Order Card Component
// ============================================================================

interface AddJobCardProps {
  onAddJob: (jobName: string) => void;
  isDisabled?: boolean;
}

function AddJobCard({ onAddJob, isDisabled }: AddJobCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [jobName, setJobName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSubmit = () => {
    if (jobName.trim()) {
      onAddJob(jobName.trim());
      setJobName('');
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'Escape') {
      setJobName('');
      setIsEditing(false);
    }
  };

  if (!isEditing) {
    return (
      <div
        className={`order-card add-order-card ${isDisabled ? 'disabled' : ''}`}
        onClick={() => !isDisabled && setIsEditing(true)}
      >
        <div className="order-emoji">📋</div>
        <div className="order-name">Add New Project</div>
        <div className="order-status">{isDisabled ? 'Click to add' : 'Click to add'}</div>
      </div>
    );
  }

  return (
    <div className="order-card add-order-card editing">
      <div className="order-emoji">📋</div>
      <input
        ref={inputRef}
        type="text"
        className="order-input"
        placeholder="Enter project name..."
        value={jobName}
        onChange={(e) => setJobName(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          if (!jobName.trim()) {
            setIsEditing(false);
          }
        }}
      />
      <button className="cook-button" onClick={handleSubmit} disabled={!jobName.trim()}>
        ➕ Add Project
      </button>
    </div>
  );
}

// ============================================================================
// Combination Agent Component (Layer 1)
// ============================================================================

interface RoofingAppProps {
  inventory: Resource[];
  setInventory: React.Dispatch<React.SetStateAction<Resource[]>>;
  timeline: TimelineEntry[];
  setTimeline: React.Dispatch<React.SetStateAction<TimelineEntry[]>>;
  selectedResources: Set<string>;
  setSelectedResources: React.Dispatch<React.SetStateAction<Set<string>>>;
  activeAction: string | null;
  setActiveAction: React.Dispatch<React.SetStateAction<string | null>>;
  actionTriggerCount: number;
  onExecuteActionRef: React.MutableRefObject<((action: RoofingAction, resources: string[]) => Promise<Resource | null>) | null>;
  jobs: Job[];
  onExecuteWithGemini: (jobName: string) => void;
  onPickUp: (jobId: string) => void;
  onAddJob: (jobName: string) => void;
  onDeliver: (outcomeName: string) => void;
  onArchive: () => void;
  onOpenProcessAgent: () => void;
  onOpenOperationsAgent: () => void;
  onOpenQA_Agent: () => void;
  activeResources: Set<string>;
  setActiveResources: React.Dispatch<React.SetStateAction<Set<string>>>;
  isExecuting: boolean;
  isOperationsAgentOpen: boolean;
  isProcessAgentOpen: boolean;
  isQA_AgentOpen: boolean;
  filterStatus: string;
  setFilterStatus: React.Dispatch<React.SetStateAction<string>>;
  filterDifficulty: string;
  setFilterDifficulty: React.Dispatch<React.SetStateAction<string>>;
}

function RoofingApp({
  inventory,
  setInventory,
  timeline,
  setTimeline,
  selectedResources,
  setSelectedResources,
  activeAction,
  setActiveAction,
  actionTriggerCount,
  onExecuteActionRef,
  jobs,
  onExecuteWithGemini,
  onPickUp,
  onAddJob,
  onDeliver,
  onArchive,
  onOpenProcessAgent,
  onOpenOperationsAgent,
  onOpenQA_Agent,
  isExecuting,
  isOperationsAgentOpen,
  isProcessAgentOpen,
  isQA_AgentOpen,
  filterStatus,
  setFilterStatus,
  filterDifficulty,
  setFilterDifficulty,
}: RoofingAppProps) {
  const { generateContent, setConfig } = useGeminiAPIContext();

  const [selectedJobForDetails, setSelectedJobForDetails] = useState<Job | null>(null);

  // Refs for auto-scroll
  const ingredientsRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const hasScrolledRef = useRef(false);
  const prevInventoryLengthRef = useRef(inventory.length);

  // Set config on mount
  useEffect(() => {
    setConfig({
      systemInstruction: PROCESS_SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseSchema: PROCESS_RESPONSE_SCHEMA,
      thinkingConfig: {
        thinkingBudget: 0,
      },
    });
  }, [setConfig]);

  // Toggle resource selection
  const toggleResource = useCallback((name: string) => {
    setSelectedResources(prev => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  }, [setSelectedResources]);

  // Core execution logic - shared with Operations Agent
  const executeProcess = useCallback(async (
    action: RoofingAction,
    resourceNames: string[]
  ): Promise<Resource | null> => {
    try {
      const prompt = `Action: ${action.displayName}\nResources: ${resourceNames.join(', ')}\n\nWhat is the result of this roofing operation?`;

      const contents: Content[] = [
        { role: 'user', parts: [{ text: prompt }] }
      ];

      const response = await generateContent(contents);
      const text = response?.text || '{}';
      const result: ProcessResult = JSON.parse(text);

      return {
        name: result.result_name,
        emoji: result.emoji,
      };
    } catch (error) {
      console.error('Error in process execution:', error);
      return null;
    }
  }, [generateContent]);

  // Expose the execution function to Operations Agent via ref
  useEffect(() => {
    onExecuteActionRef.current = executeProcess;
    return () => {
      onExecuteActionRef.current = null;
    };
  }, [executeProcess, onExecuteActionRef]);

  // Manual execution (UI click)
  const executeAction = useCallback(async (action: RoofingAction) => {
    if (selectedResources.size === 0) return;

    const resourceNames = Array.from(selectedResources);

    // Clear selection immediately
    setSelectedResources(new Set());

    // Handle complete_job action specially - only triggers verification
    if (action.name === 'complete_job') {
      const outcomeName = resourceNames[0] || 'outcome';

      // Add to timeline
      setTimeline(prev => [...prev, {
        id: `complete-${Date.now()}`,
        text: `✅ Delivered: ${outcomeName}`,
        timestamp: new Date(),
      }]);

      // Trigger QA agent
      onDeliver(outcomeName);
      return;
    }

    // Handle archive_project action specially
    if (action.name === 'archive_project') {
      onArchive();
      return;
    }

    // Handle generate_blueprint action specially
    if (action.name === 'generate_blueprint') {
      const resourceNames = Array.from(selectedResources);
      const prompt = resourceNames.length > 0
        ? `A professional roofing blueprint or design incorporating: ${resourceNames.join(', ')}`
        : 'A professional roofing blueprint or design';

      const timelineId = `blueprint-${Date.now()}`;
      setTimeline(prev => [...prev, {
        id: timelineId,
        timestamp: new Date(),
        text: `🎨 Generating blueprint: "${prompt}"`,
        action: 'generate_blueprint',
        resources: resourceNames,
        result: null,
      }]);

      setActiveAction(action.name);

      try {
        // gemini-2.5-flash-image is scheduled for shutdown 2027-03-15; gemini-3.1-flash-lite-image is the listed replacement.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const response = await (client as any).generateContent('gemini-3.1-flash-lite-image', [{
          parts: [{ text: prompt }]
        }]);

        let imageUrl = '';
        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            const base64Data = part.inlineData.data;
            imageUrl = `data:image/png;base64,${base64Data}`;
            break;
          }
        }

        if (imageUrl) {
          setTimeline(prev => prev.map(entry =>
            entry.id === timelineId
              ? { ...entry, imageUrl, result: { name: 'Blueprint Generated', emoji: '🎨' } }
              : entry
          ));
        } else {
          throw new Error('No image data returned from model');
        }
      } catch (error) {
        console.error('Error generating blueprint:', error);
        setTimeline(prev => prev.map(entry =>
          entry.id === timelineId
            ? { ...entry, result: { name: 'Generation Failed', emoji: '❌' } }
            : entry
        ));
      } finally {
        setActiveAction(null);
      }
      return;
    }

    // Regular roofing actions
    const timelineId = `${Date.now()}`;

    // Add loading placeholder to timeline
    const loadingEntry: TimelineEntry = {
      id: timelineId,
      timestamp: new Date(),
      action: action.name,
      resources: resourceNames,
      result: null,
    };
    setTimeline(prev => [...prev, loadingEntry]);
    setActiveAction(action.name);

    const newResource = await executeProcess(action, resourceNames);

    if (newResource) {
      // Update timeline with result
      setTimeline(prev => prev.map(entry =>
        entry.id === timelineId
          ? { ...entry, result: newResource }
          : entry
      ));

      // Add to inventory
      setInventory(prev => {
        if (isDuplicateResource(newResource.name, prev)) {
          console.log(`Skipping duplicate resource: ${newResource.name}`);
          return prev;
        }
        return [newResource, ...prev];
      });
    } else {
      // Update timeline with error
      setTimeline(prev => prev.map(entry =>
        entry.id === timelineId
          ? { ...entry, result: { name: 'error', emoji: '❌' } }
          : entry
      ));
    }

    setActiveAction(null);
  }, [selectedResources, executeProcess, setTimeline, setActiveAction, setSelectedResources, setInventory, onDeliver, onArchive]);

  // Auto-scroll timeline when new item added
  useEffect(() => {
    if (timelineRef.current) {
      timelineRef.current.scrollLeft = timelineRef.current.scrollWidth;
    }
  }, [timeline.length]);

  // Auto-scroll ingredients and tools sections on first load to show length
  useEffect(() => {
    if (hasScrolledRef.current) return;
    hasScrolledRef.current = true;

    // Small delay to ensure elements are rendered
    const timer = setTimeout(() => {
      if (ingredientsRef.current) {
        ingredientsRef.current.scrollTo({
          top: ingredientsRef.current.scrollHeight,
          behavior: 'smooth'
        });
      }
      if (actionsRef.current) {
        actionsRef.current.scrollTo({
          top: actionsRef.current.scrollHeight,
          behavior: 'smooth'
        });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  // Scroll new ingredient into view when added
  useEffect(() => {
    if (inventory.length > prevInventoryLengthRef.current && ingredientsRef.current) {
      // New ingredient was added at the beginning - scroll to top
      ingredientsRef.current.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
    prevInventoryLengthRef.current = inventory.length;
  }, [inventory.length]);

  // Scroll active tool into view when action is triggered (container-only scroll)
  useEffect(() => {
    // Only run when trigger count changes (indicates a new action)
    if (actionTriggerCount === 0) return;

    requestAnimationFrame(() => {
      const container = actionsRef.current;
      if (!container || !activeAction) return;
      const actionElement = container.querySelector(`[data-action="${activeAction}"]`) as HTMLElement;
      if (actionElement) {
        // Calculate scroll position within container only
        const containerRect = container.getBoundingClientRect();
        const elementRect = actionElement.getBoundingClientRect();
        const scrollTop = container.scrollTop + (elementRect.top - containerRect.top) - containerRect.height / 2 + elementRect.height / 2;
        container.scrollTo({ top: scrollTop, behavior: 'smooth' });
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actionTriggerCount, activeAction]);





  const hasSelection = selectedResources.size > 0;

  // Get the current in-progress job name
  const currentJob = jobs.find(o => o.status === 'in_progress');

  return (
    <div className="kitchen-app">
      {/* Page Title */}
      <div className="kitchen-header">
        <h1 className="kitchen-title">NimbusRoofing Ops Center</h1>
        <p className="kitchen-subtitle">Agent-CEO Orchestration of Roofing Operations:</p>
      </div>

      {/* Challenge Banner */}
      <div className="challenge-banner">
        <div className="challenge-title">🏗️ AGENT-CEO OPERATIONS HIERARCHY 🏗️</div>
        <div className="challenge-subtitle">Coordinating specialized agents to deliver end-to-end roofing solutions</div>
      </div>

      {/* Projects Section */}
      <section className="kitchen-section orders-section">
        <div className="section-header">
          <div className="section-header-text">
            <h2 className="section-title">Active Projects</h2>
            <p className="section-subtitle">Roofing jobs managed by the Agent-CEO</p>
          </div>
          <div className="filter-controls">
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Statuses</option>
              <option value="not_started">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
            </select>
            <select 
              value={filterDifficulty} 
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Difficulties</option>
              <option value="standard">Standard</option>
              <option value="complex">Complex</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>
        </div>
        <div className="orders-grid">
          {(() => {
            const hasInProgressJob = jobs.some(o => o.status === 'in_progress');
            const filteredJobs = jobs.filter(job => {
              const statusMatch = filterStatus === 'all' || job.status === filterStatus;
              const difficultyMatch = filterDifficulty === 'all' || job.difficulty === filterDifficulty;
              return statusMatch && difficultyMatch;
            });

            return (
              <>
                {filteredJobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isDisabled={hasInProgressJob && job.status === 'not_started'}
                    onPickUp={onPickUp}
                    onClick={() => setSelectedJobForDetails(job)}
                  />
                ))}
                <AddJobCard onAddJob={onAddJob} isDisabled={hasInProgressJob} />
              </>
            );
          })()}
        </div>
      </section>

      {/* Job Details Modal */}
      {selectedJobForDetails && (
        <div className="modal-overlay" onClick={() => setSelectedJobForDetails(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-emoji">{selectedJobForDetails.emoji}</span>
              <h2 className="modal-title">{selectedJobForDetails.name}</h2>
              <button className="close-button" onClick={() => setSelectedJobForDetails(null)}>×</button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span className={`status-badge ${selectedJobForDetails.status}`}>
                  {selectedJobForDetails.status.replace('_', ' ')}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Difficulty:</span>
                <span className={`difficulty-badge ${selectedJobForDetails.difficulty}`}>
                  {selectedJobForDetails.difficulty}
                </span>
              </div>
              {selectedJobForDetails.outcome && (
                <div className="detail-row">
                  <span className="detail-label">Outcome:</span>
                  <span className="detail-value">{selectedJobForDetails.outcome}</span>
                </div>
              )}
              {selectedJobForDetails.status === 'failed' && selectedJobForDetails.failureReason && (
                <div className="detail-row failure-section">
                  <span className="detail-label">Failure Reason:</span>
                  <p className="failure-text">{selectedJobForDetails.failureReason}</p>
                </div>
              )}
              <div className="detail-row">
                <span className="detail-label">Project ID:</span>
                <span className="detail-value mono">{selectedJobForDetails.id}</span>
              </div>
            </div>
            <div className="modal-footer">
              {selectedJobForDetails.status === 'not_started' && (
                <button 
                  className="primary-button"
                  onClick={() => {
                    onPickUp(selectedJobForDetails.id);
                    setSelectedJobForDetails(null);
                  }}
                >
                  Start Project
                </button>
              )}
              <button className="secondary-button" onClick={() => setSelectedJobForDetails(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Resources and Operations Side by Side */}
      <div className="ingredients-tools-row">
        {/* Resources Section */}
        <section className="kitchen-section ingredients-section">
          <div className="section-header">
            <div className="section-header-text">
              <h2 className="section-title">Resources</h2>
              <p className="section-subtitle">Data and materials for roofing operations</p>
            </div>
            <span className="section-count">count: {inventory.length}</span>
          </div>
          <div className="ingredients-grid" ref={ingredientsRef}>
            {inventory.map((resource, index) => (
              <ResourceTile
                key={`${resource.name}-${index}-${actionTriggerCount}`}
                resource={resource}
                isSelected={selectedResources.has(resource.name)}
                isActive={false}
                isDisabled={!currentJob}
                onClick={() => toggleResource(resource.name)}
              />
            ))}
          </div>
        </section>

        {/* Operations Section */}
        <section className="kitchen-section actions-section">
          <div className="section-header">
            <div className="section-header-text">
              <h2 className="section-title">Operations</h2>
              <p className="section-subtitle">Specialized agent tools for project execution</p>
            </div>
            <span className="section-count">count: {ROOFING_ACTIONS.length}</span>
          </div>
          <div className="actions-grid" ref={actionsRef}>
            {ROOFING_ACTIONS.map(action => {
              // complete_job requires exactly one resource selected
              const isCompleteDisabled = action.name === 'complete_job' && selectedResources.size !== 1;
              const isDisabled = isExecuting ? false : (!hasSelection || activeAction !== null || isCompleteDisabled);

              return (
                <ActionTile
                  key={`${action.name}-${actionTriggerCount}`}
                  action={action}
                  isActive={false}
                  isDisabled={isDisabled}
                  onClick={() => executeAction(action)}
                />
              );
            })}
          </div>
        </section>
      </div>

      {/* Agents Section */}
      <section className="kitchen-section agents-section">
        <div className="section-header">
          <div className="section-header-text">
            <h2 className="section-title">Agent Hierarchy</h2>
            <p className="section-subtitle">Specialized Gemini 3 Flash agents in the ADK Hierarchy</p>
          </div>
        </div>
        <div className="agents-grid">
          {/* Agent-CEO - Double Width */}
          <div className="agent-card agent-card-wide">
            <div className="agent-card-header">
              <span className="agent-emoji">👔</span>
              <span className="agent-name">Agent-CEO</span>
            </div>
            <p className="agent-description">Orchestrates the entire roofing project using specialized sub-agents</p>
            <div className="agent-actions">
              <button
                className="agent-cook-button"
                onClick={() => currentJob && onExecuteWithGemini(currentJob.name)}
                disabled={!currentJob || isExecuting}
              >
                {isExecuting ? 'Executing...' : currentJob ? `Start Project: '${currentJob.name}'` : 'Select a Project'}
              </button>
              <button
                className="agent-view-button"
                onClick={onOpenOperationsAgent}
                disabled={isOperationsAgentOpen}
              >
                <span className="material-symbols-outlined">search</span>
                Open Console
              </button>
            </div>
          </div>

          {/* Process Agent */}
          <div className="agent-card">
            <div className="agent-card-header">
              <span className="agent-emoji">⚙️</span>
              <span className="agent-name">Process Agent</span>
            </div>
            <p className="agent-description">Determines outcomes of specific roofing operations</p>
            <div className="agent-actions">
              <button
                className="agent-view-button"
                onClick={onOpenProcessAgent}
                disabled={isProcessAgentOpen}
              >
                <span className="material-symbols-outlined">search</span>
                Open
              </button>
            </div>
          </div>

          {/* QA Agent */}
          <div className="agent-card">
            <div className="agent-card-header">
              <span className="agent-emoji">📋</span>
              <span className="agent-name">QA Agent</span>
            </div>
            <p className="agent-description">Verifies project completion and quality standards</p>
            <div className="agent-actions">
              <button
                className="agent-view-button"
                onClick={onOpenQA_Agent}
                disabled={isQA_AgentOpen}
              >
                <span className="material-symbols-outlined">search</span>
                Open
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="kitchen-section timeline-section">
        <div className="section-header">
          <div className="section-header-text">
            <h2 className="section-title">Operations Log</h2>
            <p className="section-subtitle">Real-time history of agent actions and project results</p>
          </div>
        </div>
        <div className="timeline-container" ref={timelineRef}>
          {timeline.length === 0 ? (
            <div className="timeline-empty">
              Select resources and click an operation to begin project execution
            </div>
          ) : (
            timeline.map(entry => (
              <TimelineItem key={entry.id} entry={entry} />
            ))
          )}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// Nancye Admin Component
// ============================================================================

interface NancyeAdminProps {
  inventory: Resource[];
  jobs: Job[];
  timeline: TimelineEntry[];
}

function NancyeAdmin({ inventory, jobs, timeline }: NancyeAdminProps) {
  const { client } = useGeminiAPIContext();
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !client) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const context = `
Current Inventory: ${inventory.map(i => `${i.emoji} ${i.name}`).join(', ')}
Active Jobs: ${jobs.filter(j => j.status !== 'completed').map(j => `${j.emoji} ${j.name} (${j.status})`).join(', ')}
Recent Activity: ${timeline.slice(-10).map(t => `[${t.timestamp.toLocaleTimeString()}] ${t.text || t.action}`).join(' | ')}
      `;

      // `client` is the GenAIGeminiClient wrapper: generateContent(model, contents, config).
      // The previous `client.models.generateContent` call did not exist on the wrapper and always threw.
      const response = await client.generateContent(
        'gemini-3.8-flash',
        [{ role: 'user', parts: [{ text: `${context}\n\nUser Question: ${userMsg}` }] }],
        { systemInstruction: NANCYE_ADMIN_SYSTEM_INSTRUCTION }
      );

      setMessages(prev => [...prev, { role: 'model', text: response.text || 'I am sorry, I could not process that.' }]);
    } catch (error) {
      console.error('Nancye Admin Error:', error);
      setMessages(prev => [...prev, { role: 'model', text: 'I encountered an error. Please try again.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="nancye-admin-panel">
      <div className="panel-header">
        <Shield size={18} />
        <h3>Nancye Admin</h3>
        <span className="status-badge">Executive</span>
      </div>
      <div className="chat-viewport" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="empty-state">
            <p>How can I assist with NimbusRoofing operations today?</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`chat-bubble ${m.role}`}>
            {m.text}
          </div>
        ))}
        {isTyping && <div className="typing-indicator">Nancye is thinking...</div>}
      </div>
      <div className="chat-input-area">
        <input 
          type="text" 
          placeholder="Ask Nancye..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend} disabled={isTyping}>
          <MessageSquare size={16} />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// Operations Agent Component (Layer 2)
// ============================================================================

interface OperationsAgentProps {
  inventory: Resource[];
  setInventory: React.Dispatch<React.SetStateAction<Resource[]>>;
  setTimeline: React.Dispatch<React.SetStateAction<TimelineEntry[]>>;
  setActiveAction: React.Dispatch<React.SetStateAction<string | null>>;
  setActionTriggerCount: React.Dispatch<React.SetStateAction<number>>;
  setActiveResources: React.Dispatch<React.SetStateAction<Set<string>>>;
  executeProcessRef: React.MutableRefObject<((action: RoofingAction, resources: string[]) => Promise<Resource | null>) | null>;
  sendMessageRef: React.MutableRefObject<((message: string) => void) | null>;
  onDeliver: (outcomeName: string) => Promise<boolean>;
  onArchive: () => void;
}

function OperationsAgent({
  inventory,
  setInventory,
  setTimeline,
  setActiveAction,
  setActionTriggerCount,
  setActiveResources,
  executeProcessRef,
  sendMessageRef,
  onDeliver,
  onArchive,
}: OperationsAgentProps) {
  const { client, setConfig, sendMessage } = useGeminiAPIContext();

  // Update config when inventory changes - enable thinking for operations agent
  useEffect(() => {
    setConfig({
      systemInstruction: buildOperationsAgentSystemInstruction(inventory),
      tools: generateOperationsTools(),
    });
  }, [setConfig, inventory]);

  // Store pending text from model response to merge with function call
  const pendingTextRef = useRef<string | null>(null);

  // Watch for model responses and store text for merging
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleLog = (log: any) => {
      if (log.type !== 'send-message' || log.direction !== 'receive') return;

      const response = log.message;
      if (!response) return;

      const text = response.text;
      if (text && text.trim()) {
        const hasFunctionCalls = response.candidates?.[0]?.content?.parts?.some(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (part: any) => part.functionCall
        ) || response.functionCalls?.length > 0;

        if (hasFunctionCalls) {
          pendingTextRef.current = text;
        } else {
          setTimeline(prev => {
            const hasText = prev.some(e => e.text === text && !e.action);
            if (hasText) return prev;

            return [...prev, {
              id: `text-${Date.now()}-${Math.random()}`,
              timestamp: new Date(),
              text: text,
            }];
          });
        }
      }
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (client as any).on('log', handleLog);
    return () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (client as any).off('log', handleLog);
    };
  }, [client, setTimeline]);

  // Handle approved function calls from the Operations Agent
  useEffect(() => {
    const handleApprovedFunctionCalls = async (functionCalls: FunctionCall[]) => {
      if (functionCalls.length === 0) return;

      const fc = functionCalls[0];
      const actionName = fc.name || '';
      const args = fc.args as { resources?: string[]; outcome?: string } || {};

      // Handle complete_job action (formerly serve)
      if (actionName === 'complete_job') {
        const outcomeName = args.outcome || 'outcome';
        console.log(`✅ Completing job with: ${outcomeName}`);

        setTimeline(prev => [...prev, {
          id: `complete-${Date.now()}`,
          timestamp: new Date(),
          text: `✅ Delivered: ${outcomeName}`,
        }]);

        const verificationSuccess = await onDeliver(outcomeName);

        await sendMessage([{
          functionResponse: {
            name: 'complete_job',
            response: verificationSuccess
              ? { success: true, message: `${outcomeName} has been delivered and verified!` }
              : { success: false, error: `${outcomeName} did not match project requirements. Please try again.` }
          }
        }]);
        return;
      }

      // Handle archive_project action (formerly pass)
      if (actionName === 'archive_project') {
        console.log('🏳️ Archiving current project');
        onArchive();

        setTimeline(prev => [...prev, {
          id: `archive-${Date.now()}`,
          timestamp: new Date(),
          text: '🏳️ Called archive on the project',
        }]);

        await sendMessage([{
          functionResponse: {
            name: 'archive_project',
            response: { success: true, message: 'Project has been archived.' }
          }
        }]);
        return;
      }

      // Handle generate_blueprint action
      if (actionName === 'generate_blueprint') {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const prompt = (args as any).prompt || 'A professional roofing blueprint or design';
        console.log(`🎨 Generating blueprint with prompt: ${prompt}`);

        const timelineId = `blueprint-${Date.now()}`;
        setTimeline(prev => [...prev, {
          id: timelineId,
          timestamp: new Date(),
          text: `🎨 Generating blueprint: "${prompt}"`,
          action: 'generate_blueprint',
          resources: [],
          result: null,
        }]);

        try {
          // gemini-2.5-flash-image is scheduled for shutdown 2027-03-15; gemini-3.1-flash-lite-image is the listed replacement.
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const response = await (client as any).generateContent('gemini-3.1-flash-lite-image', [{
            parts: [{ text: prompt }]
          }]);

          let imageUrl = '';
          for (const part of response.candidates?.[0]?.content?.parts || []) {
            if (part.inlineData) {
              const base64Data = part.inlineData.data;
              imageUrl = `data:image/png;base64,${base64Data}`;
              break;
            }
          }

          if (imageUrl) {
            setTimeline(prev => prev.map(entry =>
              entry.id === timelineId
                ? { ...entry, imageUrl, result: { name: 'Blueprint Generated', emoji: '🎨' } }
                : entry
            ));

            await sendMessage([{
              functionResponse: {
                name: 'generate_blueprint',
                response: { success: true, message: 'Blueprint generated successfully.' }
              }
            }]);
          } else {
            throw new Error('No image data returned from model');
          }
        } catch (error) {
          console.error('Error generating blueprint:', error);
          setTimeline(prev => prev.map(entry =>
            entry.id === timelineId
              ? { ...entry, result: { name: 'Generation Failed', emoji: '❌' } }
              : entry
          ));
          await sendMessage([{
            functionResponse: {
              name: 'generate_blueprint',
              response: { success: false, error: String(error) }
            }
          }]);
        }
        return;
      }

      // Handle roofing actions
      const requestedResources = args.resources || [];
      const timelineId = `roofing-${Date.now()}`;

      const action = ROOFING_ACTIONS.find(a => a.name === actionName);
      if (!action) {
        console.error(`Unknown action: ${actionName}`);
        await sendMessage([{
          functionResponse: {
            name: actionName,
            response: { success: false, error: `Unknown action: ${actionName}` }
          }
        }]);
        return;
      }

      const validatedResources: string[] = [];
      const missingResources: string[] = [];
      for (const requestedName of requestedResources) {
        const found = findResourceInInventory(requestedName, inventory);
        if (found) {
          const normalizedFound = normalizeResourceName(found.name);
          if (!validatedResources.some(v => normalizeResourceName(v) === normalizedFound)) {
            validatedResources.push(found.name);
          }
        } else {
          missingResources.push(requestedName);
        }
      }

      if (missingResources.length > 0) {
        console.error(`Resources not found in inventory: ${missingResources.join(', ')}`);
        await sendMessage([{
          functionResponse: {
            name: actionName,
            response: {
              success: false,
              error: `Resources not found in inventory: ${missingResources.join(', ')}. Please only use resources that exist in the current inventory.`
            }
          }
        }]);
        return;
      }

      const resources = validatedResources;
      const pendingText = pendingTextRef.current;
      pendingTextRef.current = null;

      const loadingEntry: TimelineEntry = {
        id: timelineId,
        timestamp: new Date(),
        text: pendingText || undefined,
        action: actionName,
        resources: resources,
        result: null,
      };
      setTimeline(prev => [...prev, loadingEntry]);
      setActiveAction(actionName);
      setActionTriggerCount(prev => prev + 1);
      setActiveResources(new Set(resources));

      try {
        let newResource: Resource | null = null;

        if (executeProcessRef.current) {
          newResource = await executeProcessRef.current(action, resources);
        }

        if (!newResource) {
          newResource = {
            name: `${action.displayName}ed ${resources.join(' & ')}`,
            emoji: action.emoji,
          };
        }

        setTimeline(prev => prev.map(entry =>
          entry.id === timelineId
            ? { ...entry, result: newResource }
            : entry
        ));

        setInventory(prev => {
          if (isDuplicateResource(newResource!.name, prev)) {
            console.log(`Skipping duplicate resource: ${newResource!.name}`);
            return prev;
          }
          return [newResource!, ...prev];
        });

        await sendMessage([{
          functionResponse: {
            name: actionName,
            response: {
              success: true,
              result: newResource.name,
              emoji: newResource.emoji,
              inventory_updated: true
            }
          }
        }]);

      } catch (error) {
        console.error('Error handling roofing action:', error);
        setTimeline(prev => prev.map(entry =>
          entry.id === timelineId
            ? { ...entry, result: { name: 'error', emoji: '❌' } }
            : entry
        ));

        await sendMessage([{
          functionResponse: {
            name: actionName,
            response: { success: false, error: String(error) }
          }
        }]);
      } finally {
        setActiveAction(null);
        setActiveResources(new Set());
      }
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (client as any).on('approvedfunctioncalls', handleApprovedFunctionCalls);
    return () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (client as any).off('approvedfunctioncalls', handleApprovedFunctionCalls);
    };
  }, [client, sendMessage, setTimeline, setActiveAction, setActionTriggerCount, setActiveResources, setInventory, executeProcessRef, onDeliver, onArchive, inventory]);

  useEffect(() => {
    sendMessageRef.current = async (message: string) => {
      await sendMessage([{ text: message }]);
    };
    return () => {
      sendMessageRef.current = null;
    };
  }, [sendMessage, sendMessageRef]);

  return null;
}

// ============================================================================
// Verification Agent Component (Layer 3)
// ============================================================================

interface QA_AgentProps {
  jobs: Job[];
  inventory: Resource[];
  setJobs: React.Dispatch<React.SetStateAction<Job[]>>;
  setTimeline: React.Dispatch<React.SetStateAction<TimelineEntry[]>>;
  verifyOutcomeRef: React.MutableRefObject<((outcomeName: string) => Promise<boolean>) | null>;
}

function QA_Agent({
  jobs,
  inventory,
  setJobs,
  setTimeline,
  verifyOutcomeRef,
}: QA_AgentProps) {
  const { generateContent, setConfig } = useGeminiAPIContext();

  const jobsRef = useRef(jobs);
  const inventoryRef = useRef(inventory);
  useEffect(() => {
    jobsRef.current = jobs;
  }, [jobs]);
  useEffect(() => {
    inventoryRef.current = inventory;
  }, [inventory]);

  useEffect(() => {
    setConfig({
      systemInstruction: JOB_VERIFICATION_SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
      responseSchema: VERIFICATION_RESPONSE_SCHEMA,
    });
  }, [setConfig]);

  useEffect(() => {
    verifyOutcomeRef.current = async (outcomeName: string) => {
      const currentJobs = jobsRef.current;
      const inProgressJobs = currentJobs.filter(o => o.status === 'in_progress');

      if (inProgressJobs.length === 0) {
        setTimeline(prev => [...prev, {
          id: `verify-nojob-${Date.now()}`,
          text: `✅ Delivered "${outcomeName}" (no active project)`,
          timestamp: new Date(),
        }]);
        return true;
      }

      for (const job of inProgressJobs) {
        try {
          const prompt = `Project: "${job.name}"\nDelivered Outcome: "${outcomeName}"\n\nDoes this outcome satisfy the project requirements?`;

          const contents: Content[] = [
            { role: 'user', parts: [{ text: prompt }] }
          ];

          const response = await generateContent(contents);
          const text = response?.text || '{}';
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const result: any = JSON.parse(text);

          if (result.matches && result.confidence > 0.7) {
            const resource = findResourceInInventory(outcomeName, inventoryRef.current);
            const emoji = resource?.emoji || '✅';

            setJobs(prev => prev.map(o =>
              o.id === job.id
                ? { ...o, status: 'completed' as const, emoji: emoji }
                : o
            ));

            setTimeline(prev => [...prev, {
              id: `verify-${Date.now()}`,
              text: `✅ Quality Verified!`,
              timestamp: new Date(),
            }]);

            return true;
          }
        } catch (error) {
          console.error('Error in QA verification:', error);
        }
      }

      setTimeline(prev => [...prev, {
        id: `verify-fail-${Date.now()}`,
        text: `❌ Quality Check Failed: "${outcomeName}" doesn't meet requirements for "${inProgressJobs[0].name}"`,
        timestamp: new Date(),
      }]);

      return false;
    };

    return () => {
      verifyOutcomeRef.current = null;
    };
  }, [generateContent, setJobs, setTimeline, verifyOutcomeRef]);

  return null;
}

// ============================================================================
// Kitchen App Container (Shared State)
// ============================================================================

function RoofingAppContainer() {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [inventory, setInventory] = useState<Resource[]>(STARTING_RESOURCES);
  const [selectedResources, setSelectedResources] = useState<Set<string>>(
    new Set(PRESELECTED_RESOURCES)
  );
  const [timeline, setTimeline] = useState<TimelineEntry[]>([]);
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [actionTriggerCount, setActionTriggerCount] = useState(0);
  const [activeResources, setActiveResources] = useState<Set<string>>(new Set());
  const [jobs, setJobs] = useState<Job[]>(EXAMPLE_JOBS);

  const [activeTab, setActiveTab] = useState<'website' | 'graph' | 'property' | 'intelligence' | 'map' | 'database' | 'reports' | 'about' | 'operations'>('website');
  const [processAgentOpen, setProcessAgentOpen] = useState(false);
  const [qaAgentOpen, setQA_AgentOpen] = useState(false);
  const [nancyeOpen, setNancyeOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);

  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');

  const [isExecuting, setIsExecuting] = useState(false);

  const executeProcessRef = useRef<((action: RoofingAction, resources: string[]) => Promise<Resource | null>) | null>(null);
  const sendOperationsMessageRef = useRef<((message: string) => void) | null>(null);
  const verifyOutcomeRef = useRef<((outcomeName: string) => Promise<boolean>) | null>(null);

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Firebase Sync: Inventory
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'inventory'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: Resource[] = [];
      snapshot.forEach((doc) => items.push(doc.data() as Resource));
      if (items.length > 0) setInventory(items);
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'inventory'));
    return () => unsubscribe();
  }, [user]);

  // Firebase Sync: Jobs
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'jobs'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: Job[] = [];
      snapshot.forEach((doc) => items.push(doc.data() as Job));
      if (items.length > 0) setJobs(items);
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'jobs'));
    return () => unsubscribe();
  }, [user]);

  // Firebase Sync: Timeline
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'timeline'), orderBy('timestamp', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: TimelineEntry[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        items.push({
          ...data,
          timestamp: (data.timestamp as Timestamp).toDate()
        } as TimelineEntry);
      });
      setTimeline(items);
    }, (err) => handleFirestoreError(err, OperationType.LIST, 'timeline'));
    return () => unsubscribe();
  }, [user]);

  const handleExecuteWithGemini = useCallback((jobName: string) => {
    setIsExecuting(true);
    if (sendOperationsMessageRef.current) {
      sendOperationsMessageRef.current(`Please execute project: ${jobName}`);
    }
  }, []);

  const handleDeliver = useCallback(async (outcomeName: string): Promise<boolean> => {
    if (verifyOutcomeRef.current) {
      const result = await verifyOutcomeRef.current(outcomeName);
      setIsExecuting(false);
      return result;
    }
    setIsExecuting(false);
    return false;
  }, []);

  const handleAddJob = useCallback(async (jobName: string) => {
    const newJob: Job = {
      id: `job-${Date.now()}`,
      name: jobName,
      emoji: '📋',
      status: 'not_started',
    };
    try {
      await setDoc(doc(db, 'jobs', newJob.id), newJob);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `jobs/${newJob.id}`);
    }
  }, []);

  const handlePickUp = useCallback(async (jobId: string) => {
    try {
      await setDoc(doc(db, 'jobs', jobId), { status: 'in_progress' }, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `jobs/${jobId}`);
    }
  }, []);

  const handleArchive = useCallback(async (jobId: string) => {
    try {
      await setDoc(doc(db, 'jobs', jobId), { status: 'failed', emoji: '📁', outcome: 'Archived' }, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `jobs/${jobId}`);
    }
  }, []);

  if (!isAuthReady) return <div className="loading-screen">Initializing NimbusRoofing...</div>;

  // If viewing website, show the full public website directly
  if (activeTab === 'website') {
    return (
      <div className="relative">
        {/* Floating Quick Switcher to Ops Radar & Intelligence Graph */}
        <div className="fixed bottom-4 right-4 z-50 flex items-center space-x-2 bg-slate-900/95 backdrop-blur-md border border-slate-700 p-1.5 rounded-2xl shadow-2xl">
          <button
            onClick={() => setActiveTab('graph')}
            className="px-3 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-lg"
          >
            <Network className="w-3.5 h-3.5 text-cyan-300" />
            <span>Intelligence Graph</span>
          </button>
          <button
            onClick={() => setActiveTab('property')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-emerald-400" />
            <span>Property Twin</span>
          </button>
          <button
            onClick={() => setActiveTab('intelligence')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>Storm Radar</span>
          </button>
          <button
            onClick={() => setActiveTab('operations')}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors"
          >
            <Sliders className="w-3.5 h-3.5 text-emerald-400" />
            <span>Ops Center</span>
          </button>
        </div>

        <RoofingWebsiteView
          onNavigateToMap={() => setActiveTab('intelligence')}
          onNavigateToOps={() => setActiveTab('operations')}
        />
      </div>
    );
  }

  if (!user && activeTab === 'operations') {
    return (
      <div className="login-container">
        <div className="login-card">
          <div className="login-logo">
            <Shield size={48} color="#2563eb" />
            <h1>NimbusRoofing</h1>
            <p>Enterprise Operations Platform</p>
          </div>
          <button className="login-button" onClick={loginWithGoogle}>
            <UserIcon size={20} />
            Sign in with Google
          </button>
          <div className="mt-4 text-center">
            <button
              onClick={() => setActiveTab('website')}
              className="text-xs text-blue-400 hover:underline"
            >
              ← Return to Nimbus Roofing Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="roofing-app-layout min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Header Matching Screenshot Mockup */}
      <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 sticky top-0 z-40 shadow-xl flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('website')}>
          <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg border border-blue-400/30">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-black text-lg text-white tracking-wide flex items-center space-x-1">
              <span>Nimbus</span>
              <span className="text-blue-400 uppercase font-mono text-xs tracking-widest ml-1">ROOFING</span>
            </div>
          </div>
        </div>

        {/* Header Navigation Tabs */}
        <div className="hidden md:flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-medium">
          <button
            onClick={() => setActiveTab('website')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeTab === 'website' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Website</span>
          </button>

          <button
            onClick={() => setActiveTab('graph')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeTab === 'graph' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Network className="w-3.5 h-3.5 text-cyan-300" />
            <span>Intelligence Graph</span>
          </button>

          <button
            onClick={() => setActiveTab('property')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeTab === 'property' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Home className="w-3.5 h-3.5 text-emerald-400" />
            <span>Property Twin</span>
          </button>

          <button
            onClick={() => setActiveTab('intelligence')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeTab === 'intelligence' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Radar Live</span>
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeTab === 'map' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Map</span>
          </button>

          <button
            onClick={() => setActiveTab('database')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeTab === 'database' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Database</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeTab === 'reports' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Reports</span>
          </button>

          <button
            onClick={() => setActiveTab('about')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeTab === 'about' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>About</span>
          </button>

          <button
            onClick={() => setActiveTab('operations')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center space-x-1.5 ${
              activeTab === 'operations' ? 'bg-blue-600 text-white font-bold shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Operations</span>
          </button>
        </div>

        {/* Right Call & Profile Section */}
        <div className="flex items-center space-x-3">
          <a
            href="tel:2146126696"
            className="hidden sm:flex items-center space-x-1.5 text-xs font-bold text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>(214) 612-6696</span>
          </a>

          <button className={`nav-icon-btn ${nancyeOpen ? 'active' : ''}`} onClick={() => setNancyeOpen(!nancyeOpen)} title="Nancye Admin">
            <Shield size={18} />
          </button>
          <button className={`nav-icon-btn ${voiceOpen ? 'active' : ''}`} onClick={() => setVoiceOpen(!voiceOpen)} title="Voice AI">
            <Mic size={18} />
          </button>

          <div className="user-profile flex items-center space-x-2">
            {user ? (
              <>
                <img src={user.photoURL || ''} alt={user.displayName || ''} className="w-7 h-7 rounded-full border border-slate-700" />
                <button onClick={() => auth.signOut()} title="Sign Out" className="text-slate-400 hover:text-white">
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <button
                onClick={loginWithGoogle}
                className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg shadow"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 max-w-7xl mx-auto w-full">
        {activeTab === 'graph' && <IntelligenceGraphView />}
        {activeTab === 'property' && (
          <PropertyIntelligence
            onNavigateToClaimCore={() => setActiveTab('graph')}
            onNavigateToProcurement={() => setActiveTab('graph')}
          />
        )}
        {activeTab === 'intelligence' && <IntelligenceMapView />}
        {activeTab === 'map' && <IntelligenceMapView />}
        {activeTab === 'database' && <HailDatabaseView onSelectAddress={() => setActiveTab('intelligence')} />}
        {activeTab === 'reports' && <MassCityPagesView />}
        {activeTab === 'about' && <AboutSovereignView />}
        {activeTab === 'operations' && (
          <div className="content-grid">
            <div className="left-column">
              <GeminiAPIProvider>
                <RoofingApp
                  inventory={inventory}
                  setInventory={setInventory}
                  selectedResources={selectedResources}
                  setSelectedResources={setSelectedResources}
                  timeline={timeline}
                  setTimeline={setTimeline}
                  activeAction={activeAction}
                  setActiveAction={setActiveAction}
                  actionTriggerCount={actionTriggerCount}
                  activeResources={activeResources}
                  setActiveResources={setActiveResources}
                  jobs={jobs}
                  onExecuteWithGemini={handleExecuteWithGemini}
                  onAddJob={handleAddJob}
                  onPickUp={handlePickUp}
                  onDeliver={handleDeliver}
                  onArchive={() => handleArchive(jobs.find(j => j.status === 'in_progress')?.id || '')}
                  onOpenProcessAgent={() => setProcessAgentOpen(true)}
                  onOpenOperationsAgent={() => {}}
                  onOpenQA_Agent={() => setQA_AgentOpen(true)}
                  onExecuteActionRef={executeProcessRef}
                  isProcessAgentOpen={processAgentOpen}
                  isOperationsAgentOpen={false}
                  isQA_AgentOpen={qaAgentOpen}
                  isExecuting={isExecuting}
                  filterStatus={filterStatus}
                  setFilterStatus={setFilterStatus}
                  filterDifficulty={filterDifficulty}
                  setFilterDifficulty={setFilterDifficulty}
                />
              </GeminiAPIProvider>
            </div>
            
            {(nancyeOpen || voiceOpen) && (
              <div className="right-column">
                {nancyeOpen && <NancyeAdmin inventory={inventory} jobs={jobs} timeline={timeline} />}
                {voiceOpen && (
                  <VoiceCommandAgent 
                    jobs={jobs}
                    onStartJob={handlePickUp}
                    onSetFilter={setFilterStatus}
                    onSetDifficultyFilter={setFilterDifficulty}
                    onSetNancyeOpen={setNancyeOpen}
                    onSetProcessAgentOpen={setProcessAgentOpen}
                    onSetQA_AgentOpen={setQA_AgentOpen}
                    onClose={() => setVoiceOpen(false)}
                  />
                )}
              </div>
            )}
          </div>
        )}
      </main>


      {processAgentOpen && (
        <div className="agent-overlay">
          <div className="agent-modal">
            <button className="close-modal" onClick={() => setProcessAgentOpen(false)}>×</button>
            <div className="agent-console-panel">
              <div className="panel-header">
                <span className="agent-emoji">⚙️</span>
                <h3>Process Agent Console</h3>
                <span className="status-badge">Layer 1 - Logic Engine</span>
              </div>
              <div className="console-body">
                <p className="console-description">
                  The Process Agent determines outcomes of specific roofing operations (e.g. materials calculation, structural status) using Gemini 3 Flash.
                </p>
                <div className="console-section">
                  <h4>System Instructions</h4>
                  <pre className="system-instruction-box">{PROCESS_SYSTEM_INSTRUCTION}</pre>
                </div>
                <div className="console-section">
                  <h4>Active Inventory Resources</h4>
                  <p>{inventory.length} items currently in operations warehouse.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {qaAgentOpen && (
        <div className="agent-overlay">
          <div className="agent-modal">
            <button className="close-modal" onClick={() => setQA_AgentOpen(false)}>×</button>
            <div className="agent-console-panel">
              <div className="panel-header">
                <span className="agent-emoji">📋</span>
                <h3>QA Agent Console</h3>
                <span className="status-badge">Layer 3 - Quality Verification</span>
              </div>
              <div className="console-body">
                <p className="console-description">
                  The QA Agent verifies delivered project outcomes against project requirements to ensure high quality standards.
                </p>
                <div className="console-section">
                  <h4>System Instructions</h4>
                  <pre className="system-instruction-box">{JOB_VERIFICATION_SYSTEM_INSTRUCTION}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <GeminiAPIProvider>
        <QA_Agent
          jobs={jobs}
          inventory={inventory}
          setJobs={setJobs}
          setTimeline={setTimeline}
          verifyOutcomeRef={verifyOutcomeRef}
        />
        <GeminiAPIProvider>
          <OperationsAgent
            inventory={inventory}
            setInventory={setInventory}
            setTimeline={setTimeline}
            setActiveAction={setActiveAction}
            setActionTriggerCount={setActionTriggerCount}
            setActiveResources={setActiveResources}
            executeProcessRef={executeProcessRef}
            sendMessageRef={sendOperationsMessageRef}
            onDeliver={handleDeliver}
            onArchive={() => handleArchive(jobs.find(j => j.status === 'in_progress')?.id || '')}
          />
        </GeminiAPIProvider>
      </GeminiAPIProvider>

      <footer className="attribution-footer">
        NimbusRoofing Operations Center - Powered by Agent-CEO Hierarchy
      </footer>
    </div>
  );
}

function App() {
  // Root provider serves the public website modals, Nancye Admin and any view that
  // calls useGeminiAPIContext() outside a dedicated agent provider.
  return (
    <GeminiAPIProvider>
      <RoofingAppContainer />
    </GeminiAPIProvider>
  );
}

export default App;
