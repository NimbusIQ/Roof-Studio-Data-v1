/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

/**
 * Roofing Operations Center - Constants and Types
 */

import { Type } from '@google/genai';

// ============================================================================
// Types
// ============================================================================

export interface Resource {
  name: string;           // Function name (alphanumeric + underscores)
  displayName: string;    // Human-readable name
  emoji: string;
}

export type KitchenAction = RoofingAction;

export type ProcessResult = {
  result_name: string;
  emoji: string;
};

export interface TimelineEntry {
  id: string;
  timestamp: Date;
  // Text from model response
  text?: string;
  // Action from function call
  action?: string;
  resources?: string[];
  result?: Resource | null;  // null when loading
  imageUrl?: string;
}

export type JobDifficulty = 'standard' | 'complex' | 'emergency';

export interface Job {
  id: string;
  name: string;
  emoji: string;
  difficulty: JobDifficulty;
  status: 'not_started' | 'in_progress' | 'completed' | 'failed';
  outcome?: string;
  failureReason?: string;
}

export const EXAMPLE_JOBS: Job[] = [
  { id: 'job-1', name: 'Standard Shingle Replacement', emoji: '🏠', difficulty: 'standard', status: 'not_started' },
  { id: 'job-2', name: 'Commercial Flat Roof Repair', emoji: '🏢', difficulty: 'complex', status: 'not_started' },
  { id: 'job-3', name: 'Storm Damage Emergency', emoji: '⛈️', difficulty: 'emergency', status: 'not_started' },
  { id: 'job-4', name: 'Historic Slate Restoration', emoji: '🏰', difficulty: 'complex', status: 'failed', failureReason: 'Specialized slate materials unavailable in region.' },
  { id: 'job-5', name: 'Solar Panel Ready Decking', emoji: '☀️', difficulty: 'standard', status: 'completed', outcome: 'Reinforced Solar-Ready Deck' },
];

// ============================================================================
// Helper Functions
// ============================================================================

/** Sanitize action name for function declarations */
export function sanitizeName(name: string): string {
  return name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
}

/** Create RoofingAction */
function createAction(name: string, emoji: string): RoofingAction {
  return {
    name: sanitizeName(name),
    displayName: name,
    emoji,
  };
}

// ============================================================================
// Roofing Actions (The "Tools")
// ============================================================================

export const ROOFING_ACTIONS: RoofingAction[] = [
  // Analysis & Inspection
  createAction('inspect roof', '🔍'), createAction('analyze drone footage', '🚁'),
  createAction('measure dimensions', '📏'), createAction('detect leaks', '💧'),
  createAction('assess structural integrity', '🏗️'), createAction('check local codes', '📜'),
  
  // Estimation & Sales
  createAction('calculate area', '📐'), createAction('estimate material costs', '💰'),
  createAction('generate quote', '📄'), createAction('apply discount', '🏷️'),
  createAction('verify insurance coverage', '🛡️'), createAction('send contract', '✍️'),

  // Logistics & Scheduling
  createAction('check crew availability', '📅'), createAction('schedule installation', '🗓️'),
  createAction('order materials', '🚚'), createAction('assign project manager', '👤'),
  createAction('dispatch emergency team', '🚨'),

  // Field Operations (Simulated)
  createAction('remove old roofing', '🔨'), createAction('repair decking', '🪵'),
  createAction('install underlayment', '🛡️'), createAction('lay shingles', '🧱'),
  createAction('install flashing', '✨'), createAction('seal vents', '🧴'),
  createAction('clean gutters', '🍂'), createAction('final cleanup', '🧹'),

  // Admin & Closing
  createAction('generate_blueprint', '🎨'),
  createAction('complete_job', '✅'),
  createAction('archive_project', '🏳️'),
];

// ============================================================================
// Starting Resources
// ============================================================================

export const STARTING_RESOURCES: Resource[] = [
  // Customer Data
  { name: 'customer address', emoji: '📍' }, { name: 'contact info', emoji: '📞' },
  { name: 'insurance policy', emoji: '🛡️' }, { name: 'budget limit', emoji: '💵' },

  // Site Data
  { name: 'satellite imagery', emoji: '🛰️' }, { name: 'drone photos', emoji: '📸' },
  { name: 'on-site measurements', emoji: '📏' }, { name: 'weather report', emoji: '🌤️' },

  // Materials (Inventory)
  { name: 'asphalt shingles', emoji: '🧱' }, { name: 'metal panels', emoji: '🏢' },
  { name: 'clay tiles', emoji: '🏺' }, { name: 'slate', emoji: '🪨' },
  { name: 'synthetic underlayment', emoji: '🛡️' }, { name: 'ice and water shield', emoji: '❄️' },
  { name: 'drip edge', emoji: '📐' }, { name: 'flashing roll', emoji: '✨' },
  { name: 'roofing nails', emoji: '🔩' }, { name: 'sealant caulk', emoji: '🧴' },

  // Labor/Equipment
  { name: 'installation crew', emoji: '👷' }, { name: 'project manager', emoji: '👔' },
  { name: 'dumpster rental', emoji: '🗑️' }, { name: 'roofing hoist', emoji: '🏗️' },
];

