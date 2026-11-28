import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Monitor, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import GlassCard from '../components/common/GlassCard';
import PageHeader from '../components/common/PageHeader';

export default function AboutPage() {
  const { personal, quickTools, education, achievements, highlights, setup } =
    PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <div className="space-y-6">
      <PageHeader
        icon={User}
        kicker="About Me"
        title="Full-stack developer & software engineer"
        description={personal.bio}
      />

      <GlassCard padding="p-0" className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img
              src={personal.aboutAvatar || personal.avatar}
              alt={personal.name}
              className="w-full h-72 sm:h-96 lg:h-full object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7 p-6 space-y-5">
            <div>
              <h2 className="text-sm font-semibold text-title mb-2">
                Personal profile
              </h2>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {personal.philosophy}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('skills')}
                  className={`filter-chip ${activeTab === 'skills' ? 'filter-chip-active' : ''}`}
                >
                  Skills
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('education')}
                  className={`filter-chip ${activeTab === 'education' ? 'filter-chip-active' : ''}`}
                >
                  Education
                </button>
              </div>
              <Link
                to={activeTab === 'skills' ? '/skills' : '/education'}
                className="text-xs font-mono quiet-link"
              >
                {activeTab === 'skills' ? 'View all skills' : 'View education'}
              </Link>
            </div>

            {activeTab === 'skills' ? (
              <div className="space-y-3">
                {quickTools.map((tool) => (
                  <div key={tool.name} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-ink">{tool.name}</span>
                      <span className="font-mono text-ink-muted">
                        {tool.level}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-app overflow-hidden">
                      <div
                        className="h-full rounded-full bg-cta"
                        style={{ width: `${tool.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="space-y-4">
                {education.slice(0, 2).map((edu) => (
                  <li
                    key={edu.id}
                    className="p-3 rounded-xl bg-app border border-line"
                  >
                    <p className="text-sm font-semibold text-title">
                      {edu.degree}
                    </p>
                    <p className="text-xs font-mono text-ink-muted mt-1">
                      {edu.institution} · {edu.period}
                    </p>
                  </li>
                ))}
                <li className="p-3 rounded-xl bg-app border border-line">
                  <p className="text-sm font-semibold text-title">
                    Ongoing Learning
                  </p>
                  <p className="text-xs text-ink-secondary mt-1">
                    Online courses and tutorials to enhance skills
                  </p>
                </li>
              </ul>
            )}
          </div>
        </div>
      </GlassCard>

      {achievements?.length > 0 && (
        <GlassCard className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-title">
            <Award size={16} className="text-ink-muted" />
            Key achievements
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {achievements.map((item) => (
              <li
                key={item}
                className="text-sm text-ink-secondary bg-app border border-line rounded-xl px-3.5 py-2.5"
              >
                {item}
              </li>
            ))}
          </ul>
        </GlassCard>
      )}

      <GlassCard className="space-y-5">
        <h2 className="text-sm font-semibold text-title">Milestones</h2>
        <ol className="relative border-l border-line ml-2 space-y-6">
          {highlights.map((item) => (
            <li key={item.year} className="pl-6">
              <span className="absolute -left-1.5 mt-1.5 w-3 h-3 rounded-full bg-title ring-4 ring-surface" />
              <p className="text-[10px] font-mono text-ink-muted">
                {item.year}
              </p>
              <h3 className="font-semibold text-title">{item.title}</h3>
              <p className="text-sm text-ink-secondary mt-1">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </GlassCard>

      <GlassCard className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-title">
          <Monitor size={16} className="text-ink-muted" />
          Development setup
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries({
            IDE: setup.ide,
            OS: setup.os,
            'Core Stack': setup.stack,
            Workflow: setup.workflow,
            Integrations: setup.integrations,
          }).map(([label, value]) => (
            <div
              key={label}
              className="p-3 rounded-xl bg-app border border-line"
            >
              <dt className="text-[10px] font-mono uppercase tracking-wider text-ink-muted">
                {label}
              </dt>
              <dd className="text-sm text-ink mt-1">{value}</dd>
            </div>
          ))}
        </dl>
      </GlassCard>
    </div>
  );
}
