import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import PageWrapper from '@/components/PageWrapper';
import { profile } from '@/data/profile';
import { skillCategories } from '@/data/skills';
import profilePic from '../assets/image.jpeg';

export default function Home() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="flex flex-col items-center gap-10 text-center md:flex-row md:items-center md:text-left md:gap-16">
        <img
          src={profilePic}
          alt={profile.name}
          className="h-40 w-40 shrink-0 rounded-full object-cover ring-4 ring-primary-cyan shadow-cyan-glow"
        />
        <div>
          <h1 className="text-4xl font-bold text-text-primary sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg text-text-secondary">{profile.role}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <Button asChild className="bg-primary-cyan text-background-dark hover:bg-primary-cyan/90">
              <Link to="/projects">View Projects</Link>
            </Button>
            <Button asChild variant="outline" className="border-ui-border text-text-secondary hover:text-text-primary">
              <Link to="/about">Get in touch</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mt-20">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
          Tech Stack
        </h2>
        <div className="mt-6 space-y-6">
          {skillCategories.map(({ category, skills }) => (
            <div key={category}>
              <p className="mb-2 text-sm text-text-secondary">{category}</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="border-ui-border bg-background-card text-text-secondary hover:border-primary-cyan hover:text-primary-cyan transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
}
