import { SKILLS } from '@/data/skills';
import SkillChip from '../components/SkillChip';

const CATEGORIES = [
  { key: 'language', label: 'Languages', description: 'Core programming & markup' },
  { key: 'frontend', label: 'Frontend', description: 'UI frameworks & styling' },
  { key: 'creative', label: 'Graphics & Motion', description: '3D rendering & animation' },
  { key: 'backend', label: 'Backend & Desktop', description: 'APIs, data sync & runtimes' },
  { key: 'tools', label: 'Tools', description: 'Workflow, build & version control' },
];

export default function Arsenal() {
  const groupedSkills = SKILLS.reduce((acc, skill) => {
    const category = skill.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {});

  return (
    <section
      id="arsenal"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 flex items-center gap-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Technical Arsenal
          </h2>
          <div className="h-px flex-1 bg-[var(--border-subtle)]" />
        </div>

        <p className="mb-12 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
          Core languages, frameworks, graphics APIs, and tooling used across production web apps,
          desktop software, and open-source projects.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => {
            const skillsInCat = groupedSkills[category.key] || [];
            return (
              <div
                key={category.key}
                className="glass-island antigravity-float flex flex-col rounded-2xl p-6"
              >
                <div className="mb-5">
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    {category.label}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                    {category.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2.5">
                  {skillsInCat.map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <li key={skill.name}>
                        <SkillChip>
                          <Icon
                            className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                          <span>{skill.name}</span>
                        </SkillChip>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
