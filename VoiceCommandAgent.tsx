import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage, Type } from '@google/genai';
import { Mic, Square, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Job } from './types';

interface VoiceCommandAgentProps {
  jobs: Job[];
  onStartJob: (jobId: string) => void;
  onSetFilter: (status: string) => void;
  onSetDifficultyFilter: (difficulty: string) => void;
  onSetNancyeOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onSetProcessAgentOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onSetQA_AgentOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onClose: () => void;
}

export function VoiceCommandAgent({
  jobs,
  onStartJob,
  onSetFilter,
  onSetDifficultyFilter,
  onSetNancyeOpen,
  onSetProcessAgentOpen,
  onSetQA_AgentOpen,
  onClose
}: VoiceCommandAgentProps) {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  const [status, setStatus] = useState<string>('Ready to listen...');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sessionRef = useRef<any>(null);

  const stopSession = useCallback(() => {
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    setIsActive(false);
    setIsConnecting(false);
    setStatus('Session ended.');
  }, []);

  const startSession = async () => {
    setIsConnecting(true);
    setStatus('Connecting to Gemini...');
    setTranscript([]);

    try {
      // AI Studio injects the key as process.env.API_KEY (the rest of the app reads that); keep GEMINI_API_KEY as a fallback.
      const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error('Gemini API key not configured.');
      const ai = new GoogleGenAI({ apiKey });
      
      const session = await ai.live.connect({
        // gemini-3.1-flash-live-preview shuts down 2026-11-17; gemini-3.8-live is the GA replacement.
        model: "gemini-3.8-live",
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: `You are the NimbusRoofing Voice Command Agent.
Your goal is to help the user control the application using voice commands.
You can perform the following actions:
- Start a job: Use the start_job tool with the jobId.
- Set a status filter: Use the set_filter tool with the status ('all', 'not_started', 'in_progress', 'completed', 'failed').
- Set a difficulty filter: Use the set_difficulty tool with the difficulty ('all', 'standard', 'complex', 'emergency').
- Open/Close Nancye Admin: Use open_nancye, close_nancye, or toggle_nancye.
- Open Process Agent: Use open_process_agent.
- Open QA Agent: Use open_qa_agent.

Current Jobs:
${JSON.stringify(jobs.map(j => ({ id: j.id, name: j.name, status: j.status, difficulty: j.difficulty })))}

When the user says something like "Start the storm damage job", find the jobId for "Storm Damage Emergency" and call start_job.
When the user says "Show me completed jobs", call set_filter with 'completed'.
When the user says "Show me emergency jobs", call set_difficulty with 'emergency'.
When the user says "Open Nancye", call open_nancye.
Be concise in your audio responses.`,
          tools: [{
            functionDeclarations: [
              {
                name: 'start_job',
                description: 'Start a roofing job by its ID.',
                parameters: {
                  type: Type.OBJECT,
                  properties: {
                    jobId: { type: Type.STRING, description: 'The ID of the job to start' }
                  },
                  required: ['jobId']
                }
              },
              {
                name: 'set_filter',
                description: 'Filter the job list by status.',
                parameters: {
                  type: Type.OBJECT,
                  properties: {
                    status: { 
                      type: Type.STRING, 
                      enum: ['all', 'not_started', 'in_progress', 'completed', 'failed'],
                      description: 'The status to filter by' 
                    }
                  },
                  required: ['status']
                }
              },
              {
                name: 'set_difficulty',
                description: 'Filter the job list by difficulty.',
                parameters: {
                  type: Type.OBJECT,
                  properties: {
                    difficulty: { 
                      type: Type.STRING, 
                      enum: ['all', 'standard', 'complex', 'emergency'],
                      description: 'The difficulty level to filter by' 
                    }
                  },
                  required: ['difficulty']
                }
              },
              {
                name: 'open_nancye',
                description: 'Open the Nancye Admin panel.',
                parameters: { type: Type.OBJECT, properties: {} }
              },
              {
                name: 'close_nancye',
                description: 'Close the Nancye Admin panel.',
                parameters: { type: Type.OBJECT, properties: {} }
              },
              {
                name: 'toggle_nancye',
                description: 'Toggle the Nancye Admin panel.',
                parameters: { type: Type.OBJECT, properties: {} }
              },
              {
                name: 'open_process_agent',
                description: 'Open the Process Agent panel.',
                parameters: { type: Type.OBJECT, properties: {} }
              },
              {
                name: 'open_qa_agent',
                description: 'Open the QA Agent panel.',
                parameters: { type: Type.OBJECT, properties: {} }
              }
            ]
          }]
        },
        callbacks: {
          onopen: () => {
            setIsConnecting(false);
            setIsActive(true);
            setStatus('Listening...');
            startAudioCapture(session);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.toolCall) {
              const responses = [];
              for (const call of message.toolCall.functionCalls) {
                const { name, args } = call;
                console.log('Voice Command Tool Call:', name, args);
                
                if (name === 'start_job') onStartJob(args.jobId);
                else if (name === 'set_filter') onSetFilter(args.status);
                else if (name === 'set_difficulty') onSetDifficultyFilter(args.difficulty);
                else if (name === 'open_nancye') onSetNancyeOpen(true);
                else if (name === 'close_nancye') onSetNancyeOpen(false);
                else if (name === 'toggle_nancye') onSetNancyeOpen(prev => !prev);
                else if (name === 'open_process_agent') onSetProcessAgentOpen(true);
                else if (name === 'open_qa_agent') onSetQA_AgentOpen(true);

                responses.push({
                  name,
                  response: { status: 'success' },
                  id: call.id
                });
              }
              session.sendToolResponse({ functionResponses: responses });
            }

            if (message.serverContent?.modelTurn?.parts) {
              for (const part of message.serverContent.modelTurn.parts) {
                if (part.text) {
                  setTranscript(prev => [...prev, `Gemini: ${part.text}`]);
                }
                if (part.inlineData) {
                  playAudioChunk(part.inlineData.data);
                }
              }
            }
          },
          onclose: () => {
            stopSession();
          },
          onerror: (error) => {
            console.error('Live API Error:', error);
            setStatus(`Error: ${error.message}`);
            stopSession();
          }
        }
      });

      sessionRef.current = session;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error('Failed to start voice session:', error);
      setStatus(`Failed to connect: ${error.message}`);
      setIsConnecting(false);
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const startAudioCapture = async (session: any) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const audioContext = new AudioContext({ sampleRate: 16000 });
      audioContextRef.current = audioContext;

      const source = audioContext.createMediaStreamSource(stream);
      const processor = audioContext.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (e) => {
        const inputData = e.inputBuffer.getChannelData(0);
        const pcmData = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          pcmData[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7FFF;
        }
        
        const binary = String.fromCharCode(...new Uint8Array(pcmData.buffer));
        session.sendRealtimeInput({
          audio: {
            data: btoa(binary),
            mimeType: 'audio/pcm;rate=16000'
          }
        });
      };

      source.connect(processor);
      processor.connect(audioContext.destination);
    } catch (error) {
      console.error('Audio capture failed:', error);
      setStatus('Microphone access denied.');
      stopSession();
    }
  };

  // Audio Playback Logic
  const audioQueue = useRef<Int16Array[]>([]);
  const isPlaying = useRef(false);

  const playAudioChunk = (base64Data: string) => {
    const binary = atob(base64Data);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const pcmData = new Int16Array(bytes.buffer);
    audioQueue.current.push(pcmData);
    if (!isPlaying.current) {
      processAudioQueue();
    }
  };

  const processAudioQueue = async () => {
    if (audioQueue.current.length === 0) {
      isPlaying.current = false;
      return;
    }

    isPlaying.current = true;
    const pcmData = audioQueue.current.shift()!;
    
    if (!audioContextRef.current) return;
    
    // Live API returns 24 kHz PCM; decoding it at 16 kHz played audio slow and pitched down.
    const audioBuffer = audioContextRef.current.createBuffer(1, pcmData.length, 24000);
    const channelData = audioBuffer.getChannelData(0);
    for (let i = 0; i < pcmData.length; i++) {
      channelData[i] = pcmData[i] / 0x7FFF;
    }

    const source = audioContextRef.current.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContextRef.current.destination);
    source.onended = () => processAudioQueue();
    source.start();
  };

  useEffect(() => {
    return () => stopSession();
  }, [stopSession]);

  return (
    <div className="voice-agent-panel">
      <div className="voice-agent-header">
        <div className="voice-status">
          <div className={`status-indicator ${isActive ? 'active' : ''}`} />
          <span>{status}</span>
        </div>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>

      <div className="voice-agent-body">
        <AnimatePresence mode="wait">
          {!isActive && !isConnecting ? (
            <motion.div 
              key="start"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="voice-start-screen"
            >
              <div className="mic-circle" onClick={startSession}>
                <Mic size={48} />
              </div>
              <p>Click to start voice control</p>
              <div className="voice-tips">
                <p>Try saying:</p>
                <ul>
                  <li>"Start the storm damage job"</li>
                  <li>"Show me completed projects"</li>
                  <li>"Open Nancye Admin"</li>
                </ul>
              </div>
            </motion.div>
          ) : isConnecting ? (
            <motion.div 
              key="connecting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="voice-loading"
            >
              <Loader2 size={48} className="animate-spin" />
              <p>Initializing Voice AI...</p>
            </motion.div>
          ) : (
            <motion.div 
              key="active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="voice-active-screen"
            >
              <div className="voice-visualizer">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="visualizer-bar"
                    animate={{
                      height: [20, 40, 20],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </div>
              
              <div className="voice-transcript-container">
                {transcript.map((line, i) => (
                  <div key={i} className="transcript-line">{line}</div>
                ))}
              </div>

              <button className="stop-voice-btn" onClick={stopSession}>
                <Square size={20} />
                Stop Listening
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
