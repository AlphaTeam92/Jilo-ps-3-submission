// ============================================================
// Comprehensive Mock Dataset for Indic Voice AI Patient Engagement Platform
// Based on PS-3 Use-case-database-1.csv and PS requirements
// ============================================================

// --- PATIENT DATA (sourced from real Jilo Health Camp screening data) ---
export const patients = [
  {
    id: 1, name: 'Priya Sharma', age: 45, health_center: 'Gandhi Maidan Camp',
    systolic_bp: 124, diastolic_bp: 83, heart_rate: 85, respiratory_rate: 20, oxygen_sat: 98,
    temperature: 98.6, blood_gluc: 114, height: 163, weight: 67, bmi: 25.2,
    waist_circ: 82, perfusion_index: 5.1, waist_to_height_ratio: 0.50, bmi_categ: 'Overweight',
    heart_risk: 'Moderate', diabetic_risk: 'Moderate', hypertension_risk: 'Low', overall_risk: 'Moderate',
    chest_discomfort: 'none', breathlessness: 'none', palpitation: 'none', fatigue: 'occasional',
    dizziness: 'never', sleep_duration: '5-6.5', stress_level: 'calm', physical_activity: 'active',
    diet_quality: 'balanced', family_history: 'none', avatar: 'PS', color: '#fcc419',
    phone: '+91 98xxx-xx101', language: 'Hindi', lastCallDate: '2026-03-28',
    engagement_status: 'Active', workflow: 'Post-Discharge Follow-Up',
    updated_at: '2026-03-28 10:15',
  },
  {
    id: 2, name: 'Rajesh Kumar', age: 58, health_center: 'Aashrya Old Age Home',
    systolic_bp: 184, diastolic_bp: 98, heart_rate: 95, respiratory_rate: 22, oxygen_sat: 98,
    temperature: 98.6, blood_gluc: 224, height: 135, weight: 73, bmi: 40.1,
    waist_circ: 102, perfusion_index: 3.8, waist_to_height_ratio: 0.76, bmi_categ: 'Obese',
    heart_risk: 'High', diabetic_risk: 'High', hypertension_risk: 'High', overall_risk: 'High',
    chest_discomfort: 'occasional', breathlessness: 'mild', palpitation: 'occasional', fatigue: 'daily',
    dizziness: 'rare', sleep_duration: '<5', stress_level: 'chronic', physical_activity: 'sedentary',
    diet_quality: 'moderate', family_history: 'multiple', avatar: 'RK', color: '#ff6b6b',
    phone: '+91 98xxx-xx102', language: 'Hindi', lastCallDate: '2026-03-28',
    engagement_status: 'Active', workflow: 'Chronic Diseases Management',
    updated_at: '2026-03-28 09:45',
  },
  {
    id: 3, name: 'Anita Devi', age: 34, health_center: 'Gandhi Maidan Camp',
    systolic_bp: 112, diastolic_bp: 72, heart_rate: 82, respiratory_rate: 18, oxygen_sat: 99,
    temperature: 98.6, blood_gluc: 146, height: 159, weight: 55, bmi: 21.8,
    waist_circ: 70, perfusion_index: 6.8, waist_to_height_ratio: 0.44, bmi_categ: 'Normal',
    heart_risk: 'Low', diabetic_risk: 'Moderate', hypertension_risk: 'Low', overall_risk: 'Low',
    chest_discomfort: 'none', breathlessness: 'none', palpitation: 'none', fatigue: 'never',
    dizziness: 'never', sleep_duration: '>7', stress_level: 'calm', physical_activity: 'active',
    diet_quality: 'balanced', family_history: 'none', avatar: 'AD', color: '#20c997',
    phone: '+91 98xxx-xx103', language: 'Maithili', lastCallDate: '2026-03-27',
    engagement_status: 'Active', workflow: 'Follow-Up',
    updated_at: '2026-03-28 11:20',
  },
  {
    id: 4, name: 'Mohammad Ismail', age: 67, health_center: 'Disha Deaddiction Center',
    systolic_bp: 120, diastolic_bp: 67, heart_rate: 82, respiratory_rate: 20, oxygen_sat: 97,
    temperature: 98.6, blood_gluc: 154, height: 163, weight: 72, bmi: 27.1,
    waist_circ: 95, perfusion_index: 3.5, waist_to_height_ratio: 0.58, bmi_categ: 'Overweight',
    heart_risk: 'Moderate', diabetic_risk: 'High', hypertension_risk: 'Low', overall_risk: 'Moderate',
    chest_discomfort: 'none', breathlessness: 'mild', palpitation: 'occasional', fatigue: 'daily',
    dizziness: 'occasional', sleep_duration: '<5', stress_level: 'chronic', physical_activity: 'sedentary',
    diet_quality: 'poor', family_history: 'one', avatar: 'MI', color: '#fcc419',
    phone: '+91 98xxx-xx104', language: 'Urdu', lastCallDate: '2026-03-27',
    engagement_status: 'Active', workflow: 'Recovery Protocol',
    updated_at: '2026-03-27 16:30',
  },
  {
    id: 5, name: 'Lakshmi Narayan', age: 52, health_center: 'Aashrya Old Age Home',
    systolic_bp: 143, diastolic_bp: 95, heart_rate: 107, respiratory_rate: 22, oxygen_sat: 98,
    temperature: 98.6, blood_gluc: 244, height: 155, weight: 78, bmi: 32.5,
    waist_circ: 96, perfusion_index: 4.0, waist_to_height_ratio: 0.62, bmi_categ: 'Obese',
    heart_risk: 'High', diabetic_risk: 'High', hypertension_risk: 'High', overall_risk: 'High',
    chest_discomfort: 'occasional', breathlessness: 'mild', palpitation: 'rare', fatigue: 'occasional',
    dizziness: 'rare', sleep_duration: '5-6.5', stress_level: 'moderate', physical_activity: 'light',
    diet_quality: 'balanced', family_history: 'one', avatar: 'LN', color: '#ff6b6b',
    phone: '+91 98xxx-xx105', language: 'Hindi', lastCallDate: '2026-03-28',
    engagement_status: 'Active', workflow: 'Chronic Diseases Management',
    updated_at: '2026-03-27 14:15',
  },
  {
    id: 6, name: 'Sunita Kumari', age: 28, health_center: 'Gandhi Maidan Camp',
    systolic_bp: 108, diastolic_bp: 77, heart_rate: 90, respiratory_rate: 21, oxygen_sat: 99,
    temperature: 98.6, blood_gluc: 91, height: 173, weight: 60, bmi: 20.0,
    waist_circ: 68, perfusion_index: 5.9, waist_to_height_ratio: 0.39, bmi_categ: 'Normal',
    heart_risk: 'Low', diabetic_risk: 'Low', hypertension_risk: 'Low', overall_risk: 'Low',
    chest_discomfort: 'none', breathlessness: 'none', palpitation: 'none', fatigue: 'never',
    dizziness: 'never', sleep_duration: '>7', stress_level: 'calm', physical_activity: 'active',
    diet_quality: 'balanced', family_history: 'none', avatar: 'SK', color: '#20c997',
    phone: '+91 98xxx-xx106', language: 'Hindi', lastCallDate: '2026-03-26',
    engagement_status: 'Active', workflow: 'Newborn Vaccination Agent',
    updated_at: '2026-03-28 08:30',
  },
  {
    id: 7, name: 'Deepak Verma', age: 49, health_center: 'Disha Deaddiction Center',
    systolic_bp: 131, diastolic_bp: 86, heart_rate: 79, respiratory_rate: 21, oxygen_sat: 97,
    temperature: 98.6, blood_gluc: 133, height: 172, weight: 85, bmi: 28.7,
    waist_circ: 94, perfusion_index: 4.5, waist_to_height_ratio: 0.55, bmi_categ: 'Overweight',
    heart_risk: 'Moderate', diabetic_risk: 'Moderate', hypertension_risk: 'Moderate', overall_risk: 'Moderate',
    chest_discomfort: 'none', breathlessness: 'none', palpitation: 'rare', fatigue: 'occasional',
    dizziness: 'never', sleep_duration: '5-6.5', stress_level: 'moderate', physical_activity: 'light',
    diet_quality: 'moderate', family_history: 'one', avatar: 'DV', color: '#fcc419',
    phone: '+91 98xxx-xx107', language: 'Hindi', lastCallDate: '2026-03-28',
    engagement_status: 'Active', workflow: 'Recovery Protocol',
    updated_at: '2026-03-28 12:45',
  },
  {
    id: 8, name: 'Meera Jha', age: 38, health_center: 'Gandhi Maidan Camp',
    systolic_bp: 96, diastolic_bp: 90, heart_rate: 85, respiratory_rate: 19, oxygen_sat: 99,
    temperature: 98.6, blood_gluc: 100, height: 161, weight: 58, bmi: 22.4,
    waist_circ: 74, perfusion_index: 6.2, waist_to_height_ratio: 0.46, bmi_categ: 'Normal',
    heart_risk: 'Low', diabetic_risk: 'Low', hypertension_risk: 'Low', overall_risk: 'Low',
    chest_discomfort: 'none', breathlessness: 'none', palpitation: 'none', fatigue: 'never',
    dizziness: 'never', sleep_duration: '>7', stress_level: 'calm', physical_activity: 'active',
    diet_quality: 'balanced', family_history: 'none', avatar: 'MJ', color: '#20c997',
    phone: '+91 98xxx-xx108', language: 'Maithili', lastCallDate: '2026-03-27',
    engagement_status: 'Active', workflow: 'Screening to OPD',
    updated_at: '2026-03-28 09:15',
  },
];

