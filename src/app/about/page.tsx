import AboutMainContent from '@/components/about/AboutMainContent';

export const metadata = {
  title: { absolute: "About Cofreth | FM & Energy Services Since 1986" },
  description:
    "Established in 1986, Cofreth provides facilities management and energy services to airports, hospitals, universities and government buildings in Malaysia.",
  alternates: { canonical: '/about' },
  openGraph: {
    title:       "About Cofreth | Malaysia's FM & Energy Pioneer Since 1986",
    description: "Established 1986 — Malaysia's first ISO-certified FM company & registered ESCO, serving landmark buildings nationwide.",
    url:         'https://www.cofreth.com.my/about',
  },
};

export default function AboutPage() {
  return <AboutMainContent />;
}
