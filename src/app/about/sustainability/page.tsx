import SustainabilityContent from '@/components/about/SustainabilityContent';

export const metadata = {
  title: "Sustainability & ESG Policy",
  description:
    "Cofreth's Environmental, Social and Governance (ESG) Policy and its alignment with the 17 UN Sustainable Development Goals.",
  alternates: { canonical: '/about/sustainability' },
  openGraph: { title: 'Sustainability | Cofreth Malaysia', url: 'https://www.cofreth.com.my/about/sustainability' },
};

export default function SustainabilityPage() {
  return <SustainabilityContent />;
}
