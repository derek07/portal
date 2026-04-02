export interface Service {
    id: string;
    name: string;
    description: string;
    status: 'running' | 'stopped' | 'error';
    observabilityData: ObservabilityData;
}

export interface ObservabilityData {
    uptime: number; // in percentage
    responseTime: number; // in milliseconds
    errorRate: number; // in percentage
    performanceMetrics: PerformanceMetric[];
}

export interface PerformanceMetric {
    timestamp: Date;
    value: number; // e.g., response time or throughput
    type: 'responseTime' | 'throughput';
}