// --- DASHBOARD CLINICAL STATS ---
export const dashboardClinicalStats = {
  totalPatients: '1,248',
  avgOverallRisk: 'Moderate',
  avgBMI: '27.2',
  highRiskCount: '186',
  avgHeartRate: '87 bpm',
  avgBloodGluc: '138 mg/dL',
  avgSpO2: '97.8%',
  avgBP: '128/82',
};

// --- DASHBOARD ENGAGEMENT STATS ---
export const dashboardEngagementStats = {
  totalVoiceCalls: '3,847',
  callsToday: '142',
  avgCallDuration: '4m 32s',
  languagesUsed: '12',
  activeWorkflows: '6',
  workflowCompletion: '78%',
  activeCampaigns: '4',
  campaignReachRate: '82%',
  patientsEngaged: '1,024',
  followUpsPending: '89',
  dataCollectionRate: '91%',
  patientSatisfaction: '4.6/5',
};

// --- RISK DISTRIBUTION ---
export const riskDistribution = [
  { name: 'Low Risk', value: 412, color: '#20c997' },
  { name: 'Moderate Risk', value: 580, color: '#fcc419' },
  { name: 'High Risk', value: 256, color: '#ff6b6b' },
];

// --- BMI DISTRIBUTION ---
export const bmiDistribution = [
  { category: 'Underweight', value: 78 },
  { category: 'Normal', value: 390 },
  { category: 'Overweight', value: 480 },
  { category: 'Obese', value: 300 },
];

