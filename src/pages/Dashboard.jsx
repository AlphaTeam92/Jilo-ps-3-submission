import { useState } from 'react';
import {
  Users,
  HeartPulse,
  Activity,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  MoreHorizontal,
  Clock,
  ShieldAlert,
  Phone,
  Globe,
  GitBranch,
  Target,
  CheckCircle,
  TrendingUp,
  BarChart3,
  Calendar,
  Zap,
  Baby,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import {
  patients,
  dashboardClinicalStats,
  dashboardEngagementStats,
  riskDistribution,
  bmiDistribution,
  useCases,
  weeklyCallData,
} from '../data/mockData';
import HealthDataDashboard from '../components/HealthDataDashboard';
import './Dashboard.css';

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

export default function Dashboard() {
  const [activeView, setActiveView] = useState('engagement');

  const engagementCards = [
    { id: 1, label: 'Voice Calls Today', value: dashboardEngagementStats.callsToday, change: '+18%', type: 'positive', icon: Phone, color: 'teal' },
    { id: 2, label: 'Active Workflows', value: dashboardEngagementStats.activeWorkflows, change: '6 live', type: 'positive', icon: GitBranch, color: 'indigo' },
    { id: 3, label: 'Patients Engaged', value: dashboardEngagementStats.patientsEngaged, change: '+82%', type: 'positive', icon: Users, color: 'cool' },
    { id: 4, label: 'Campaign Reach', value: dashboardEngagementStats.campaignReachRate, change: '+5%', type: 'positive', icon: Target, color: 'warm' },
  ];

  const clinicalCards = [
    { id: 1, label: 'Total Patients', value: dashboardClinicalStats.totalPatients, change: '+12%', type: 'positive', icon: Users, color: 'teal' },
    { id: 2, label: 'High Risk Patients', value: dashboardClinicalStats.highRiskCount, change: '+8', type: 'negative', icon: AlertTriangle, color: 'warm' },
    { id: 3, label: 'Average BMI', value: dashboardClinicalStats.avgBMI, change: '+0.4', type: 'negative', icon: Activity, color: 'indigo' },
    { id: 4, label: 'Avg Heart Rate', value: dashboardClinicalStats.avgHeartRate, change: 'Stable', type: 'positive', icon: HeartPulse, color: 'cool' },
  ];

  const statCards = activeView === 'engagement' ? engagementCards : clinicalCards;

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'High': return 'danger';
      case 'Moderate': return 'warning';
      case 'Low': return 'success';
      default: return 'info';
    }
  };

  return (
    <div className="page-container">
      {/* Welcome Banner */}
      <div className="welcome-banner animate-fade-in">
        <div className="welcome-content">
          <div className="welcome-text">
            <h1>Patient Engagement Dashboard</h1>
            <p>Indic Voice AI-Driven Patient Engagement Platform — Real-time overview</p>
          </div>
          <div className="welcome-stats">
            <div className="live-indicator">
              <Phone size={14} />
              <span>{dashboardEngagementStats.totalVoiceCalls} Total Calls</span>
            </div>
            <div className="live-indicator" style={{ borderColor: 'rgba(92, 124, 250, 0.4)' }}>
              <Globe size={14} color="var(--info)" />
              <span>{dashboardEngagementStats.languagesUsed} Languages Active</span>
            </div>
            <div className="live-indicator" style={{ borderColor: 'rgba(252, 196, 25, 0.4)' }}>
              <Activity size={14} color="var(--warning)" />
              <span>Avg BP: {dashboardClinicalStats.avgBP}</span>
            </div>
          </div>
        </div>
        <div className="welcome-decoration">
          <div className="deco-circle deco-1" />
          <div className="deco-circle deco-2" />
        </div>
      </div>

      {/* View Toggle */}
      <div className="tabs animate-fade-in delay-1" style={{ width: 'fit-content', marginTop: '1.5rem', marginBottom: '0' }}>
        <button
          className={`tab ${activeView === 'engagement' ? 'active' : ''}`}
          onClick={() => setActiveView('engagement')}
        >
          <Phone size={14} /> Engagement Metrics
        </button>
        <button
          className={`tab ${activeView === 'clinical' ? 'active' : ''}`}
          onClick={() => setActiveView('clinical')}
        >
          <HeartPulse size={14} /> Clinical Overview
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-4 gap-lg" style={{ marginTop: '1rem' }}>
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={stat.id} className={`card stat-card ${stat.color} animate-fade-in delay-${index + 1}`}>
              <div className="stat-header">
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={22} />
                </div>
                <button className="btn-ghost">
                  <MoreHorizontal size={18} />
                </button>
              </div>
              <div className="stat-body">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
              <div className={`stat-change ${stat.type}`}>
                {stat.type === 'positive' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span>{stat.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Use Cases Overview */}
      <div className="card animate-fade-in delay-2" style={{ marginTop: '1.5rem' }}>
        <div className="card-header">
          <div>
            <h3>PS3 Use Cases — Live Status</h3>
            <p className="text-sm text-muted">All 6 priority use cases from the problem statement</p>
          </div>
        </div>
        <div className="use-cases-grid">
          {useCases.map((uc) => (
            <div key={uc.id} className="use-case-card">
              <div className="use-case-icon">{uc.icon}</div>
              <div className="use-case-info">
                <strong>{uc.name}</strong>
                <span className="text-xs text-muted">{uc.patients} patients</span>
              </div>
              <div className="use-case-progress">
                <div className="progress-bar" style={{ width: 60 }}>
                  <div className="progress-fill teal" style={{ width: `${uc.completion}%` }} />
                </div>
                <span className="text-xs">{uc.completion}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Row */}
      <div className="dashboard-grid" style={{ marginTop: '1.5rem' }}>
        {/* Weekly Voice Calls Chart */}
        <div className="card chart-card animate-fade-in delay-1">
          <div className="card-header">
            <div>
              <h3>Weekly Voice Call Activity</h3>
              <p className="text-sm text-muted">Calls made, answered, and follow-ups triggered</p>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={weeklyCallData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="#868e96" fontSize={12} />
                <YAxis stroke="#868e96" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="calls" fill="#5c7cfa" radius={[4, 4, 0, 0]} name="Total Calls" />
                <Bar dataKey="answered" fill="#20c997" radius={[4, 4, 0, 0]} name="Answered" />
                <Bar dataKey="followUps" fill="#fcc419" radius={[4, 4, 0, 0]} name="Follow-ups" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Distribution Pie Chart */}
        <div className="card chart-card animate-fade-in delay-2">
          <div className="card-header">
            <div>
              <h3>Overall Risk Distribution</h3>
              <p className="text-sm text-muted">Population health stratification</p>
            </div>
          </div>
          <div className="chart-container pie-container">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={riskDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {riskDistribution.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pie-legend">
              {riskDistribution.map((risk) => (
                <div key={risk.name} className="legend-item">
                  <span className="legend-dot" style={{ background: risk.color }} />
                  <span className="legend-label">{risk.name}</span>
                  <span className="legend-value">{risk.value} pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Engagement Summary Row */}
      <div className="grid grid-4 gap-lg" style={{ marginTop: '1.5rem' }}>
        {[
          { label: 'Avg Call Duration', value: dashboardEngagementStats.avgCallDuration, icon: Clock, color: 'teal' },
          { label: 'Data Collection Rate', value: dashboardEngagementStats.dataCollectionRate, icon: BarChart3, color: 'indigo' },
          { label: 'Follow-ups Pending', value: dashboardEngagementStats.followUpsPending, icon: Calendar, color: 'warm' },
          { label: 'Patient Satisfaction', value: dashboardEngagementStats.patientSatisfaction, icon: CheckCircle, color: 'cool' },
        ].map((item, i) => (
          <div key={i} className={`card stat-card ${item.color} animate-fade-in delay-${i + 1}`}>
            <div className="stat-header">
              <div className={`stat-icon ${item.color}`}>
                <item.icon size={22} />
              </div>
            </div>
            <div className="stat-body">
              <span className="stat-value">{item.value}</span>
              <span className="stat-label">{item.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Patients Table */}
      <div className="card animate-fade-in delay-3" style={{ marginTop: '1.5rem' }}>
        <div className="card-header">
          <div>
            <h3>Recent Patient Engagements</h3>
            <p className="text-sm text-muted">Latest voice call interactions and clinical data</p>
          </div>
          <button className="btn btn-secondary btn-sm">View Full Roster</button>
        </div>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Vitals (BP/HR)</th>
                <th>Gluc / SpO2</th>
                <th>Language</th>
                <th>Active Workflow</th>
                <th>Overall Risk</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.slice(0, 6).map((patient) => (
                <tr key={patient.id}>
                  <td>
                    <div className="patient-cell">
                      <div className="avatar" style={{ background: patient.color, color: '#fff' }}>
                        {patient.avatar}
                      </div>
                      <div>
                        <strong>{patient.name}</strong>
                        <span className="text-xs text-muted">{patient.age} yrs • {patient.health_center}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <strong>{patient.systolic_bp}/{patient.diastolic_bp}</strong>
                      <span className="text-xs text-muted">{patient.heart_rate} bpm</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <strong>{patient.blood_gluc} mg/dL</strong>
                      <span className="text-xs text-muted">{patient.oxygen_sat}% SpO2</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-primary">{patient.language}</span>
                  </td>
                  <td>
                    <span className="text-sm">{patient.workflow}</span>
                  </td>
                  <td>
                    <span className={`badge badge-${getRiskColor(patient.overall_risk)}`}>
                      {patient.overall_risk}
                    </span>
                  </td>
                  <td>
                    <button className="btn-ghost" title="View Record">
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Supabase Health Data Table */}
      <HealthDataDashboard />
    </div>
  );
}