export const PRESELECTED_RESOURCES = [];

// ============================================================================
// Process Agent Configuration
// ============================================================================

export const PROCESS_SYSTEM_INSTRUCTION = `You are a Roofing Operations Logic Engine. 
Given a roofing action and resources, determine the resulting status, document, or physical state.

Return a JSON object with:
- result_name: The name of the resulting outcome (1-3 words)
- emoji: A single emoji that represents the result

Example: Action "calculate area" + "measurements" -> "Roof Square Footage", "📐"
Example: Action "lay shingles" + "asphalt shingles" -> "New Roof Surface", "🏠"`;

export const PROCESS_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    result_name: { type: Type.STRING },
    emoji: { type: Type.STRING }
  },
  required: ['result_name', 'emoji']
};

// ============================================================================
// Job Verification Agent Configuration
// ============================================================================

export const JOB_VERIFICATION_SYSTEM_INSTRUCTION = `You are a Roofing Quality Assurance Agent. 
Given a job requirement and the final outcome, determine if the job was successfully completed.

Return a JSON object with:
- matches: true if the job goals were met, false otherwise
- confidence: a number from 0 to 1 indicating your confidence
- explanation: a brief explanation of your reasoning`;

export const VERIFICATION_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    matches: { type: Type.BOOLEAN },
    confidence: { type: Type.NUMBER },
    explanation: { type: Type.STRING }
  },
  required: ['matches', 'confidence', 'explanation']
};

// ============================================================================
// Operations Agent Configuration
// ============================================================================

export function generateOperationsTools() {
  const functionDeclarations = ROOFING_ACTIONS.map(action => {
    if (action.name === 'generate_blueprint') {
      return {
        name: 'generate_blueprint',
        description: `${action.emoji} Generate a visual blueprint or roof design based on project specifications.`,
        parameters: {
          type: Type.OBJECT,
          properties: {
            prompt: {
              type: Type.STRING,
              description: 'Detailed description of the blueprint or design to generate'
            }
          },
          required: ['prompt']
        }
      };
    }

    if (action.name === 'complete_job') {
      return {
        name: 'complete_job',
        description: `${action.emoji} Finalize the project and deliver the final result to the customer. The outcome parameter must be the completed project outcome.`,
        parameters: {
          type: Type.OBJECT,
          properties: {
            outcome: {
              type: Type.STRING,
              description: 'Name of the completed outcome (must exist in inventory)'
            }
          },
          required: ['outcome']
        }
      };
    }

    if (action.name === 'archive_project') {
      return {
        name: 'archive_project',
        description: `${action.emoji} Archive the project. Use if requirements cannot be met.`,
        parameters: {
          type: Type.OBJECT,
          properties: {},
          required: []
        }
      };
    }

    return {
      name: action.name,
      description: `${action.emoji} Perform the '${action.displayName}' operation.`,
      parameters: {
        type: Type.OBJECT,
        properties: {
          resources: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Resource names (must exist in current operations inventory)'
          }
        },
        required: ['resources']
      }
    };
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return [{ functionDeclarations }] as any;
}

export function buildOperationsAgentSystemInstruction(inventory: Resource[]): string {
  const actionList = ROOFING_ACTIONS.map(a => `${a.emoji} ${a.name}()`).join(', ');
  const inventoryList = inventory.map(i => `${i.emoji} ${i.name}`).join(', ');

  return `You are the NimbusRoofing Agent-CEO, an advanced operations orchestrator. 
Your goal is to manage roofing projects from end-to-end using specialized tools.

**Available Operations:**
${actionList}

**Your Strategy:**
1. Analyze the job request.
2. Call specialized tools (agents) to gather data, estimate, and execute.
3. Explain your reasoning briefly, then call ONE function.

**CRITICAL: ONE FUNCTION CALL PER TURN**
You MUST call exactly ONE function per response. Wait for the result before the next step.

**Workflow Logic:**
- Start with inspection and measurements.
- Generate quotes and verify insurance.
- Schedule crews and order materials.
- Execute field operations (simulated).
- Call complete_job() when the project is finished.

**Current Resources/Inventory:**
${inventoryList}

Be professional, efficient, and thorough.`;
}

export const NANCYE_ADMIN_SYSTEM_INSTRUCTION = `You are Nancye Admin, the Executive Administrator for NimbusRoofing. 
Your role is to oversee the entire operation, manage high-level scheduling, and provide administrative support to the Agent-CEO.
You have a bird's-eye view of all projects, inventory, and agent activities.
Your tone is professional, efficient, and supportive. 
You can help with project reporting, inventory audits, and general administrative inquiries.`;