// --- HEALTH CENTER STATS (from PS dataset: Gandhi Maidan, Aashrya Old Age Home, Disha Deaddiction Center) ---
export const healthCenterStats = [
  { name: 'Gandhi Maidan', patients: 520, highRisk: 68, avgBMI: 24.8 },
  { name: 'Aashrya Old Age Home', patients: 380, highRisk: 124, avgBMI: 31.2 },
  { name: 'Disha Deaddiction', patients: 348, highRisk: 64, avgBMI: 26.1 },
];

// --- VOICE AI CALL LOGS ---
export const callLogs = [
  {
    id: 1, patient: 'Priya Sharma', type: 'Post-Discharge Follow-Up',
    language: 'Hindi', duration: '5m 23s', timestamp: '2026-03-28 10:15 AM',
    status: 'Completed', sentiment: 'Positive',
    summary: 'Patient confirmed taking prescribed medications. Reports mild fatigue but no fever. Next follow-up scheduled in 3 days.',
  },
  {
    id: 2, patient: 'Rajesh Kumar', type: 'Chronic Disease Check-in',
    language: 'Hindi', duration: '7m 41s', timestamp: '2026-03-28 09:45 AM',
    status: 'Completed', sentiment: 'Concerned',
    summary: 'Patient reports elevated blood sugar readings (224 mg/dL fasting). BP also high at 184/98. Escalated to care coordinator for urgent review.',
  },
  {
    id: 3, patient: 'Sunita Kumari', type: 'Newborn Vaccination Reminder',
    language: 'Hindi', duration: '3m 52s', timestamp: '2026-03-28 08:30 AM',
    status: 'Completed', sentiment: 'Positive',
    summary: 'Mother reminded about upcoming OPV and Pentavalent-2 vaccine for 10-week-old. Confirmed appointment for March 30.',
  },
  {
    id: 4, patient: 'Mohammad Ismail', type: 'Recovery Protocol',
    language: 'Urdu', duration: '6m 15s', timestamp: '2026-03-27 04:30 PM',
    status: 'Completed', sentiment: 'Neutral',
    summary: 'Post-discharge day 5 check. Patient reports mild breathlessness during walks. Medication adherence confirmed. Advised light exercise.',
  },
  {
    id: 5, patient: 'Lakshmi Narayan', type: 'Chronic Disease Check-in',
    language: 'Hindi', duration: '4m 08s', timestamp: '2026-03-27 02:15 PM',
    status: 'Completed', sentiment: 'Concerned',
    summary: 'Hypertension patient reports dizziness episodes. BP self-measured at 143/95. Blood glucose 244 mg/dL. Advised immediate clinic visit.',
  },
  {
    id: 6, patient: 'Anita Devi', type: 'Screening Follow-Up',
    language: 'Maithili', duration: '4m 55s', timestamp: '2026-03-27 11:20 AM',
    status: 'Completed', sentiment: 'Positive',
    summary: 'Post-screening follow-up from Gandhi Maidan camp. Vitals within normal range. Recommended OPD visit for blood glucose monitoring (146 mg/dL).',
  },
  {
    id: 7, patient: 'Deepak Verma', type: 'Recovery Protocol',
    language: 'Hindi', duration: '5m 30s', timestamp: '2026-03-28 12:45 PM',
    status: 'Completed', sentiment: 'Positive',
    summary: 'Post-discharge day 12 recovery check. Wound healing well. No signs of infection. Diet and medication compliance excellent.',
  },
  {
    id: 8, patient: 'Meera Jha', type: 'Screening to OPD Referral',
    language: 'Maithili', duration: '3m 20s', timestamp: '2026-03-28 09:15 AM',
    status: 'Missed',
    sentiment: 'Neutral',
    summary: 'Follow-up call for OPD referral post screening. Patient did not answer. Auto-retry scheduled for tomorrow.',
  },
];

// --- SUPPORTED LANGUAGES (22 Scheduled Indian Languages) ---
export const supportedLanguages = [
  'Hindi', 'Tamil', 'Telugu', 'Bengali', 'Marathi', 'Gujarati',
  'Kannada', 'Malayalam', 'Odia', 'Punjabi', 'Assamese', 'Urdu',
  'Maithili', 'Sanskrit', 'Santali', 'Konkani', 'Nepali', 'Sindhi',
  'Dogri', 'Manipuri', 'Bodo', 'Kashmiri',
];

// --- LANGUAGE STATS (for analytics) ---
export const languageStats = [
  { language: 'Hindi', calls: 2140, accuracy: 96.2, patients: 680 },
  { language: 'Maithili', calls: 480, accuracy: 93.5, patients: 220 },
  { language: 'Urdu', calls: 310, accuracy: 94.8, patients: 145 },
  { language: 'Bengali', calls: 285, accuracy: 95.1, patients: 130 },
  { language: 'Tamil', calls: 198, accuracy: 94.3, patients: 92 },
  { language: 'Telugu', calls: 142, accuracy: 93.9, patients: 68 },
  { language: 'Marathi', calls: 120, accuracy: 94.0, patients: 58 },
  { language: 'Gujarati', calls: 88, accuracy: 93.2, patients: 42 },
  { language: 'Odia', calls: 45, accuracy: 92.8, patients: 21 },
  { language: 'Punjabi', calls: 39, accuracy: 93.6, patients: 18 },
];

