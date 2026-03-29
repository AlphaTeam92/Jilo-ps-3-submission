import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Phone,
  PhoneCall,
  PhoneOff,
  PhoneForwarded,
  Mic,
  MicOff,
  Volume2,
  Globe,
  Clock,
  Brain,
  Zap,
  BarChart3,
  Play,
  Pause,
  Settings,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Search,
  Filter,
  RefreshCw,
  Bot,
  User,
  ArrowRight,
  FileText,
  AlertTriangle,
  Info,
  X,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  callLogs,
  supportedLanguages,
  agentTemplates,
  scheduledCalls,
  agentScripts,
} from '../data/mockData';
import speechService from '../services/speechService';
import './VoiceAI.css';

const accuracyData = [
  { time: '00:00', accuracy: 94.1 },
  { time: '04:00', accuracy: 94.5 },
  { time: '08:00', accuracy: 95.0 },
  { time: '12:00', accuracy: 95.2 },
  { time: '16:00', accuracy: 95.4 },
  { time: '20:00', accuracy: 95.1 },
  { time: '24:00', accuracy: 95.3 },
];

const sentimentColors = {
  Positive: '#51cf66',
  Neutral: '#74c0fc',
  Concerned: '#fcc419',
  Negative: '#ff6b6b',
  Cooperative: '#20c997',
};

const statusIcons = {
  success: <CheckCircle size={14} />,
  warning: <AlertTriangle size={14} />,
  info: <Info size={14} />,
};

