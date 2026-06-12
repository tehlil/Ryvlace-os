'use client'

import { useState, useEffect, useCallback } from 'react';
import { 
  DashboardData, 
  AnalyticsData, 
  ProjectData, 
  DeploymentData, 
  AlertData,
  TeamMemberData,
  DevOpsData
} from '@/lib/intelligence/types';

function useGenericIntelligence<T>(endpoint: string, refreshInterval = 30000) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/intelligence/${endpoint}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch ${endpoint} data`);
      }
      const result = await response.json();
      setData(result);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
    if (refreshInterval > 0) {
      const interval = setInterval(fetchData, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [fetchData, refreshInterval]);

  return { data, isLoading, error, refresh: fetchData };
}

export function useIntelligence() {
  return useGenericIntelligence<DashboardData>('dashboard');
}

export function useAnalytics() {
  return useGenericIntelligence<AnalyticsData>('analytics');
}

export function useProjects() {
  return useGenericIntelligence<ProjectData[]>('projects');
}

export function useDeployments() {
  return useGenericIntelligence<DeploymentData[]>('deployments');
}

export function useAlerts() {
  return useGenericIntelligence<AlertData[]>('alerts');
}

export function useTeam() {
  return useGenericIntelligence<TeamMemberData[]>('team');
}

export function useDevOps() {
  return useGenericIntelligence<DevOpsData>('devops');
}
