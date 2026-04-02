import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Service } from '../types';

const ServiceList: React.FC = () => {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await fetch('/api/services');
                if (!response.ok) {
                    throw new Error('Failed to fetch services');
                }
                const data = await response.json();
                setServices(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    if (loading) {
        return <div>Loading services...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h2>Service List</h2>
            <ul>
                {services.map(service => (
                    <li key={service.id}>
                        <Link href={`/services/${service.id}`}>
                            {service.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ServiceList;