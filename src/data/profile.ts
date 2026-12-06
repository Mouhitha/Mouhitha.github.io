export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location?: string;
  tag?: string;
  summary: string;
  current?: boolean;
}

export interface ProjectItem {
  title: string;
  status: string;
  description: string;
  tags: string[];
  url: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface ThemeOption {
  id: 'obsidian' | 'paper' | 'nordic' | 'stipple';
  label: string;
  swatch: string;
  description: string;
}

export const profile = {
  name: 'Mouhitha',
  role: 'Data Engineer',
  headline: 'Data Engineer at Harman',
  location: 'India · Previously Västerås, Sweden',
  status: 'Building & learning in public',
  bio: "I love figuring out how things work. Right now I'm building small projects to practice. I'm always open to learning from people who've been doing this longer than me.",
  experience: [
    {
      role: 'Data Engineer',
      organization: 'Harman',
      period: 'Present',
      tag: 'Full-time',
      summary:
        'Working with data pipelines, transformations, and understanding how reliable data systems operate at scale.',
      current: true,
    },
    {
      role: 'SWE Intern',
      organization: 'Guidewire',
      period: 'Former',
      tag: 'Internship',
      summary:
        'Built software engineering fundamentals in a production codebase, shipping features and collaborating with experienced engineers.',
    },
    {
      role: 'Exchange Student',
      organization: 'MDU (Mälardalen University)',
      period: 'Exchange',
      location: 'Sweden',
      tag: 'Erasmus+ ICM',
      summary:
        'Completed an Erasmus+ International Credit Mobility exchange semester in Sweden, exploring new systems, cultures, and engineering perspectives.',
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      title: 'Small Practice Builds',
      status: 'Ongoing',
      description:
        'A growing collection of focused experiments—taking apart data tools, scripts, and small utilities to understand how they work under the hood.',
      tags: ['Python', 'SQL', 'Data'],
      url: 'https://github.com/Mouhitha/Mouhitha',
    },
    {
      title: 'This Portfolio',
      status: 'Live',
      description:
        'Built with Astro using zero client-side framework bloat, custom theme presets, and a plain-Markdown Agent view inspired by minimal editorial portfolios.',
      tags: ['Astro', 'CSS', 'Minimal UX'],
      url: 'https://github.com/Mouhitha/Mouhitha',
    },
  ] satisfies ProjectItem[],
  links: [
    {
      label: 'GitHub',
      handle: 'Mouhitha',
      url: 'https://github.com/Mouhitha/Mouhitha',
    },
    {
      label: 'LinkedIn',
      handle: 'mouhitha-arella',
      url: 'https://www.linkedin.com/in/mouhitha-arella',
    },
  ] satisfies SocialLink[],
  colophon: {
    stack: ['Astro (static)', 'Vanilla CSS & JS', 'Zero UI framework bloat'],
    inspiration:
      'Minimal typography-first layout with a human reading view and a clean Markdown view for AI agents.',
  },
  themes: [
    {
      id: 'obsidian',
      label: 'Obsidian',
      swatch: '#0b0b0d',
      description: 'Deep monochrome dark',
    },
    {
      id: 'paper',
      label: 'Paper',
      swatch: '#f7f5f0',
      description: 'Warm editorial light',
    },
    {
      id: 'nordic',
      label: 'Nordic',
      swatch: '#0f172a',
      description: 'Slate blue inspired by Sweden',
    },
    {
      id: 'stipple',
      label: 'Stipple',
      swatch: '#07080c',
      description: 'Dotted canvas with amber accents',
    },
  ] satisfies ThemeOption[],
};

/**
 * Generates a clean, structured Markdown representation of the portfolio
 * for both the interactive "Agent View" toggle and `/llms.txt` / `/agent.md`.
 */
export function buildAgentMarkdown(): string {
  const experienceLines = profile.experience
    .map((item) => {
      const meta = [item.period, item.location, item.tag].filter(Boolean).join(' · ');
      return `- **${item.role}** at **${item.organization}** (${meta})\n  ${item.summary}`;
    })
    .join('\n');

  const projectLines = profile.projects
    .map(
      (proj) =>
        `- **${proj.title}** [${proj.status}] (${proj.tags.join(', ')})\n  ${proj.description}\n  URL: ${proj.url}`
    )
    .join('\n');

  const linkLines = profile.links
    .map((link) => `- **${link.label}:** [${link.handle}](${link.url})`)
    .join('\n');

  return `# ${profile.name}

> ${profile.headline}

${profile.bio}

## Experience
${experienceLines}

## Small Projects & Practice
${projectLines}

## Links
${linkLines}

## Colophon
- Stack: ${profile.colophon.stack.join(', ')}
- Notes: ${profile.colophon.inspiration}
`;
}