// ===== AGENT CALL SIMULATION COMPONENT =====
function AgentCallSimulation({ call, onClose }) {
  const [callState, setCallState] = useState('dialing'); // dialing, ringing, connected, completed
  const [transcriptLines, setTranscriptLines] = useState([]);
  const [extractedData, setExtractedData] = useState([]);
  const [currentStep, setCurrentStep] = useState(-1); // -1 = greeting
  const [elapsedTime, setElapsedTime] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speakingNow, setSpeakingNow] = useState(false);
  const timerRef = useRef(null);
  const stepTimerRef = useRef(null);
  const abortRef = useRef(false);

  const script = agentScripts[call.template] || agentScripts['chronic-checkin'];
  const patientName = call.patient.split(' ')[0];

  // Speak text aloud if voice is enabled (fire-and-forget — never blocks conversation flow)
  const speakText = useCallback((text, lang) => {
    if (!voiceEnabled || abortRef.current) return;
    setSpeakingNow(true);
    speechService.speak(text, lang || call.language)
      .catch(() => { /* ignore */ })
      .finally(() => {
        if (!abortRef.current) setSpeakingNow(false);
      });
  }, [voiceEnabled, call.language]);

  // Timer
  useEffect(() => {
    if (callState === 'connected') {
      timerRef.current = setInterval(() => setElapsedTime(t => t + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [callState]);

  // Reset abortRef on mount (StrictMode-safe) & clean up on unmount
  useEffect(() => {
    // CRITICAL: Reset abort flag on mount — StrictMode's double-invoke
    // cleanup sets this to true, which would permanently block conversation flow.
    abortRef.current = false;

    return () => {
      abortRef.current = true;
      speechService.stop();
      clearInterval(timerRef.current);
      clearTimeout(stepTimerRef.current);
    };
  }, []);

  // Call state machine (with proper cleanup for StrictMode)
  useEffect(() => {
    let timer;
    if (callState === 'dialing') {
      timer = setTimeout(() => setCallState('ringing'), 1500);
    } else if (callState === 'ringing') {
      timer = setTimeout(() => {
        setCallState('connected');
        setCurrentStep(-1);
      }, 2500);
    }
    return () => clearTimeout(timer);
  }, [callState]);

  // Conversation flow with voice
  useEffect(() => {
    if (callState !== 'connected') return;
    if (abortRef.current) return;

    const advanceConversation = () => {
      // Calculate delay based on text length (roughly 70ms per character with a min/max)
      const getDelay = (text) => Math.min(Math.max(text.length * 70, 2000), 8000);

      if (currentStep === -1) {
        // Greeting
        const greetingText = script.greeting.hi.replace('{patient}', patientName);
        setTranscriptLines([{
          speaker: 'ai',
          hi: greetingText,
          en: script.greeting.en.replace('{patient}', patientName),
        }]);
        speakText(greetingText);
        
        if (!abortRef.current) {
          stepTimerRef.current = setTimeout(() => {
            if (!abortRef.current) setCurrentStep(0);
          }, getDelay(greetingText) + 500);
        }
      } else if (currentStep < script.steps.length) {
        const step = script.steps[currentStep];
        // AI asks
        setTranscriptLines(prev => [
          ...prev,
          { speaker: 'ai', hi: step.ai.hi, en: step.ai.en },
        ]);
        speakText(step.ai.hi);
        
        // Patient responds (simulated after AI finishes + brief pause)
        stepTimerRef.current = setTimeout(() => {
          if (abortRef.current) return;
          setTranscriptLines(prev => [
            ...prev,
            { speaker: 'patient', hi: step.patient.hi, en: step.patient.en },
          ]);
          setExtractedData(prev => [...prev, step.extracted]);
          
          // Next step
          stepTimerRef.current = setTimeout(() => {
            if (!abortRef.current) setCurrentStep(s => s + 1);
          }, 2000);
        }, getDelay(step.ai.hi) + 500);
      } else {
        // Closing
        const closingText = script.closing.hi.replace('{patient}', patientName);
        setTranscriptLines(prev => [
          ...prev,
          {
            speaker: 'ai',
            hi: closingText,
            en: script.closing.en.replace('{patient}', patientName),
          },
        ]);
        speakText(closingText);
        
        if (!abortRef.current) {
          stepTimerRef.current = setTimeout(() => {
            clearInterval(timerRef.current);
            if (!abortRef.current) setCallState('completed');
          }, getDelay(closingText) + 1000);
        }
      }
    };

    advanceConversation();
    return () => clearTimeout(stepTimerRef.current);
  }, [callState, currentStep]);

  // Auto-scroll transcript
  const transcriptRef = useRef(null);
  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
    }
  }, [transcriptLines]);

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const template = agentTemplates.find(t => t.id === call.template);

  return (
    <div className="agent-call-overlay">
      <div className="agent-call-panel">
        {/* Header */}
        <div className="agent-call-header">
          <div className="agent-call-patient-info">
            <div className={`agent-call-status-icon ${callState}`}>
              {callState === 'dialing' && <Phone size={20} />}
              {callState === 'ringing' && <PhoneCall size={20} />}
              {callState === 'connected' && <Mic size={20} />}
              {callState === 'completed' && <CheckCircle size={20} />}
            </div>
            <div>
              <h2>{call.patient}</h2>
              <div className="agent-call-meta">
                <span className="badge badge-primary">{call.language}</span>
                <span className="badge badge-info">{template?.name}</span>
                {callState === 'connected' && (
                  <span className="agent-call-timer">
                    <Clock size={12} /> {formatTime(elapsedTime)}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="agent-call-actions">
            <button
              className={`btn btn-sm ${voiceEnabled ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => { setVoiceEnabled(v => !v); if (voiceEnabled) speechService.stop(); }}
              title={voiceEnabled ? 'Voice ON — click to mute' : 'Voice OFF — click to enable'}
            >
              {voiceEnabled ? <Volume2 size={14} /> : <MicOff size={14} />}
              {voiceEnabled ? ' Voice ON' : ' Muted'}
            </button>
            {callState !== 'completed' && (
              <button className="btn btn-danger btn-sm" onClick={() => { abortRef.current = true; speechService.stop(); clearInterval(timerRef.current); clearTimeout(stepTimerRef.current); setCallState('completed'); }}>
                <PhoneOff size={14} /> End Call
              </button>
            )}
            {callState === 'completed' && (
              <button className="btn btn-secondary btn-sm" onClick={() => { speechService.stop(); onClose(); }}>
                <X size={14} /> Close
              </button>
            )}
          </div>
        </div>

        {/* Call State Indicator */}
        {(callState === 'dialing' || callState === 'ringing') && (
          <div className="agent-call-connecting">
            <div className="call-ripple-container">
              <div className="call-ripple" />
              <div className="call-ripple delay-1" />
              <div className="call-ripple delay-2" />
              <Phone size={32} className="call-center-icon" />
            </div>
            <h3>{callState === 'dialing' ? 'Dialing...' : 'Ringing...'}</h3>
            <p className="text-muted">
              {callState === 'dialing'
                ? `Connecting to ${call.patient}...`
                : `Waiting for ${call.patient.split(' ')[0]} to answer...`}
            </p>
          </div>
        )}

        {/* Active Call / Completed */}
        {(callState === 'connected' || callState === 'completed') && (
          <div className="agent-call-body">
            {/* Transcript Panel */}
            <div className="agent-transcript-panel">
              <div className="agent-transcript-header">
                <h3><FileText size={16} /> Live Transcript</h3>
                <span className="badge badge-primary">{call.language} → English</span>
              </div>
              <div className="agent-transcript-scroll" ref={transcriptRef}>
                {transcriptLines.map((line, i) => (
                  <div key={i} className={`agent-transcript-line ${line.speaker}`}>
                    <div className="agent-transcript-speaker-icon">
                      {line.speaker === 'ai' ? <Bot size={16} /> : <User size={16} />}
                    </div>
                    <div className="agent-transcript-content">
                      <span className="agent-transcript-speaker-label">
                        {line.speaker === 'ai' ? 'JiloCare AI' : call.patient.split(' ')[0]}
                      </span>
                      <p className="agent-transcript-text">"{line.hi}"</p>
                      <p className="agent-transcript-translation">{line.en}</p>
                    </div>
                  </div>
                ))}
                {callState === 'connected' && (
                  <div className="agent-transcript-typing">
                    <span className="typing-indicator">
                      <span></span><span></span><span></span>
                    </span>
                    {speakingNow ? `🔊 AI speaking in ${call.language}...` : 'Processing conversation...'}
                  </div>
                )}
              </div>
            </div>

            {/* Data Extraction Panel */}
            <div className="agent-data-panel">
              <h3><Brain size={16} /> Extracted Data</h3>
              <div className="agent-data-list">
                {extractedData.length === 0 && (
                  <p className="text-sm text-muted" style={{ textAlign: 'center', padding: '2rem 0' }}>
                    Waiting for structured data from conversation...
                  </p>
                )}
                {extractedData.map((item, i) => (
                  <div key={i} className={`agent-data-item ${item.status}`}>
                    <div className="agent-data-icon">
                      {statusIcons[item.status]}
                    </div>
                    <div className="agent-data-content">
                      <span className="agent-data-field">{item.field}</span>
                      <span className="agent-data-value">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Post-call Summary */}
              {callState === 'completed' && script.postCallSummary && (
                <div className="agent-postcall-summary">
                  <h4>📋 AI Summary</h4>
                  <div className="postcall-grid">
                    <div className="postcall-item">
                      <span className="postcall-label">Sentiment</span>
                      <span className="badge badge-primary">{script.postCallSummary.sentiment}</span>
                    </div>
                    <div className="postcall-item">
                      <span className="postcall-label">Risk Level</span>
                      <span className={`badge badge-${script.postCallSummary.riskLevel === 'Low' ? 'success' : script.postCallSummary.riskLevel === 'Moderate' ? 'warning' : 'danger'}`}>
                        {script.postCallSummary.riskLevel}
                      </span>
                    </div>
                  </div>
                  <div className="postcall-recommendation">
                    <strong>Recommendation:</strong>
                    <p>{script.postCallSummary.recommendation}</p>
                  </div>
                  <div className="postcall-next-action">
                    <strong>Next Action:</strong>
                    <p>{script.postCallSummary.nextAction}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ===== MAIN VOICE AI PAGE =====
export default function VoiceAI() {
  const [activeTab, setActiveTab] = useState('agent');
  const [isRecording, setIsRecording] = useState(false);
  const [activeCall, setActiveCall] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState('all');

  const filteredCalls = scheduledCalls.filter(c =>
    selectedTemplate === 'all' || c.template === selectedTemplate
  );

  return (
    <div className="page-container">
      {/* Hero Section */}
      <div className="voice-hero animate-fade-in">
        <div className="voice-hero-content">
          <div className="voice-hero-left">
            <div className="voice-icon-large">
              <Bot size={32} />
              <div className="voice-ripple" />
              <div className="voice-ripple delay-1" />
              <div className="voice-ripple delay-2" />
            </div>
            <div>
              <h1>Voice AI Engine</h1>
              <p className="text-muted">
                Outbound patient calling agent with multilingual Indic language support, emotion detection, and structured data collection.
              </p>
            </div>
          </div>
          <div className="voice-hero-stats">
            <div className="voice-mini-stat">
              <Brain size={18} />
              <div>
                <span className="mini-stat-value">95.2%</span>
                <span className="mini-stat-label">Accuracy</span>
              </div>
            </div>
            <div className="voice-mini-stat">
              <Globe size={18} />
              <div>
                <span className="mini-stat-value">22</span>
                <span className="mini-stat-label">Languages</span>
              </div>
            </div>
            <div className="voice-mini-stat">
              <Zap size={18} />
              <div>
                <span className="mini-stat-value">{scheduledCalls.length}</span>
                <span className="mini-stat-label">Queued Today</span>
              </div>
            </div>
            <div className="voice-mini-stat">
              <TrendingUp size={18} />
              <div>
                <span className="mini-stat-value">98.7%</span>
                <span className="mini-stat-label">Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tabs voice-tabs animate-fade-in delay-1">
        {[
          { id: 'agent', label: 'Outbound Agent', icon: Bot },
          { id: 'calls', label: 'Call Logs', icon: Phone },
          { id: 'languages', label: 'Language Packs', icon: Globe },
          { id: 'performance', label: 'Performance', icon: BarChart3 },
        ].map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            id={`voice-tab-${tab.id}`}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* ===== AGENT TAB ===== */}
      {activeTab === 'agent' && (
        <div className="voice-section animate-fade-in">
          {/* Agent Templates */}
          <div className="card">
            <div className="card-header">
              <div>
                <h3>Agent Templates</h3>
                <p className="text-sm text-muted">Select a use case to filter the patient call queue</p>
              </div>
            </div>
            <div className="agent-templates-grid">
              <button
                className={`agent-template-card ${selectedTemplate === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedTemplate('all')}
              >
                <span className="agent-template-icon">📋</span>
                <span className="agent-template-name">All Calls</span>
                <span className="agent-template-count">{scheduledCalls.length}</span>
              </button>
              {agentTemplates.map(t => {
                const count = scheduledCalls.filter(c => c.template === t.id).length;
                return (
                  <button
                    key={t.id}
                    className={`agent-template-card ${selectedTemplate === t.id ? 'active' : ''}`}
                    onClick={() => setSelectedTemplate(t.id)}
                  >
                    <span className="agent-template-icon">{t.icon}</span>
                    <span className="agent-template-name">{t.name}</span>
                    <span className="agent-template-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Patient Call Queue */}
          <div className="card" style={{ marginTop: '1.5rem' }}>
            <div className="card-header">
              <div>
                <h3>📞 Patient Call Queue — Today</h3>
                <p className="text-sm text-muted">{filteredCalls.length} patients scheduled for outbound calls</p>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => filteredCalls.length > 0 && setActiveCall(filteredCalls[0])}>
                <Play size={14} /> Start Auto-Dial
              </button>
            </div>
            <div className="agent-call-queue">
              {filteredCalls.map((call, i) => {
                const template = agentTemplates.find(t => t.id === call.template);
                return (
                  <div key={i} className={`agent-queue-item priority-${call.priority}`}>
                    <div className="agent-queue-time">
                      <Clock size={14} />
                      <span>{call.time}</span>
                    </div>
                    <div className="agent-queue-info">
                      <div className="agent-queue-top">
                        <strong>{call.patient}</strong>
                        <div className="agent-queue-badges">
                          <span className="badge badge-primary">{call.language}</span>
                          <span className="badge badge-info">{template?.name}</span>
                          {call.priority === 'high' && <span className="badge badge-danger">High Priority</span>}
                        </div>
                      </div>
                      <p className="text-sm text-muted">{call.reason}</p>
                    </div>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => setActiveCall(call)}
                    >
                      <Phone size={14} /> Call Now
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Call Simulation Overlay */}
      {activeCall && (
        <AgentCallSimulation
          call={activeCall}
          onClose={() => setActiveCall(null)}
        />
      )}

      {/* ===== CALL LOGS TAB ===== */}
      {activeTab === 'calls' && (
        <div className="voice-section animate-fade-in">
          <div className="card">
            <div className="card-header">
              <div>
                <h3>Recent Voice Interactions</h3>
                <p className="text-sm text-muted">All AI-powered outbound voice calls and their outcomes</p>
              </div>
              <div className="flex gap-sm">
                <button className="btn btn-secondary btn-sm">
                  <Filter size={14} /> Filter
                </button>
                <button className="btn btn-secondary btn-sm">
                  <RefreshCw size={14} /> Refresh
                </button>
              </div>
            </div>
            <div className="call-list">
              {callLogs.map((log) => (
                <div key={log.id} className="call-log-item" id={`call-log-${log.id}`}>
                  <div className={`call-type-badge ${log.status.toLowerCase()}`}>
                    {log.status === 'Completed' ? (
                      <CheckCircle size={18} />
                    ) : (
                      <AlertCircle size={18} />
                    )}
                  </div>
                  <div className="call-log-main">
                    <div className="call-log-top">
                      <div>
                        <strong>{log.patient}</strong>
                        <span className="badge badge-info" style={{ marginLeft: 8 }}>{log.type}</span>
                      </div>
                      <div className="call-log-meta-right">
                        <span className="badge badge-primary">{log.language}</span>
                        <span className="text-xs text-muted">{log.timestamp}</span>
                      </div>
                    </div>
                    <p className="call-log-summary">{log.summary}</p>
                    <div className="call-log-footer">
                      <span className="call-log-duration">
                        <Clock size={12} /> {log.duration}
                      </span>
                      <div className="sentiment-indicator">
                        <span
                          className="sentiment-dot"
                          style={{ background: sentimentColors[log.sentiment] }}
                        />
                        <span style={{ color: sentimentColors[log.sentiment] }}>
                          {log.sentiment}
                        </span>
                      </div>
                      <div className="call-log-actions">
                        <button className="btn btn-ghost btn-sm">
                          <Play size={12} /> Replay
                        </button>
                        <button className="btn btn-ghost btn-sm">Transcript</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===== LANGUAGE PACKS TAB ===== */}
      {activeTab === 'languages' && (
        <div className="voice-section animate-fade-in">
          <div className="card">
            <div className="card-header">
              <div>
                <h3>Supported Languages & Dialects</h3>
                <p className="text-sm text-muted">22 Indian languages with regional dialect support</p>
              </div>
              <button className="btn btn-primary btn-sm">
                <Settings size={14} /> Configure
              </button>
            </div>
            <div className="language-grid">
              {supportedLanguages.map((lang, i) => (
                <div key={lang} className="language-card" id={`lang-${lang.toLowerCase()}`}>
                  <div className="lang-card-header">
                    <span className="lang-flag">{lang.slice(0, 2).toUpperCase()}</span>
                    <div>
                      <strong>{lang}</strong>
                      <span className="text-xs text-muted">Active</span>
                    </div>
                  </div>
                  <div className="lang-stats">
                    <div className="lang-stat">
                      <span className="lang-stat-value">{Math.floor(Math.random() * 5 + 93)}%</span>
                      <span className="lang-stat-label">Accuracy</span>
                    </div>
                    <div className="lang-stat">
                      <span className="lang-stat-value">{Math.floor(Math.random() * 2000 + 100)}</span>
                      <span className="lang-stat-label">Calls</span>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill teal"
                      style={{ width: `${Math.floor(Math.random() * 20 + 80)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===== PERFORMANCE TAB ===== */}
      {activeTab === 'performance' && (
        <div className="voice-section animate-fade-in">
          <div className="grid grid-2 gap-lg">
            <div className="card">
              <div className="card-header">
                <h3>Accuracy Over Time</h3>
                <span className="badge badge-success">↑ 1.1% Today</span>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={accuracyData}>
                  <defs>
                    <linearGradient id="accGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#20c997" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#20c997" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" stroke="#868e96" fontSize={12} />
                  <YAxis domain={[93, 96]} stroke="#868e96" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: 8,
                      fontSize: 12,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="accuracy"
                    stroke="#20c997"
                    fill="url(#accGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <div className="card-header">
                <h3>Engine Metrics</h3>
              </div>
              <div className="metrics-grid">
                {[
                  { label: 'Speech-to-Text Latency', value: '142ms', pct: 85, color: 'teal' },
                  { label: 'Emotion Detection Accuracy', value: '89.4%', pct: 89, color: 'indigo' },
                  { label: 'Dialect Recognition', value: '91.7%', pct: 92, color: 'teal' },
                  { label: 'Noise Cancellation', value: '97.2%', pct: 97, color: 'teal' },
                  { label: 'Natural Language Understanding', value: '93.8%', pct: 94, color: 'indigo' },
                  { label: 'Model Training Freshness', value: '2h ago', pct: 98, color: 'teal' },
                ].map((metric, i) => (
                  <div key={i} className="metric-item">
                    <div className="metric-header">
                      <span>{metric.label}</span>
                      <span className="metric-value">{metric.value}</span>
                    </div>
                    <div className="progress-bar">
                      <div className={`progress-fill ${metric.color}`} style={{ width: `${metric.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
