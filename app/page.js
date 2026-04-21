import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Experience from "@/components/Experience";
import Leadership from "@/components/Leadership";
import ProjectsGrid from "@/components/ProjectsGrid";
import TravelGallery from "@/components/TravelGallery";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <AboutMe />
      <Experience />
      <Leadership />
      <ProjectsGrid />
      <TravelGallery />
    </main>
  );
}
