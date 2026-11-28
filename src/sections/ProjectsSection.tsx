import { RelicCard } from '../components/ui/RelicCard';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { projectsData } from '../data/projects';

export function ProjectsSection() {
  return (
    <Section id="projects" tone="primary" labelledBy="projects-heading">
      <SectionHeading
        id="projects-heading"
        label={projectsData.label}
        title={projectsData.heading}
        intro={projectsData.intro}
        companion="dragon"
      />

      <div className="mx-auto mt-8 grid max-w-2xl gap-7 lg:max-w-none lg:grid-cols-3">
        {projectsData.items.map((project) => (
          <div key={project.id} className="h-full">
            <RelicCard project={project} />
          </div>
        ))}
      </div>
    </Section>
  );
}
