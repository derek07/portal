import { GetServerSideProps } from 'next';
import { useRouter } from 'next/router';
import { ServiceDetails } from '../../components/ServiceDetails';
import { getServiceById } from '../../lib/orm';
import { Service } from '../../types';

interface ServicePageProps {
  service: Service | null;
}

const ServicePage = ({ service }: ServicePageProps) => {
  const router = useRouter();
  
  if (!service) {
    return <div>Service not found</div>;
  }

  return (
    <div>
      <h1>{service.name}</h1>
      <ServiceDetails service={service} />
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  const service = await getServiceById(id as string);

  return {
    props: {
      service,
    },
  };
};

export default ServicePage;