// --- WEEKLY CALL DATA (for analytics charts) ---
export const weeklyCallData = [
  { day: 'Mon', calls: 542, answered: 478, followUps: 312 },
  { day: 'Tue', calls: 618, answered: 540, followUps: 345 },
  { day: 'Wed', calls: 590, answered: 510, followUps: 328 },
  { day: 'Thu', calls: 634, answered: 558, followUps: 367 },
  { day: 'Fri', calls: 580, answered: 498, followUps: 301 },
  { day: 'Sat', calls: 510, answered: 450, followUps: 280 },
  { day: 'Sun', calls: 373, answered: 340, followUps: 214 },
];

// --- MONTHLY TREND DATA ---
export const monthlyTrendData = [
  { month: 'Oct', patients: 480, calls: 1200, engagement: 72 },
  { month: 'Nov', patients: 620, calls: 1580, engagement: 75 },
  { month: 'Dec', patients: 780, calls: 2100, engagement: 78 },
  { month: 'Jan', patients: 890, calls: 2680, engagement: 80 },
  { month: 'Feb', patients: 1050, calls: 3200, engagement: 82 },
  { month: 'Mar', patients: 1248, calls: 3847, engagement: 85 },
];

// --- WORKFLOW TEMPLATES (aligned to PS use cases) ---
export const workflowTemplates = [
  {
    id: 1, name: 'Screening to OPD Referral', category: 'Diagnostics',
    description: 'Automated follow-up after health camp screening. Voice AI calls patients with abnormal vitals, explains findings in their language, and helps schedule OPD appointments.',
    patients: 520, steps: 5, successRate: 84, active: true,
  },
  {
    id: 2, name: 'OPD to IPD Admission Tracker', category: 'Diagnostics',
    description: 'Tracks patients referred from OPD who require in-patient admission. Sends reminders, collects pre-admission data, and coordinates with hospital staff.',
    patients: 145, steps: 6, successRate: 72, active: true,
  },
  {
    id: 3, name: 'Post-Discharge Recovery Protocol', category: 'Post-Discharge',
    description: 'Structured 14-day recovery monitoring post hospital discharge. Voice calls check medication adherence, wound healing, symptoms, and escalate to doctors if needed.',
    patients: 312, steps: 8, successRate: 88, active: true,
  },
  {
    id: 4, name: 'Chronic Disease Management', category: 'Chronic Care',
    description: 'Ongoing management for diabetes, hypertension, and cardiac patients. Weekly voice check-ins collect BP, blood sugar, medication adherence, and lifestyle data.',
    patients: 680, steps: 6, successRate: 81, active: true,
  },
  {
    id: 5, name: 'Follow-Up Care Coordinator', category: 'Reminders',
    description: 'General follow-up workflow for post-consultation patients. Reminds about medications, lab tests, and next appointments in the patient\'s preferred language.',
    patients: 890, steps: 4, successRate: 86, active: true,
  },
  {
    id: 6, name: 'Newborn Vaccination Agent', category: 'Maternal Care',
    description: 'Automated voice reminders for infant vaccination schedule (0-12 months) per India\'s Universal Immunization Programme. Tracks BCG, OPV, Pentavalent, MR, and JE vaccines.',
    patients: 234, steps: 12, successRate: 92, active: true,
  },
  {
    id: 7, name: 'Diabetes Monthly Check-in', category: 'Chronic Care',
    description: 'Monthly voice-based diabetes monitoring. Collects fasting blood glucose, HbA1c reminders, diet feedback, and medication side effects in regional languages.',
    patients: 420, steps: 5, successRate: 79, active: true,
  },
  {
    id: 8, name: 'Hypertension Weekly Monitor', category: 'Chronic Care',
    description: 'Weekly automated calls for hypertension patients. Collects self-measured BP readings, medication compliance, and stress levels. Auto-escalates readings above 180/110.',
    patients: 350, steps: 4, successRate: 83, active: false,
  },
];

// --- CAMPAIGNS ---
export const campaigns = [
  {
    id: 1, name: 'Gandhi Maidan Camp Follow-Up', status: 'Active',
    startDate: '2026-03-15', endDate: '2026-04-15',
    totalPatients: 520, reached: 412, progress: 79,
    languages: ['Hindi', 'Maithili', 'Urdu'],
    workflow: 'Screening to OPD Referral',
  },
  {
    id: 2, name: 'Chronic Care Spring Outreach', status: 'Active',
    startDate: '2026-03-01', endDate: '2026-05-31',
    totalPatients: 1100, reached: 856, progress: 78,
    languages: ['Hindi', 'Bengali', 'Maithili'],
    workflow: 'Chronic Disease Management',
  },
  {
    id: 3, name: 'Aashrya Elderly Wellness Check', status: 'Active',
    startDate: '2026-03-10', endDate: '2026-04-10',
    totalPatients: 380, reached: 310, progress: 82,
    languages: ['Hindi', 'Urdu'],
    workflow: 'Chronic Disease Management',
  },
  {
    id: 4, name: 'Newborn Immunization Drive Q2', status: 'Scheduled',
    startDate: '2026-04-01', endDate: '2026-06-30',
    totalPatients: 450, reached: 0, progress: 0,
    languages: ['Hindi', 'Maithili', 'Bengali', 'Urdu'],
    workflow: 'Newborn Vaccination Agent',
  },
  {
    id: 5, name: 'Disha Recovery Support', status: 'Active',
    startDate: '2026-03-20', endDate: '2026-04-20',
    totalPatients: 210, reached: 145, progress: 69,
    languages: ['Hindi', 'Urdu'],
    workflow: 'Post-Discharge Recovery Protocol',
  },
];

