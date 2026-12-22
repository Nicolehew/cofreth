import IMSContent from '@/components/about/IMSContent';

export const metadata = {
  title: "Integrated Management System Policy",
  description:
    "Cofreth's Integrated Management System Policy (Revision 4, 2024): nine commitments on quality, safety, environment, energy and facility management.",
  alternates: { canonical: '/about/ims-policy' },
  openGraph: { title: 'IMS Policy | Cofreth Malaysia', url: 'https://www.cofreth.com.my/about/ims-policy' },
};

export default function IMSPolicyPage() {
  return <IMSContent />;
}
