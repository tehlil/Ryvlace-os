import {
  DashboardData,
  HealthScore,
  DeploymentRisk,
  AIInsight,
  AnalyticsData,
  ProjectData,
  DeploymentData,
  AlertData,
  TimeSeriesData,
  DeploymentStatus,
  AlertSeverity,
  IncidentPrediction,
  TeamMemberData,
  DevOpsData,
  PerformancePoint,
  IncidentPoint,
  RevenuePoint,
  ComparativePoint
} from './types';

import { calculateEngineeringHealth } from './health-calculator';

// Deterministic string to number hash
const hashCode = (str: string): number => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
};

// Simple pseudo-random generator with seed
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const generateTimeSeries = (days: number, base: number, variance: number, seed: number): TimeSeriesData[] => {
  const data: TimeSeriesData[] = [];
  const now = new Date();
  for (let i = days; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    data.push({
      timestamp: date.toISOString().split('T')[0],
      value: base + seededRandom(seed + i) * variance
    });
  }
  return data;
};

export const generateMockIntelligence = (userId: string): DashboardData => {
  const now = new Date();
  // Deterministic seed based on userId and date (changes daily)
  const userHash = hashCode(userId);
  const dateHash = now.getUTCFullYear() * 1000 + now.getUTCMonth() * 100 + now.getUTCDate();
  const seed = userHash + dateHash;
  
  // Base metrics for health calculation
  const uptime = 99.5 + seededRandom(seed) * 0.49;
  const errorRate = 0.1 + seededRandom(seed + 1) * 2;
  const latency = 150 + seededRandom(seed + 2) * 300;
  const incidentCount = Math.floor(seededRandom(seed + 3) * 3);
  
  const healthScore = calculateEngineeringHealth({
    uptime,
    errorRate,
    latency,
    deploymentSuccess: 98,
    incidentCount
  });

  // Deployment Risks
  const deploymentRisks: DeploymentRisk[] = [
    {
      projectId: 'proj_1',
      projectName: 'Nexus Core API',
      riskLevel: 'LOW',
      probability: 12 + Math.floor(seededRandom(seed + 4) * 10),
      reasons: ['Normal traffic patterns', 'All tests passing'],
    },
    {
      projectId: 'proj_2',
      projectName: 'Auth Sentinel',
      riskLevel: seededRandom(seed + 5) > 0.7 ? 'MEDIUM' : 'LOW',
      probability: 25 + Math.floor(seededRandom(seed + 5) * 30),
      reasons: ['High memory usage detected', 'Recent configuration changes'],
    }
  ];

  if (seededRandom(seed + 6) > 0.6) {
    deploymentRisks.push({
      projectId: 'proj_3',
      projectName: 'Data Streamer',
      riskLevel: seededRandom(seed + 6) > 0.8 ? 'HIGH' : 'MEDIUM',
      probability: 50 + Math.floor(seededRandom(seed + 6) * 40),
      reasons: ['Database connection timeouts', 'Upstream dependency latency'],
    });
  }

  // AI Insights
  const insights: AIInsight[] = [
    {
      id: 'ins_1',
      title: 'Infrastructure Optimization',
      content: `Auth Sentinel instance memory saturation at ${Math.round(80 + seededRandom(seed + 7) * 15)}%. Recommend horizontal scaling.`,
      type: 'RECOMMENDATION',
      impact: 'POSITIVE',
      createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 2),
    },
    {
      id: 'ins_2',
      title: 'Engineering Velocity',
      content: 'Deployment frequency increased by 22% in the last sprint with no degradation in quality.',
      type: 'TREND',
      impact: 'POSITIVE',
      createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 5),
    },
    {
      id: 'ins_3',
      title: 'Performance Warning',
      content: `P99 latency for 'GET /v1/telemetry' has regressed to ${Math.round(latency + 100)}ms.`,
      type: 'WARNING',
      impact: 'NEGATIVE',
      createdAt: new Date(now.getTime() - 1000 * 60 * 60 * 12),
    }
  ];

  const predictions: IncidentPrediction[] = [
    {
      id: 'pred_1',
      targetService: 'Nexus Core API',
      probability: Math.round(60 + seededRandom(seed + 8) * 30),
      predictedType: 'Resource Exhaustion',
      timeframe: 'Next 24h',
      mitigationStrategy: 'Auto-scale cluster or optimize middleware'
    },
    {
      id: 'pred_2',
      targetService: 'Data Streamer',
      probability: Math.round(30 + seededRandom(seed + 9) * 20),
      predictedType: 'Dependency Failure',
      timeframe: 'Next 6h',
      mitigationStrategy: 'Enable circuit breaker and check upstream health'
    }
  ];

  return {
    healthScore,
    deploymentRisks,
    insights,
    predictions,
    kpis: {
      revenueImpact: `${(1.2 + seededRandom(seed + 10) * 0.5).toFixed(1)}M`,
      deploymentSuccessRate: `${(98 + seededRandom(seed + 11) * 1.9).toFixed(1)}%`,
      commitVelocity: `${Math.round(100 + seededRandom(seed + 12) * 50)}/day`,
      activeIncidents: incidentCount,
      mttr: `${Math.round(30 + seededRandom(seed + 13) * 60)}m`,
      teamEfficiency: `${Math.round(85 + seededRandom(seed + 14) * 10)}%`,
    },
    team: generateTeamData(userId),
    devops: generateDevOpsData(userId),
  };
};


