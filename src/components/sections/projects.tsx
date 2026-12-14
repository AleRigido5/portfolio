import { Eyebrow, SectionTitle } from "@/components/ui/section-heading";
import { getPublishedProjects, type ProjectTech } from "@/lib/data/projects";
import { ProjectsGrid } from "./projects-grid";

// Server Component: legge i progetti (in cache) e prepara i filtri.
// Solo l'elenco filtrabile è un Client Component.
export async function Projects() {
  const projects = await getPublishedProjects();

  // Filtri = tecnologie effettivamente usate nei progetti, ordinate per frequenza
  const counts = new Map<string, { tech: ProjectTech; count: number }>();
  for (const project of projects) {
    for (const tech of project.technologies) {
      const entry = counts.get(tech.slug);
      if (entry) entry.count += 1;
      else counts.set(tech.slug, { tech, count: 1 });
    }
  }
  const filters = [...counts.values()]
    .sort((a, b) => b.count - a.count || a.tech.name.localeCompare(b.tech.name))
    .map(({ tech, count }) => ({ ...tech, count }));

  return (
    <section id="projects" aria-labelledby="projects-title" className="overflow-x-clip">
      <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-40">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow index="03">Progetti</Eyebrow>
            <SectionTitle id="projects-title">
              Lavori realizzati, <span className="text-muted">dall&apos;idea al prodotto finito.</span>
            </SectionTitle>
          </div>
          <p className="text-lg leading-relaxed text-pretty text-muted lg:col-span-4 lg:pb-2">
            Dalle prenotazioni online ai gestionali aziendali: ecco cosa ho
            progettato e sviluppato, con le funzionalità e le tecnologie usate.
          </p>
        </div>

        {projects.length === 0 ? (
          <p className="mt-16 text-muted">Nuovi progetti in arrivo.</p>
        ) : (
          <ProjectsGrid projects={projects} filters={filters} />
        )}
      </div>
    </section>
  );
}
