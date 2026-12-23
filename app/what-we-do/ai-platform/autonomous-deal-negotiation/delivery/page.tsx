import type { Metadata } from 'next';
import DeliveryMethodPage from '@/components/DeliveryMethodPage';
import RequestDemoSection from '@/components/RequestDemoSection';

export const metadata: Metadata = {
  title: 'How We Deliver | Niftek',
  description:
    'A practical sequence from outcome discovery to controlled production—designed to prove value early while keeping architecture, security, and governance visible from the beginning.',
};

export default function DealNegotiationDeliveryPage() {
  return (
    <>
      <DeliveryMethodPage />
      <RequestDemoSection interest="HeyHica - Autonomous Deal Negotiation" />
    </>
  );
}
