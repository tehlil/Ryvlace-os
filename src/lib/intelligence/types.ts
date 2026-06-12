export type HealthScore = {
  score: number;
  trend: 'up' | 'down' | 'stable';
  factors: {
    name: string;
    score: number;
    impact: 'positive' | 'negative' | 'neutral';
  }[];
};

export type DeploymentRisk = {
  projectId: string;
  projectName: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  probability: number;
  reasons: string[];
};

export type AIInsight = {
  id: string;
  title: string;
  content: string;
  type: 'RECOMMENDATION' | 'TREND' | 'WARNING' | 'PREDICTION';
  impact: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  createdAt: Date;
};

export type IncidentPrediction = {
  id: string;
  targetService: string;
  probability: number; // 0-100
  predictedType: string;
  timeframe: string;
  mitigationStrategy: string;
};

export type DashboardData = {
  healthScore: HealthScore;
  deploymentRisks: DeploymentRisk[];
  insights: AIInsight[];
  predictions: IncidentPrediction[];
  kpis: {
    revenueImpact: string;
    deploymentSuccessRate: string;
    commitVelocity: string;
    activeIncidents: number;
    mttr: string;
    teamEfficiency: string;
  };
  team?: TeamMemberData[];
  devops?: DevOpsData;
};


// --- ANALYTICS TYPES ---

export type TimeSeriesData = {
  timestamp: string;
  value: number;
};

export type PerformancePoint = {
  name: string;
  throughput: number;
  latency: number;
  uptime: number;
};

export type IncidentPoint = {
  name: string;
  critical: number;
  major: number;
  minor: number;
};

export type RevenuePoint = {
  name: string;
  deployments: number;
  revenue: number;
};

export type ComparativePoint = {
  name: string;
  current: number;
  previous: number;
};

export type AnalyticsData = {
  performanceVelocity: PerformancePoint[];
  incidentSeverity: IncidentPoint[];
  revenueCorrelation: RevenuePoint[];
  comparativeEfficiency: ComparativePoint[];
  deploymentSuccess: TimeSeriesData[];
  incidentMTTR: TimeSeriesData[];
  errorRate: TimeSeriesData[];
  latency: TimeSeriesData[];
  throughput: TimeSeriesData[];
  reliabilityScore: number;
  velocityChange: number;
  kpis: {
    avgThroughput: string;
    p95Latency: string;
    avgMTTR: string;
    uptime: string;
    throughputTrend: string;
    latencyTrend: string;
    mttrTrend: string;
    uptimeTrend: string;
  };
};

export type ProjectStatus = 'HEALTHY' | 'WARNING' | 'CRITICAL' | 'INACTIVE';

export type ProjectData = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  health: number;
  lastDeployment: Date;
  activeIncidents: number;
  repository: string;
  environment: 'production' | 'staging' | 'development';
};

export type DeploymentStatus = 'SUCCESS' | 'FAILED' | 'IN_PROGRESS' | 'CANCELLED';

export type DeploymentData = {
  id: string;
  projectId: string;
  projectName: string;
  status: DeploymentStatus;
  version: string;
  duration: number; // in seconds
  createdAt: Date;
  triggeredBy: string;
  environment: string;
  logs: { timestamp: string; level: 'info' | 'error' | 'warn'; message: string }[];
};

export type AlertSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type AlertData = {
  id: string;
  projectId: string;
  projectName: string;
  severity: AlertSeverity;
  message: string;
  status: 'OPEN' | 'RESOLVED' | 'ACKNOWLEDGED';
  createdAt: Date;
  resolvedAt?: Date;
  aiClassification: string;
  impact: string;
};

export type TeamMemberData = {
  id: string;
  name: string;
  role: string;
  velocity: number;
  collaborationScore: number;
  burnoutRisk: 'Low' | 'Moderate' | 'High';
  status: 'active' | 'away' | 'offline';
  avatar?: string;
  commits?: number;
  color?: string;
};

export type DevOpsData = {
  heatmap: number[][]; // 7 rows (days) x 52 weeks
  stats: {
    currentStreak: number;
    totalDeployments: number;
    failureRate: number;
    avgDeploymentTime: number;
  };
};