export const generateTeamData = (userId: string): TeamMemberData[] => {
  const seed = hashCode(userId);
  const roles = ['Lead Platform Engineer', 'Senior DevOps Architect', 'Full-stack Developer', 'AI Intelligence Researcher', 'Infrastructure Engineer', 'Product Designer'];
  const colors = ['blue', 'purple', 'pink', 'gold'];
  const names = ['James Wilson', 'Sarah Chen', 'Mike Ross', 'Elena Rodriguez', 'David Park', 'Aria Vance'];
  const avatars = ['JW', 'SC', 'MR', 'ER', 'DP', 'AV'];

  return names.map((name, i) => ({
    id: `m${i+1}`,
    name,
    role: roles[i],
    velocity: 70 + Math.floor(seededRandom(seed + i) * 30),
    collaborationScore: 80 + Math.floor(seededRandom(seed + i + 10) * 20),
    burnoutRisk: seededRandom(seed + i + 20) > 0.8 ? 'High' : seededRandom(seed + i + 20) > 0.5 ? 'Moderate' : 'Low',
    status: seededRandom(seed + i + 30) > 0.8 ? 'away' : 'active',
    avatar: avatars[i],
    color: colors[i % colors.length],
    commits: 100 + Math.floor(seededRandom(seed + i + 40) * 400)
  }));
};

export const generateDevOpsData = (userId: string): DevOpsData => {
  const seed = hashCode(userId);
  
  // Generate 7x52 heatmap
  const heatmap: number[][] = [];
  for (let d = 0; d < 7; d++) {
    const row: number[] = [];
    for (let w = 0; w < 52; w++) {
      // Deterministic but random-looking activity
      const level = Math.floor(seededRandom(seed + d * 52 + w) * 5);
      row.push(level);
    }
    heatmap.push(row);
  }

  return {
    heatmap,
    stats: {
      currentStreak: 10 + Math.floor(seededRandom(seed + 100) * 20),
      totalDeployments: 1000 + Math.floor(seededRandom(seed + 101) * 500),
      failureRate: 0.5 + seededRandom(seed + 102) * 2,
      avgDeploymentTime: 120 + Math.floor(seededRandom(seed + 103) * 60)
    }
  };
};


