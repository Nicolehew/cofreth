import FirstsContent from '@/components/about/FirstsContent';

export const metadata = {
  title: "Our Many Firsts in Malaysian FM",
  description:
    "Cofreth's milestones in Malaysian facilities management and energy services since 1986, from ISO certification to energy performance contracting.",
  alternates: { canonical: '/about/firsts' },
  openGraph: { title: 'Our Many Firsts | Cofreth Malaysia', url: 'https://www.cofreth.com.my/about/firsts' },
};

export default function FirstsPage() {
  return <FirstsContent />;
}
