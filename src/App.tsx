import { useState } from 'react';
import type { ProjectItem } from './data/portfolio';
import { SiteHeader } from './components/SiteHeader';
import { StudioVersion } from './components/StudioVersion';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#060C12]">
      <SiteHeader onOpenContact={() => setContactOpen(true)} />

      <main>
        <StudioVersion onSelectProject={setSelectedProject} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