export const generateAnalyticsData = (userId: string): AnalyticsData => {
  const now = new Date();
  const userHash = hashCode(userId);
  const dateHash = now.getUTCFullYear() * 1000 + now.getUTCMonth() * 100 + now.getUTCDate();
  const seed = userHash + dateHash;

  const performanceVelocity: PerformancePoint[] = [
    { name: "00:00", throughput: 400, latency: 240, uptime: 99.9 },
    { name: "04:00", throughput: 300, latency: 139, uptime: 99.8 },
    { name: "08:00", throughput: 200, latency: 980, uptime: 99.9 },
    { name: "12:00", throughput: 278, latency: 390, uptime: 99.7 },
    { name: "16:00", throughput: 189, latency: 480, uptime: 99.9 },
    { name: "20:00", throughput: 239, latency: 380, uptime: 100 },
    { name: "23:59", throughput: 349, latency: 430, uptime: 99.9 },
  ].map((p, i) => ({
    ...p,
    throughput: Math.round(p.throughput * (0.8 + seededRandom(seed + i) * 0.4)),
    latency: Math.round(p.latency * (0.8 + seededRandom(seed + i + 10) * 0.4)),
  }));

  const incidentSeverity: IncidentPoint[] = [
    { name: "Mon", critical: 0, major: 2, minor: 4 },
    { name: "Tue", critical: 1, major: 1, minor: 6 },
    { name: "Wed", critical: 0, major: 3, minor: 2 },
    { name: "Thu", critical: 2, major: 0, minor: 1 },
    { name: "Fri", critical: 0, major: 1, minor: 3 },
    { name: "Sat", critical: 0, major: 0, minor: 2 },
    { name: "Sun", critical: 0, major: 0, minor: 1 },
  ].map((p, i) => ({
    ...p,
    critical: Math.floor(seededRandom(seed + i + 20) * 2),
    major: Math.floor(seededRandom(seed + i + 30) * 4),
    minor: Math.floor(seededRandom(seed + i + 40) * 8),
  }));

  const revenueCorrelation: RevenuePoint[] = [
    { name: "W1", deployments: 12, revenue: 12000 },
    { name: "W2", deployments: 18, revenue: 15000 },
    { name: "W3", deployments: 8, revenue: 11000 },
    { name: "W4", deployments: 24, revenue: 22000 },
    { name: "W5", deployments: 15, revenue: 18000 },
    { name: "W6", deployments: 30, revenue: 31000 },
  ].map((p, i) => ({
    ...p,
    deployments: Math.round(p.deployments * (0.8 + seededRandom(seed + i + 50) * 0.4)),
    revenue: Math.round(p.revenue * (0.8 + seededRandom(seed + i + 60) * 0.4)),
  }));

  const comparativeEfficiency: ComparativePoint[] = [
    { name: "Week 1", current: 85, previous: 78 },
    { name: "Week 2", current: 88, previous: 82 },
    { name: "Week 3", current: 92, previous: 85 },
    { name: "Week 4", current: 90, previous: 88 },
    { name: "Week 5", current: 95, previous: 89 },
    { name: "Week 6", current: 98, previous: 91 },
  ].map((p, i) => ({
    ...p,
    current: Math.round(p.current * (0.95 + seededRandom(seed + i + 70) * 0.1)),
    previous: Math.round(p.previous * (0.95 + seededRandom(seed + i + 80) * 0.1)),
  }));

  return {
    performanceVelocity,
    incidentSeverity,
    revenueCorrelation,
    comparativeEfficiency,
    deploymentSuccess: generateTimeSeries(30, 95, 5, seed),
    incidentMTTR: generateTimeSeries(30, 60, 40, seed + 1),
    errorRate: generateTimeSeries(30, 0.5, 1.5, seed + 2),
    latency: generateTimeSeries(30, 200, 100, seed + 3),
    throughput: generateTimeSeries(30, 5000, 2000, seed + 4),
    reliabilityScore: 98.4 + seededRandom(seed + 5) * 1.5,
    velocityChange: 10 + seededRandom(seed + 6) * 10,
    kpis: {
      avgThroughput: `${Math.round(800 + seededRandom(seed + 100) * 200)} req/s`,
      p95Latency: `${Math.round(100 + seededRandom(seed + 101) * 50)}ms`,
      avgMTTR: `${Math.round(25 + seededRandom(seed + 102) * 15)}m`,
      uptime: `${(99.99 + seededRandom(seed + 103) * 0.009).toFixed(3)}%`,
      throughputTrend: `+${(10 + seededRandom(seed + 104) * 5).toFixed(1)}%`,
      latencyTrend: `-${(5 + seededRandom(seed + 105) * 5).toFixed(1)}%`,
      mttrTrend: `+${(10 + seededRandom(seed + 106) * 10).toFixed(1)}%`,
      uptimeTrend: `+${(0.01 + seededRandom(seed + 107) * 0.02).toFixed(2)}%`,
    }
  };
};

export const generateProjectsData = (userId: string): ProjectData[] => {
  const now = new Date();
  const userHash = hashCode(userId);
  const dateHash = now.getUTCFullYear() * 1000 + now.getUTCMonth() * 100 + now.getUTCDate();
  const seed = userHash + dateHash;

  return [
    {
      id: 'proj_1',
      name: 'Nexus Core API',
      description: 'Central intelligence hub and main GraphQL gateway.',
      status: 'HEALTHY',
      health: 98,
      lastDeployment: new Date(Date.now() - 1000 * 60 * 60 * 4),
      activeIncidents: 0,
      repository: 'ryvlace/nexus-core',
      environment: 'production'
    },
    {
      id: 'proj_2',
      name: 'Auth Sentinel',
      description: 'Quantum-encrypted identity and access management.',
      status: seededRandom(seed) > 0.5 ? 'WARNING' : 'HEALTHY',
      health: 76 + Math.floor(seededRandom(seed) * 20),
      lastDeployment: new Date(Date.now() - 1000 * 60 * 60 * 24),
      activeIncidents: seededRandom(seed) > 0.5 ? 1 : 0,
      repository: 'ryvlace/auth-sentinel',
      environment: 'production'
    },
    {
      id: 'proj_3',
      name: 'Data Streamer',
      description: 'High-throughput telemetry and events ingestion engine.',
      status: seededRandom(seed + 1) > 0.7 ? 'CRITICAL' : 'WARNING',
      health: 45 + Math.floor(seededRandom(seed + 1) * 30),
      lastDeployment: new Date(Date.now() - 1000 * 60 * 60 * 12),
      activeIncidents: 1 + Math.floor(seededRandom(seed + 1) * 2),
      repository: 'ryvlace/data-streamer',
      environment: 'production'
    },
    {
      id: 'proj_4',
      name: 'Ryvlace UI',
      description: 'The holographic command center interface.',
      status: 'HEALTHY',
      health: 100,
      lastDeployment: new Date(Date.now() - 1000 * 60 * 30),
      activeIncidents: 0,
      repository: 'ryvlace/frontend-os',
      environment: 'production'
    }
  ];
};

