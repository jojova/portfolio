import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import PageWrapper from '@/components/PageWrapper';
import { projects, type Project } from '@/data/projects';

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex flex-col border-ui-border bg-background-card overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="h-44 w-full object-cover"
      />
      <CardHeader className="pb-2">
        <h3 className="font-semibold text-text-primary">{project.title}</h3>
      </CardHeader>
      <CardContent className="flex-1 pb-3">
        <p className="text-sm text-text-secondary mb-3">{project.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Badge
              key={t}
              variant="outline"
              className="border-ui-border bg-background-dark text-text-muted text-xs"
            >
              {t}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="gap-2 pt-0">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="border-ui-border text-text-secondary hover:border-primary-cyan hover:text-primary-cyan"
        >
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <FaGithub className="h-4 w-4" />
            GitHub
          </a>
        </Button>
        {project.demoUrl && (
          <Button
            asChild
            size="sm"
            className="bg-primary-cyan text-background-dark hover:bg-primary-cyan/90"
          >
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
              Demo
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

export default function Projects() {
  return (
    <PageWrapper>
      <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-10">
        Projects
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </PageWrapper>
  );
}
