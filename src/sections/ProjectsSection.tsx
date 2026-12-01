import { KingdomBackdrop } from '../components/atmosphere/KingdomBackdrop';
import { RelicCard } from '../components/ui/RelicCard';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projectsData } from '../data/projects';

export function ProjectsSection() {
  return (
    <Section
      id="projects"
      titleId="projects-heading"
      className="bg-[#07152B]"
      backdrop={<KingdomBackdrop variant="citadel" />}
    >
      <SectionHeading
        label={projectsData.label}
        heading={projectsData.heading}
        titleId="projects-heading"
        intro={projectsData.intro}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {projectsData.items.map((project) => (
          <div key={project.id} className="h-full">
            <RelicCard project={project} />
          </div>
        ))}
      </div>
    </Section>
  );
}
