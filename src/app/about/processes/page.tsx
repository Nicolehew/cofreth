import ProcessesContent from '@/components/about/ProcessesContent';

export const metadata = {
  title: "Service Processes & ISO Standards",
  description:
    "How Cofreth delivers facilities management and energy performance contracting in Malaysia, using PDCA-driven processes built on ISO standards.",
  alternates: { canonical: '/about/processes' },
  openGraph: { title: 'Our Processes | Cofreth Malaysia', url: 'https://www.cofreth.com.my/about/processes' },
};

export default function ProcessesPage() {
  return <ProcessesContent />;
}