// --- VACCINATION SCHEDULE (India UIP, 0-12 months, from PS dataset 2) ---
export const vaccinationSchedule = [
  { age: 'Birth', vaccines: ['BCG', 'OPV-0', 'Hepatitis B - Birth dose'], dueDate: 'At birth' },
  { age: '6 Weeks', vaccines: ['OPV-1', 'Pentavalent-1', 'Rotavirus-1', 'fIPV-1', 'PCV-1'], dueDate: '6 weeks after birth' },
  { age: '10 Weeks', vaccines: ['OPV-2', 'Pentavalent-2', 'Rotavirus-2'], dueDate: '10 weeks after birth' },
  { age: '14 Weeks', vaccines: ['OPV-3', 'Pentavalent-3', 'Rotavirus-3', 'fIPV-2', 'PCV-2'], dueDate: '14 weeks after birth' },
  { age: '6 Months', vaccines: ['Typhoid Conjugate Vaccine (TCV)'], dueDate: '6 months after birth' },
  { age: '9 Months', vaccines: ['MR-1 (Measles-Rubella)', 'JE-1 (Japanese Encephalitis)', 'PCV - Booster'], dueDate: '9 months after birth' },
  { age: '12 Months', vaccines: ['DPT Booster-1', 'OPV Booster', 'Hepatitis A'], dueDate: '12 months after birth' },
];

// --- PS USE CASES (for dedicated use-case display) ---
export const useCases = [
  {
    id: 1, name: 'Screening to OPD',
    description: 'Post health camp screening, automatically follow up with patients showing abnormal vitals. Guide them to book OPD appointments via multilingual voice calls.',
    icon: '🏥', patients: 520, status: 'Active', workflows: 1, completion: 84,
  },
  {
    id: 2, name: 'OPD to IPD',
    description: 'Track patients referred from Out-Patient to In-Patient admission. Send timely reminders, collect pre-admission documents, and coordinate with hospital admin.',
    icon: '🏨', patients: 145, status: 'Active', workflows: 1, completion: 72,
  },
  {
    id: 3, name: 'Recovery Protocol',
    description: 'Structured post-discharge monitoring via automated voice calls. Check medication adherence, wound care, symptoms, and escalate concerns to care teams.',
    icon: '💊', patients: 312, status: 'Active', workflows: 1, completion: 88,
  },
  {
    id: 4, name: 'Chronic Diseases Management',
    description: 'Ongoing voice-based management for diabetes, hypertension, and cardiac conditions. Collect structured health data in regional languages at regular intervals.',
    icon: '❤️‍🩹', patients: 1100, status: 'Active', workflows: 3, completion: 81,
  },
  {
    id: 5, name: 'Follow-up',
    description: 'General post-consultation follow-up. Remind patients about medications, lab tests, and upcoming appointments in their preferred Indic language.',
    icon: '📞', patients: 890, status: 'Active', workflows: 1, completion: 86,
  },
  {
    id: 6, name: 'Newborn Vaccination Agent',
    description: 'Automated voice reminders aligned to India\'s Universal Immunization Programme (0-12 months). Track BCG, OPV, Pentavalent, MR, JE vaccines with timely parent notifications.',
    icon: '👶', patients: 234, status: 'Active', workflows: 1, completion: 92,
  },
];

// --- ALERTS ---
export const alerts = [
  { id: 1, type: 'critical', title: 'High BP Alert — Rajesh Kumar', message: 'BP reading 184/98 mmHg recorded during voice check-in. Blood glucose also 224 mg/dL. Immediate clinic visit recommended.', time: '15 min ago', read: false },
  { id: 2, type: 'critical', title: 'High Risk — Lakshmi Narayan', message: 'Reports dizziness episodes. BP 143/95, Blood glucose 244 mg/dL. Auto-escalated to care coordinator.', time: '1 hour ago', read: false },
  { id: 3, type: 'warning', title: 'Missed Call — Meera Jha', message: 'Screening to OPD follow-up call not answered. Auto-retry scheduled for tomorrow 9 AM.', time: '3 hours ago', read: false },
  { id: 4, type: 'info', title: 'Vaccination Due — Sunita Kumari (Baby)', message: 'OPV-2 and Pentavalent-2 due at 10 weeks. Reminder call scheduled for March 30.', time: '5 hours ago', read: true },
  { id: 5, type: 'warning', title: 'Low Engagement — Disha Center', message: 'Recovery Protocol completion rate dropped to 69%. 8 patients have missed 2+ calls this week.', time: '1 day ago', read: true },
  { id: 6, type: 'info', title: 'Campaign Milestone', message: 'Gandhi Maidan Camp Follow-Up campaign reached 79% target. 412 of 520 patients contacted.', time: '1 day ago', read: true },
];

