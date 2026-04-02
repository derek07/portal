import React from 'react';

interface ObservabilityPanelProps {
  performanceMetrics: {
    responseTime: number;
    throughput: number;
  };
  uptime: number;
  errorRate: number;
}

const ObservabilityPanel: React.FC<ObservabilityPanelProps> = ({
  performanceMetrics,
  uptime,
  errorRate,
}) => {
  return (
    <div className="observability-panel">
      <h2>Observability Information</h2>
      <div className="metrics">
        <h3>Performance Metrics</h3>
        <p>Response Time: {performanceMetrics.responseTime} ms</p>
        <p>Throughput: {performanceMetrics.throughput} requests/sec</p>
      </div>
      <div className="uptime">
        <h3>Uptime</h3>
        <p>{uptime}%</p>
      </div>
      <div className="error-rate">
        <h3>Error Rate</h3>
        <p>{errorRate}%</p>
      </div>
    </div>
  );
};

export default ObservabilityPanel;