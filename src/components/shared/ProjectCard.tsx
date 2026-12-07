// Card individual de projeto, usado dentro do grid da seção "Projetos".
// Todo o conteúdo (título, descrição, stack, links, imagem) vem do objeto "project"
// (definido em src/content/types.ts, preenchido em content/pt|en/projects.ts).
// Projeto com featured=true ocupa 2 colunas no grid (fica maior/destacado).

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "@/content/types";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  featuredLabel,
  viewRepoLabel,
  viewDemoLabel,
}: {
  project: Project;
  featuredLabel: string;
  viewRepoLabel: string;
  viewDemoLabel: string;
}) {
  return (
    <Card className={cn("rounded-2xl border-gradient ring-0", project.featured && "sm:col-span-2")}>
      {project.imageSrc && (
        <div className="relative aspect-video w-full overflow-hidden bg-muted">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt ?? project.title}
            fill
            className="object-cover"
          />
        </div>
      )}
      <CardHeader>
        {project.featured && (
          <p className="font-mono text-xs tracking-wider text-primary uppercase">{featuredLabel}</p>
        )}
        <div className="flex items-start justify-between gap-2">
          <CardTitle>{project.title}</CardTitle>
          {project.type && (
            <Badge variant="secondary" className="shrink-0">
              {project.type}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{project.description}</p>
        {project.highlights && project.highlights.length > 0 && (
          <ul className="mt-3 grid gap-x-4 gap-y-1.5 text-sm text-muted-foreground sm:grid-cols-2">
            {project.highlights.map((highlight, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-primary" aria-hidden>
                  ·
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="outline" className="font-mono text-xs">
              {tech}
            </Badge>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-4">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
            >
              <GithubIcon className="size-4" aria-hidden />
              {viewRepoLabel}
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary"
            >
              <ExternalLink className="size-4" aria-hidden />
              {viewDemoLabel}
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
