import { useEffect, useState } from 'react';
import Link from 'next/link';
import ServiceList from '../components/ServiceList';

const HomePage = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      const response = await fetch('/api/services');
      const data = await response.json();
      setServices(data);
    };

    fetchServices();
  }, []);

  return (
    <div>
      <h1>Executive Service Monitoring Portal</h1>
      <p>Overview of services:</p>
      <ServiceList services={services} />
    </div>
  );
};

export default HomePage;