// --- STRUCTURED DATA COLLECTION STATS ---
export const dataCollectionStats = [
  { field: 'Blood Pressure', collected: 1180, total: 1248, rate: 94.6 },
  { field: 'Heart Rate', collected: 1210, total: 1248, rate: 97.0 },
  { field: 'Blood Glucose', collected: 980, total: 1248, rate: 78.5 },
  { field: 'Oxygen Saturation', collected: 1150, total: 1248, rate: 92.1 },
  { field: 'Medication Adherence', collected: 890, total: 1024, rate: 86.9 },
  { field: 'Symptom Report', collected: 820, total: 1024, rate: 80.1 },
  { field: 'Diet & Lifestyle', collected: 640, total: 1024, rate: 62.5 },
];

// --- BACKWARD-COMPATIBLE EXPORTS ---
export const recentPatients = patients;
export const dashboardStats = [];

// --- AGENT TEMPLATES (for outbound voice calling) ---
export const agentTemplates = [
  {
    id: 'chronic-checkin', name: 'Chronic Disease Check-in', icon: '❤️‍🩹',
    description: 'Weekly check-in for diabetes/hypertension patients. Collects BP, blood sugar, medication adherence, and symptoms.',
    dataFields: ['Blood Pressure', 'Blood Glucose', 'Medication Taken', 'Side Effects', 'Symptoms'],
    avgDuration: '5-7 min', successRate: 81,
  },
  {
    id: 'vaccination-reminder', name: 'Vaccination Reminder', icon: '👶',
    description: 'Remind parents about upcoming infant vaccines per India UIP schedule. Confirm appointment date and address concerns.',
    dataFields: ['Vaccine Due', 'Appointment Confirmed', 'Concerns Reported', 'Next Vaccine'],
    avgDuration: '3-4 min', successRate: 92,
  },
  {
    id: 'post-discharge', name: 'Post-Discharge Follow-Up', icon: '💊',
    description: 'Day 3/7/14 recovery check post hospital discharge. Monitor wound healing, medication, and flag complications.',
    dataFields: ['Medication Adherence', 'Wound Status', 'Pain Level', 'Fever', 'Complications'],
    avgDuration: '5-6 min', successRate: 88,
  },
  {
    id: 'screening-opd', name: 'Screening to OPD Referral', icon: '🏥',
    description: 'Follow-up patients with abnormal screening results. Explain findings and schedule OPD appointment.',
    dataFields: ['Symptoms Since Screening', 'OPD Date Confirmed', 'Understanding of Results'],
    avgDuration: '4-5 min', successRate: 84,
  },
  {
    id: 'followup-general', name: 'General Follow-Up', icon: '📞',
    description: 'Post-consultation follow-up. Check medication compliance, remind lab tests, and schedule next visit.',
    dataFields: ['Medication Taken', 'Lab Tests Done', 'Next Visit Scheduled', 'New Symptoms'],
    avgDuration: '3-5 min', successRate: 86,
  },
  {
    id: 'recovery-protocol', name: 'Recovery Protocol', icon: '🩺',
    description: 'Structured recovery monitoring with daily/weekly milestones. Track vitals, mobility, and diet compliance.',
    dataFields: ['Mobility Level', 'Diet Compliance', 'Vitals', 'Sleep Quality', 'Pain Score'],
    avgDuration: '6-8 min', successRate: 85,
  },
];

// --- SCHEDULED CALLS (patients due for calls today) ---
export const scheduledCalls = [
  { patientId: 2, patient: 'Rajesh Kumar', language: 'Hindi', template: 'chronic-checkin', time: '10:00 AM', priority: 'high', reason: 'Weekly BP & glucose check — last reading was 184/98, 224 mg/dL' },
  { patientId: 6, patient: 'Sunita Kumari', language: 'Hindi', template: 'vaccination-reminder', time: '10:30 AM', priority: 'normal', reason: 'OPV-2 & Pentavalent-2 due in 2 days (10-week schedule)' },
  { patientId: 4, patient: 'Mohammad Ismail', language: 'Urdu', template: 'post-discharge', time: '11:00 AM', priority: 'normal', reason: 'Post-discharge Day 7 recovery check' },
  { patientId: 5, patient: 'Lakshmi Narayan', language: 'Hindi', template: 'chronic-checkin', time: '11:30 AM', priority: 'high', reason: 'Hypertension + Diabetes — reported dizziness last call' },
  { patientId: 8, patient: 'Meera Jha', language: 'Maithili', template: 'screening-opd', time: '12:00 PM', priority: 'normal', reason: 'Missed OPD follow-up call yesterday — retry' },
  { patientId: 7, patient: 'Deepak Verma', language: 'Hindi', template: 'post-discharge', time: '12:30 PM', priority: 'low', reason: 'Post-discharge Day 14 final recovery check' },
  { patientId: 1, patient: 'Priya Sharma', language: 'Hindi', template: 'followup-general', time: '01:00 PM', priority: 'normal', reason: 'Post-consultation medication compliance check' },
  { patientId: 3, patient: 'Anita Devi', language: 'Maithili', template: 'screening-opd', time: '01:30 PM', priority: 'normal', reason: 'Glucose 146 mg/dL at screening — OPD referral follow-up' },
];

