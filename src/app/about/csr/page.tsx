import CSRContent from '@/components/about/CSRContent';

export const metadata = {
  title: "Corporate Social Responsibility (CSR)",
  description:
    "Cofreth's community work: annual 'Save a Life' blood donation drives, Green Finger Day tree planting, orphanage support and the UN SDGs.",
  alternates: { canonical: '/about/csr' },
  openGraph: { title: 'Corporate Social Responsibility | Cofreth Malaysia', url: 'https://www.cofreth.com.my/about/csr' },
};

export default function CSRPage() {
  return <CSRContent />;
}
