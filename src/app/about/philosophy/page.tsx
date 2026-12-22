import PhilosophyContent from '@/components/about/PhilosophyContent';

export const metadata = {
  title: "Our Philosophy",
  description:
    "Six principles behind Cofreth's service: safety and comfort, quality at value, consistency, continuous improvement, technology and strong values.",
  alternates: { canonical: '/about/philosophy' },
  openGraph: { title: 'Our Philosophy | Cofreth Malaysia', url: 'https://www.cofreth.com.my/about/philosophy' },
};

export default function PhilosophyPage() {
  return <PhilosophyContent />;
}
