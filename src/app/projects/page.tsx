import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectsPage from '@/components/pages/ProjectsPage';

export const metadata = {
  title: "FM & Energy Project Portfolio",
  description:
    "Landmark FM and energy projects by Cofreth: KLIA2, Putrajaya ICC, KL Eco City, data centres, hospitals and universities across Malaysia.",
  alternates: { canonical: '/projects' },
  openGraph: {
    title:       'Project Portfolio | Cofreth FM & Energy Malaysia',
    description: 'Landmark projects — KLIA2, Putrajaya ICC, KL Eco City, data centres, hospitals & universities across Malaysia.',
    url:         'https://www.cofreth.com.my/projects',
  },
};
export default function Page() {
  return (
    <>
      <Navbar />
      <main><ProjectsPage /></main>
      <Footer />
    </>
  );
}
