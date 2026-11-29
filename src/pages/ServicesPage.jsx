import {
  Bot,
  Code2,
  Database,
  Layers,
  Monitor,
  Network,
  Palette,
  PenTool,
  Server,
  Share2,
  TrendingUp,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import GlassCard from '../components/common/GlassCard';
import PageHeader from '../components/common/PageHeader';

const icons = {
  Bot,
  Code2,
  Database,
  Monitor,
  Network,
  Palette,
  PenTool,
  Server,
  Share2,
  TrendingUp,
};

export default function ServicesPage() {
  const { services } = PORTFOLIO_DATA;

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Layers}
        kicker="Services & Offerings"
        title="Solutions & services"
        description="From backend systems, frontend apps, and third-party API integrations to enterprise LIMS, ERP/POS, AI solutions, and digital growth."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => {
          const Icon = icons[service.icon] || Layers;
          return (
            <GlassCard key={service.id} hover className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-xl bg-app text-ink border border-line">
                  <Icon size={20} />
                </span>
                <h3 className="text-lg font-bold text-title">
                  {service.title}
                </h3>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {service.description}
              </p>
              {service.deliverables?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {service.deliverables.map((item) => (
                    <Badge key={item} variant="tech">
                      {item}
                    </Badge>
                  ))}
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>

      <GlassCard className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-sm text-ink-secondary">
          Ready to start a project? Share your idea, scope, and timeline.
        </p>
        <Button to="/contact">Connect with me</Button>
      </GlassCard>
    </div>
  );
}