export const generateDeploymentsData = (userId: string): DeploymentData[] => {
  const now = Date.now();
  const userHash = hashCode(userId);
  const seed = userHash + now; // Keep it somewhat fresh but seeded

  return [
    {
      id: 'dep_1',
      projectId: 'proj_4',
      projectName: 'Ryvlace UI',
      status: 'SUCCESS',
      version: 'v4.0.2',
      duration: 145,
      createdAt: new Date(now - 1000 * 60 * 30),
      triggeredBy: 'GitHub Actions',
      environment: 'production',
      logs: [
        { timestamp: new Date(now - 1000 * 60 * 30).toISOString(), level: 'info', message: 'Build started' },
        { timestamp: new Date(now - 1000 * 60 * 29).toISOString(), level: 'info', message: 'Optimizing assets' },
        { timestamp: new Date(now - 1000 * 60 * 28).toISOString(), level: 'info', message: 'Deployment successful' }
      ]
    },
    {
      id: 'dep_2',
      projectId: 'proj_1',
      projectName: 'Nexus Core API',
      status: 'SUCCESS',
      version: 'v2.8.0',
      duration: 320,
      createdAt: new Date(now - 1000 * 60 * 60 * 4),
      triggeredBy: 'Admin Alpha',
      environment: 'production',
      logs: [
        { timestamp: new Date(now - 1000 * 60 * 60 * 4).toISOString(), level: 'info', message: 'Starting migration' },
        { timestamp: new Date(now - 1000 * 60 * 60 * 3.9).toISOString(), level: 'info', message: 'Migration complete' },
        { timestamp: new Date(now - 1000 * 60 * 60 * 3.8).toISOString(), level: 'info', message: 'Services restarted' }
      ]
    },
    {
      id: 'dep_3',
      projectId: 'proj_3',
      projectName: 'Data Streamer',
      status: 'FAILED',
      version: 'v1.4.2',
      duration: 85,
      createdAt: new Date(now - 1000 * 60 * 60 * 12),
      triggeredBy: 'Automated Rollback',
      environment: 'production',
      logs: [
        { timestamp: new Date(now - 1000 * 60 * 60 * 12).toISOString(), level: 'info', message: 'Initialization...' },
        { timestamp: new Date(now - 1000 * 60 * 60 * 11.9).toISOString(), level: 'error', message: 'Neural link connection failed: Timeout' },
        { timestamp: new Date(now - 1000 * 60 * 60 * 11.8).toISOString(), level: 'warn', message: 'Aborting deployment' }
      ]
    }
  ];
};

export const generateAlertsData = (userId: string): AlertData[] => {
  const now = Date.now();
  const userHash = hashCode(userId);
  const seed = userHash + Math.floor(now / (1000 * 60 * 5)); // Changes every 5 mins

  return [
    {
      id: 'alt_1',
      projectId: 'proj_3',
      projectName: 'Data Streamer',
      severity: 'CRITICAL',
      message: 'Ingestion latency exceeded threshold (5000ms)',
      status: 'OPEN',
      createdAt: new Date(now - 1000 * 60 * 45),
      aiClassification: 'Operational Risk',
      impact: 'Telemetry delay in command center'
    },
    {
      id: 'alt_2',
      projectId: 'proj_2',
      projectName: 'Auth Sentinel',
      severity: 'HIGH',
      message: 'Anomalous login pattern detected',
      status: 'OPEN',
      createdAt: new Date(now - 1000 * 60 * 120),
      aiClassification: 'Security Threat',
      impact: 'Potential brute force on secondary nodes'
    }
  ];
};
