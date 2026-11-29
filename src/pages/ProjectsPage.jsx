import { useMemo } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, FolderKanban } from 'lucide-react';
import { GithubIcon } from '../components/common/BrandIcons';
import Badge from '../components/common/Badge';
import GlassCard from '../components/common/GlassCard';
import PageHeader from '../components/common/PageHeader';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ProjectsPage() {
  const { projects, projectFilters } = PORTFOLIO_DATA;
  const [searchParams, setSearchParams] = useSearchParams();

  const legacyId = searchParams.get('id');
  const rawCategory = searchParams.get('category') || 'All';
  const filter = projectFilters.includes(rawCategory) ? rawCategory : 'All';

  const visible = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter(
            (project) =>
              project.category === filter || project.tags?.includes(filter)
          ),
    [filter, projects]
  );

  if (legacyId) {
    return <Navigate to={`/projects/${legacyId}`} replace />;
  }

  const selectFilter = (category) => {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={FolderKanban}
        kicker="Project Registry"
        title="Featured engineering projects"
        description="Projects that highlight user-friendly interfaces and robust back-end solutions. Filter the registry, then open a project page for architecture notes and links."
      />

      <div className="flex flex-wrap gap-2">
        {projectFilters.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => selectFilter(category)}
            className={`filter-chip ${filter === category ? 'filter-chip-active' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((project) => (
          <GlassCard
            key={project.id}
            hover
            padding="p-0"
            className="overflow-hidden flex flex-col"
          >
            <Link
              to={`/projects/${project.id}`}
              state={{ category: filter }}
              className="text-left block group"
            >
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-40 w-full object-cover object-top"
              />
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="tech">{project.category}</Badge>
                  <Badge status={project.status}>{project.status}</Badge>
                </div>
                <h3 className="text-lg font-bold text-title group-hover:underline underline-offset-2">
                  {project.title}
                </h3>
                <p className="text-xs text-ink-secondary leading-relaxed line-clamp-2">
                  {project.shortDescription}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>
            </Link>
            <div className="px-5 pb-5 mt-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs quiet-link flex items-center gap-1 font-mono font-medium"
                  >
                    <ExternalLink size={12} /> Live demo
                  </a>
                )}
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-ink-muted hover:text-ink flex items-center gap-1 font-mono"
                  >
                    <GithubIcon size={12} /> Source
                  </a>
                ) : (
                  <span className="text-xs text-ink-muted font-mono">
                    Private repo
                  </span>
                )}
              </div>
              <Link
                to={`/projects/${project.id}`}
                state={{ category: filter }}
                className="text-xs font-mono quiet-link inline-flex items-center gap-1"
              >
                Details <ArrowRight size={12} />
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
