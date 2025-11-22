import Hero from "@/components/Hero";
import ExplainerCards from "@/components/ExplainerCards";
import TabbedRoadmap from "@/components/TabbedRoadmap";
import Portfolio from "@/components/Portfolio";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Hero />
      <ExplainerCards />
      <TabbedRoadmap />
      <Portfolio />

      <footer className="py-8 text-center text-gray-500 text-sm border-t border-blueprint/30 bg-blueprint/5">
        <p>© {new Date().getFullYear()} Gatram Narendra. Built with Next.js & Tailwind.</p>
      </footer>
    </main>
  );
}
