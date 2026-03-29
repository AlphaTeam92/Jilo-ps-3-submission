import { useState } from 'react';
import {
  Download,
  Users,
  HeartPulse,
  Activity,
  ArrowUpRight,
  RefreshCw,
  Phone,
  Globe,
  CheckCircle,
  TrendingUp,
  Database,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
  AreaChart,
  Area,
} from 'recharts';
import {
  patients,
  healthCenterStats,
  riskDistribution,
  bmiDistribution,
  languageStats,
  monthlyTrendData,
  dataCollectionStats,
  weeklyCallData,
} from '../data/mockData';
import './Analytics.css';

const radarData = [
  { metric: 'Avg Heart Risk', value: 72 },
  { metric: 'Avg Diabetic Risk', value: 65 },
  { metric: 'Avg Hypertension', value: 80 },
  { metric: 'Obesity Prevalence', value: 45 },
  { metric: 'Avg Stress Level', value: 68 },
  { metric: 'Poor Diet Quality', value: 55 },
];

const bloodPressureTrend = patients.map((p) => ({
  name: p.name.split(' ')[0],
  systolic: p.systolic_bp,
  diastolic: p.diastolic_bp,
}));

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} style={{ color: entry.color }}>
          {entry.name}: <strong>{entry.value}</strong>
        </p>
      ))}
    </div>
  );
};

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="page-container">
      {/* Header */}
      <div className="patients-header animate-fade-in">
        <div>
          <h1>Analytics & Structured Reporting</h1>
          <p className="text-muted">
            Population health metrics, engagement trends, and structured data collection dashboard.
          </p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" id="export-report">
            <Download size={16} /> Export Report
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tabs animate-fade-in delay-1" style={{ width: 'fit-content', marginTop: '1rem', marginBottom: '1.5rem' }}>
        {[
          { id: 'overview', label: 'Clinical Overview' },
          { id: 'engagement', label: 'Engagement Trends' },
          { id: 'data', label: 'Data Collection' },
        ].map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ===== CLINICAL OVERVIEW TAB ===== */}
      {activeTab === 'overview' && (
        <>
          {/* High-level metrics */}
          <div className="grid grid-3 gap-lg animate-fade-in delay-1">
            {[
              { label: 'Total High Risk', value: '256', change: '+8', type: 'negative', icon: HeartPulse, color: 'warm' },
              { label: 'Average BMI', value: '27.2', change: '+0.4', type: 'negative', icon: Users, color: 'indigo' },
              { label: 'Active Screenings', value: '1,248', change: '+18%', type: 'positive', icon: Activity, color: 'teal' },
            ].map((metric, i) => (
              <div key={i} className={`card stat-card ${metric.color}`}>
                <div className="stat-header">
                  <div className={`stat-icon ${metric.color}`}>
                    <metric.icon size={22} />
                  </div>
                </div>
                <div className="stat-body">
                  <span className="stat-value">{metric.value}</span>
                  <span className="stat-label">{metric.label}</span>
                </div>
                <div className={`stat-change ${metric.type}`}>
                  <ArrowUpRight size={14} />
                  <span>{metric.change}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Row 1 */}
          <div className="dashboard-grid" style={{ marginTop: '1.5rem' }}>
            <div className="card animate-fade-in delay-2">
              <div className="card-header">
                <div>
                  <h3>Population Risk Profile</h3>
                  <p className="text-sm text-muted">Multi-dimensional view of average risks</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="metric" stroke="#868e96" fontSize={11} />
                  <PolarRadiusAxis domain={[0, 100]} stroke="rgba(255,255,255,0.05)" fontSize={10} />
                  <Radar name="Risk Score" dataKey="value" stroke="#ff6b6b" fill="#ff6b6b" fillOpacity={0.2} strokeWidth={2} />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="card animate-fade-in delay-3">
              <div className="card-header">
                <div>
                  <h3>Health Center Analysis</h3>
                  <p className="text-sm text-muted">Patient volume and risk by center (from PS dataset)</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={healthCenterStats} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" stroke="#868e96" fontSize={11} />
                  <YAxis yAxisId="left" stroke="#868e96" fontSize={12} />
                  <YAxis yAxisId="right" orientation="right" stroke="#868e96" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="top" height={36}/>
                  <Bar yAxisId="left" dataKey="patients" fill="#5c7cfa" radius={[4, 4, 0, 0]} name="Total Patients" />
                  <Bar yAxisId="left" dataKey="highRisk" fill="#ff6b6b" radius={[4, 4, 0, 0]} name="High Risk Count" />
                  <Line yAxisId="right" type="monotone" dataKey="avgBMI" stroke="#20c997" name="Avg BMI" strokeWidth={3} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Blood Pressure Trend */}
          <div className="card animate-fade-in delay-1" style={{ marginTop: '1.5rem' }}>
            <div className="card-header">
              <div>
                <h3>Systolic vs Diastolic BP</h3>
                <p className="text-sm text-muted">Patient cohort blood pressure readings</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={bloodPressureTrend} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#868e96" fontSize={12} />
                <YAxis stroke="#868e96" fontSize={12} domain={[60, 200]} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line type="step" dataKey="systolic" stroke="#fcc419" strokeWidth={3} dot={{ r: 4 }} name="Systolic BP" />
                <Line type="step" dataKey="diastolic" stroke="#5c7cfa" strokeWidth={3} dot={{ r: 4 }} name="Diastolic BP" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* ===== ENGAGEMENT TRENDS TAB ===== */}
      {activeTab === 'engagement' && (
        <>
          {/* Monthly Growth */}
          <div className="card animate-fade-in" style={{ marginTop: '0' }}>
            <div className="card-header">
              <div>
                <h3>Monthly Platform Growth</h3>
                <p className="text-sm text-muted">Patient enrollment, voice calls, and engagement rate over time</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyTrendData}>
                <defs>
                  <linearGradient id="patientsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5c7cfa" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#5c7cfa" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="callsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#20c997" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#20c997" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#868e96" fontSize={12} />
                <YAxis stroke="#868e96" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area type="monotone" dataKey="patients" stroke="#5c7cfa" fill="url(#patientsGrad)" strokeWidth={2} name="Patients Enrolled" />
                <Area type="monotone" dataKey="calls" stroke="#20c997" fill="url(#callsGrad)" strokeWidth={2} name="Voice Calls" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Language-wise Analytics */}
          <div className="card animate-fade-in" style={{ marginTop: '1.5rem' }}>
            <div className="card-header">
              <div>
                <h3>Language-wise Engagement</h3>
                <p className="text-sm text-muted">Voice call distribution across Indic languages</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={languageStats} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="language" stroke="#868e96" fontSize={11} angle={-25} textAnchor="end" />
                <YAxis stroke="#868e96" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="calls" fill="#5c7cfa" radius={[4, 4, 0, 0]} name="Total Calls" />
                <Bar dataKey="patients" fill="#20c997" radius={[4, 4, 0, 0]} name="Patients" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly Calls */}
          <div className="card animate-fade-in" style={{ marginTop: '1.5rem' }}>
            <div className="card-header">
              <div>
                <h3>Weekly Call Performance</h3>
                <p className="text-sm text-muted">Calls made, answered, and follow-ups triggered this week</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={weeklyCallData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="#868e96" fontSize={12} />
                <YAxis stroke="#868e96" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Bar dataKey="calls" fill="#5c7cfa" radius={[4, 4, 0, 0]} name="Total Calls" />
                <Bar dataKey="answered" fill="#20c997" radius={[4, 4, 0, 0]} name="Answered" />
                <Bar dataKey="followUps" fill="#fcc419" radius={[4, 4, 0, 0]} name="Follow-ups" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* ===== DATA COLLECTION TAB ===== */}
      {activeTab === 'data' && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-3 gap-lg animate-fade-in">
            {[
              { label: 'Total Data Points', value: '7,870', icon: Database, color: 'teal' },
              { label: 'Avg Collection Rate', value: '84.5%', icon: CheckCircle, color: 'indigo' },
              { label: 'Active Data Streams', value: '7', icon: TrendingUp, color: 'cool' },
            ].map((metric, i) => (
              <div key={i} className={`card stat-card ${metric.color}`}>
                <div className="stat-header">
                  <div className={`stat-icon ${metric.color}`}>
                    <metric.icon size={22} />
                  </div>
                </div>
                <div className="stat-body">
                  <span className="stat-value">{metric.value}</span>
                  <span className="stat-label">{metric.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Data Collection Progress */}
          <div className="card animate-fade-in" style={{ marginTop: '1.5rem' }}>
            <div className="card-header">
              <div>
                <h3>Structured Data Collection Progress</h3>
                <p className="text-sm text-muted">Patient-reported data collection rates per field via voice AI</p>
              </div>
              <button className="btn btn-secondary btn-sm">
                <Download size={14} /> Export CSV
              </button>
            </div>
            <div className="data-collection-list">
              {dataCollectionStats.map((item, i) => (
                <div key={i} className="data-collection-item">
                  <div className="data-collection-info">
                    <strong>{item.field}</strong>
                    <span className="text-xs text-muted">{item.collected} / {item.total} patients</span>
                  </div>
                  <div className="data-collection-bar">
                    <div className="progress-bar" style={{ flex: 1, height: 10 }}>
                      <div
                        className={`progress-fill ${item.rate >= 90 ? 'teal' : item.rate >= 75 ? 'indigo' : 'warm'}`}
                        style={{ width: `${item.rate}%` }}
                      />
                    </div>
                    <span className="data-collection-rate">{item.rate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Roster */}
          <div className="card animate-fade-in" style={{ marginTop: '1.5rem' }}>
            <div className="card-header">
              <div>
                <h3>Detailed Clinical Roster</h3>
                <p className="text-sm text-muted">Comprehensive patient details and clinical markers</p>
              </div>
              <button className="btn btn-secondary btn-sm">
                <RefreshCw size={14} /> Refresh
              </button>
            </div>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Health Center</th>
                    <th>Heart Rate (bpm)</th>
                    <th>SpO2 (%)</th>
                    <th>BMI</th>
                    <th>Language</th>
                    <th>Overall Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((row) => (
                    <tr key={row.id}>
                      <td>
                        <strong style={{ color: '#fff' }}>{row.name}</strong>
                      </td>
                      <td>{row.health_center}</td>
                      <td>
                        <div className="adherence-cell">
                          <span>{row.heart_rate}</span>
                          <div className="progress-bar" style={{ width: 60 }}>
                            <div
                              className={`progress-fill ${row.heart_rate > 100 ? 'warm' : 'teal'}`}
                              style={{ width: `${Math.min((row.heart_rate / 150) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td>{row.oxygen_sat}%</td>
                      <td>{row.bmi} ({row.bmi_categ})</td>
                      <td><span className="badge badge-primary">{row.language}</span></td>
                      <td>
                        <span className={`badge badge-${row.overall_risk === 'High' ? 'danger' : row.overall_risk === 'Moderate' ? 'warning' : 'success'}`}>
                          {row.overall_risk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