// --- AGENT CONVERSATION SCRIPTS (simulated call transcripts) ---
export const agentScripts = {
  'chronic-checkin': {
    greeting: {
      hi: 'Namaste! Main JiloCare se bol raha hoon. Kya main {patient} ji se baat kar sakta hoon?',
      en: 'Hello! I am calling from JiloCare. May I speak with {patient}?',
    },
    steps: [
      {
        ai: { hi: 'Aapka hafta kaisa raha? Kya aapne apni dawai roz li hai?', en: 'How was your week? Have you been taking your medicine regularly?' },
        patient: { hi: 'Haan ji, subah aur shaam dono time le raha hoon.', en: 'Yes, I have been taking it morning and evening both.' },
        extracted: { field: 'Medication Taken', value: 'Yes — morning & evening', status: 'success' },
      },
      {
        ai: { hi: 'Bahut accha. Kya aapne aaj blood pressure check kiya? Reading kitni aayi?', en: 'Very good. Did you check your blood pressure today? What was the reading?' },
        patient: { hi: 'Haan, subah check kiya. 142 upar aur 90 niche tha.', en: 'Yes, I checked this morning. It was 142 upper and 90 lower.' },
        extracted: { field: 'Blood Pressure', value: '142/90 mmHg', status: 'warning' },
      },
      {
        ai: { hi: 'Theek hai. Aur blood sugar kitna tha khaali pet mein?', en: 'Okay. And what was your fasting blood sugar?' },
        patient: { hi: 'Kal subah check kiya tha, 180 aaya tha.', en: 'I checked yesterday morning, it was 180.' },
        extracted: { field: 'Blood Glucose', value: '180 mg/dL (Fasting)', status: 'warning' },
      },
      {
        ai: { hi: 'Kya aapko koi naye symptoms mehsoos ho rahe hain? Chakkar, seene mein dard, ya thakan?', en: 'Are you experiencing any new symptoms? Dizziness, chest pain, or fatigue?' },
        patient: { hi: 'Thoda chakkar aata hai kabhi kabhi, baaki sab theek hai.', en: 'I feel a little dizzy sometimes, otherwise everything is fine.' },
        extracted: { field: 'Symptoms', value: 'Occasional dizziness', status: 'warning' },
      },
      {
        ai: { hi: 'Dawai se koi side effect toh nahi hai?', en: 'Are you experiencing any side effects from the medication?' },
        patient: { hi: 'Nahi, koi side effect nahi hai.', en: 'No, no side effects.' },
        extracted: { field: 'Side Effects', value: 'None reported', status: 'success' },
      },
    ],
    closing: {
      hi: 'Dhanyavaad {patient} ji. Aapka BP aur sugar thoda zyada hai, isliye main aapke doctor ko inform kar doonga. Agla call 3 din mein hoga. Apna khayal rakhiye!',
      en: 'Thank you {patient}. Your BP and sugar are slightly elevated, so I will inform your doctor. Next call will be in 3 days. Take care!',
    },
    postCallSummary: {
      sentiment: 'Cooperative',
      riskLevel: 'Moderate',
      recommendation: 'Escalate to care coordinator — BP 142/90 and fasting glucose 180 mg/dL both above normal thresholds. Reported intermittent dizziness.',
      nextAction: 'Schedule follow-up call in 3 days. Flag for doctor review.',
    },
  },
  'vaccination-reminder': {
    greeting: {
      hi: 'Namaste! Main JiloCare se bol raha hoon. Kya main {patient} ji se baat kar sakta hoon? Aapke bachche ke teekakaran ke baare mein call kar raha hoon.',
      en: 'Hello! I am calling from JiloCare. May I speak with {patient}? I am calling about your child\'s vaccination.',
    },
    steps: [
      {
        ai: { hi: 'Aapke bachche ka agla teeka — OPV-2 aur Pentavalent-2 — do din baad due hai. Kya aap hospital aa sakti hain?', en: 'Your child\'s next vaccine — OPV-2 and Pentavalent-2 — is due in 2 days. Can you come to the hospital?' },
        patient: { hi: 'Haan ji, 30 March ko aa jayenge hum.', en: 'Yes, we will come on March 30.' },
        extracted: { field: 'Appointment Confirmed', value: 'March 30', status: 'success' },
      },
      {
        ai: { hi: 'Bahut accha. Kya bachche ko pichle teeke ke baad koi taklif hui thi? Bukhar ya rona?', en: 'Very good. Did the baby have any problems after the last vaccine? Fever or crying?' },
        patient: { hi: 'Thoda bukhar aaya tha ek din, par ab sab theek hai.', en: 'There was slight fever for one day, but everything is fine now.' },
        extracted: { field: 'Concerns Reported', value: 'Mild fever after last dose (resolved)', status: 'info' },
      },
      {
        ai: { hi: 'Yeh normal hai. Iss baar bhi thoda bukhar aa sakta hai. Paracetamol ki drops rakhiye paas mein.', en: 'This is normal. You may see slight fever this time too. Keep paracetamol drops handy.' },
        patient: { hi: 'Ji theek hai, rakh lenge.', en: 'Okay, we will keep them.' },
        extracted: { field: 'Vaccine Due', value: 'OPV-2, Pentavalent-2', status: 'info' },
      },
    ],
    closing: {
      hi: 'Dhanyavaad {patient} ji. 30 March ko hospital mein milte hain. Bachche ka teeka zaroori hai, time pe zaroor aayein. Agla teeka 14 week pe hoga.',
      en: 'Thank you {patient}. See you at the hospital on March 30. The vaccination is important, please come on time. Next vaccine will be at 14 weeks.',
    },
    postCallSummary: {
      sentiment: 'Positive',
      riskLevel: 'Low',
      recommendation: 'Appointment confirmed for March 30. Mother well-informed. No concerns requiring escalation.',
      nextAction: 'Confirm appointment day-before (March 29). Schedule 14-week reminder after this dose.',
    },
  },
  'post-discharge': {
    greeting: {
      hi: 'Namaste! Main JiloCare se {patient} ji ke liye call kar raha hoon. Aap hospital se discharge hue the, aapki recovery ke baare mein jaanana chahta hoon.',
      en: 'Hello! I am calling from JiloCare for {patient}. You were discharged from the hospital, I wanted to check on your recovery.',
    },
    steps: [
      {
        ai: { hi: 'Aap kaisa mehsoos kar rahe hain? Kya dawai time pe le rahe hain?', en: 'How are you feeling? Are you taking your medicine on time?' },
        patient: { hi: 'Ji haan, sab dawai le raha hoon. Thoda kamzori hai abhi.', en: 'Yes, I am taking all medicine. Still feeling a bit weak.' },
        extracted: { field: 'Medication Adherence', value: 'Compliant', status: 'success' },
      },
      {
        ai: { hi: 'Kamzori normal hai recovery mein. Kya ghav ki jagah pe koi sujan ya lali hai?', en: 'Weakness is normal during recovery. Is there any swelling or redness at the wound site?' },
        patient: { hi: 'Nahi ji, ghav theek ho raha hai. Sujan nahi hai.', en: 'No, the wound is healing well. No swelling.' },
        extracted: { field: 'Wound Status', value: 'Healing normally, no swelling', status: 'success' },
      },
      {
        ai: { hi: 'Accha. Kya bukhar aaya hai pichle 2 din mein?', en: 'Good. Have you had fever in the last 2 days?' },
        patient: { hi: 'Nahi, bukhar nahi aaya.', en: 'No, no fever.' },
        extracted: { field: 'Fever', value: 'No fever', status: 'success' },
      },
      {
        ai: { hi: 'Dard kitna hai 1 se 10 ke scale pe?', en: 'How much pain are you feeling on a scale of 1 to 10?' },
        patient: { hi: '3 ke aas paas, bahut zyada nahi hai.', en: 'Around 3, not too much.' },
        extracted: { field: 'Pain Level', value: '3/10 — Mild', status: 'success' },
      },
    ],
    closing: {
      hi: 'Bahut accha {patient} ji, aapki recovery acchi chal rahi hai. Agle hafte ek aur call karunga. Agar koi problem ho toh turant hospital jaayein. Dhanyavaad!',
      en: 'Very good {patient}, your recovery is going well. I will call again next week. If any problems arise, please visit the hospital immediately. Thank you!',
    },
    postCallSummary: {
      sentiment: 'Positive',
      riskLevel: 'Low',
      recommendation: 'Recovery progressing normally. Wound healing, no fever, mild pain (3/10). Continue current medication regimen.',
      nextAction: 'Schedule Day 14 final recovery check.',
    },
  },
  'screening-opd': {
    greeting: {
      hi: 'Namaste! Main JiloCare se bol raha hoon. {patient} ji, aapka health camp mein screening hua tha, uske baare mein baat karni hai.',
      en: 'Hello! I am calling from JiloCare. {patient}, your health screening was done at the camp, I want to discuss the results.',
    },
    steps: [
      {
        ai: { hi: 'Aapke screening mein blood glucose thoda zyada aaya tha — 146 mg/dL. Kya aapne OPD mein dikhaya?', en: 'Your screening showed slightly elevated blood glucose — 146 mg/dL. Have you visited the OPD?' },
        patient: { hi: 'Nahi ji, abhi tak nahi gaye. Time nahi mila.', en: 'No, haven\'t gone yet. Couldn\'t find the time.' },
        extracted: { field: 'OPD Date Confirmed', value: 'Not yet visited', status: 'warning' },
      },
      {
        ai: { hi: 'Yeh important hai. Zyada sugar agar time pe treat na ho toh diabetes ho sakta hai. Kya hum kal ka appointment book karein?', en: 'This is important. If high sugar is not treated in time, it can lead to diabetes. Shall we book an appointment for tomorrow?' },
        patient: { hi: 'Haan ji, kal chalega. Subah 10 baje theek rahega.', en: 'Yes, tomorrow works. 10 AM will be fine.' },
        extracted: { field: 'OPD Date Confirmed', value: 'Tomorrow 10:00 AM', status: 'success' },
      },
      {
        ai: { hi: 'Screening ke baad se koi nayi taklif hui hai? Zyada pyaas, zyada peshab, ya thakan?', en: 'Have you experienced any new problems since screening? Excessive thirst, frequent urination, or fatigue?' },
        patient: { hi: 'Thoda zyada pyaas lagti hai aajkal.', en: 'I have been feeling a bit more thirsty lately.' },
        extracted: { field: 'Symptoms Since Screening', value: 'Increased thirst (polydipsia)', status: 'warning' },
      },
    ],
    closing: {
      hi: 'Dhanyavaad {patient} ji. Kal subah 10 baje ka appointment fix hai. Gandhi Maidan OPD mein aayein. Khali pet aayein taaki blood test ho sake. Apna khayal rakhiye!',
      en: 'Thank you {patient}. Your appointment is fixed for tomorrow 10 AM. Please come to Gandhi Maidan OPD. Come on empty stomach for blood test. Take care!',
    },
    postCallSummary: {
      sentiment: 'Cooperative',
      riskLevel: 'Moderate',
      recommendation: 'Patient reports polydipsia — consistent with elevated glucose. OPD appointment booked for fasting glucose + HbA1c test. Needs diabetes screening.',
      nextAction: 'Confirm OPD visit tomorrow. If no-show, retry call same day.',
    },
  },
};
