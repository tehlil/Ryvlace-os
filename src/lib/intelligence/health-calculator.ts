import { HealthScore } from './types';

interface HealthMetrics {
  uptime: number;
  errorRate: number;
  latency: number;
  deploymentSuccess: number;
  incidentCount: number;
}

export const calculateEngineeringHealth = (metrics: HealthMetrics): HealthScore => {
  // Simple rule-based calculation
  let score = 100;
  
  // Uptime impact
  if (metrics.uptime < 99.9) score -= 10;
  if (metrics.uptime < 99) score -= 20;
  
  // Error rate impact
  if (metrics.errorRate > 1) score -= 5;
  if (metrics.errorRate > 5) score -= 15;
  
  // Latency impact
  if (metrics.latency > 300) score -= 5;
  if (metrics.latency > 1000) score -= 10;
  
  // Incident impact
  score -= metrics.incidentCount * 8;
  
  // Ensure score is within 0-100
  score = Math.max(0, Math.min(100, score));

  const factors = [
    { 
      name: 'Uptime', 
      score: metrics.uptime > 99.9 ? 100 : metrics.uptime > 99 ? 80 : 50,
      impact: metrics.uptime > 99.9 ? 'positive' as const : 'negative' as const 
    },
    { 
      name: 'Reliability', 
      score: metrics.errorRate < 1 ? 100 : metrics.errorRate < 5 ? 70 : 40,
      impact: metrics.errorRate < 1 ? 'positive' as const : 'negative' as const 
    },
    { 
      name: 'Performance', 
      score: metrics.latency < 200 ? 100 : metrics.latency < 500 ? 80 : 50,
      impact: metrics.latency < 200 ? 'positive' as const : 'neutral' as const 
    },
  ];

  return {
    score,
    trend: score > 80 ? 'stable' : 'down',
    factors
  };
};
