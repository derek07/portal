import React from 'react';
import { Service } from '../types';

interface ServiceDetailsProps {
  service: Service;
}

const ServiceDetails: React.FC<ServiceDetailsProps> = ({ service }) => {
  return (
    <div>
      <h1>{service.name}</h1>
      <p>{service.description}</p>
      <h2>Observability Metrics</h2>
      <ul>
        <li>Uptime: {service.uptime}%</li>
        <li>Error Rate: {service.errorRate}%</li>
        <li>Response Time: {service.responseTime} ms</li>
      </ul>
    </div>
  );
};

export default ServiceDetails;