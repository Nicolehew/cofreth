import GovernanceContent from '@/components/about/GovernanceContent';

export const metadata = {
  title: "Corporate Governance",
  description:
    "Cofreth's corporate governance: RBA compliance, anti-bribery and corruption policy, transparent financial reporting and responsible procurement.",
  alternates: { canonical: '/about/governance' },
  openGraph: { title: 'Corporate Governance | Cofreth Malaysia', url: 'https://www.cofreth.com.my/about/governance' },
};

export default function GovernancePage() {
  return <GovernanceContent />;
}
