import type { ModuleData } from '../../types/course';

export const module7: ModuleData = {
  id: 'module-7',
  number: 7,
  title: 'Skills',
  subtitle: 'Extending What Your Agent Can Do',
  depthZone: 'Deep Sea',
  depthMeters: 80,
  estimatedMinutes: 25,
  sections: [
    {
      id: 'module-7-intro',
      title: 'Introduction',
      content: [
        {
          type: 'paragraph',
          text: 'Skills are what transform OpenClaw from a simple chatbot into a powerful personal agent. This module teaches you how to find, install, evaluate, and manage skills.',
        },
      ],
    },
    {
      id: 'module-7-section-1',
      title: '7.1 — What Is a Skill?',
      content: [
        {
          type: 'paragraph',
          text: 'A skill is a small plugin package that gives your agent a new capability. Each skill is built around a SKILL.md file (a set of instructions the agent reads) and may include scripts or configuration. Think of skills as apps for your AI agent.',
        },
        {
          type: 'paragraph',
          text: 'OpenClaw comes with over 50 bundled skills. Additional skills can be installed from ClawHub, the community marketplace.',
        },
      ],
    },
    {
      id: 'module-7-section-2',
      title: '7.2 — Three Types of Skills',
      content: [
        {
          type: 'table',
          headers: ['Type', 'Description', 'Example'],
          rows: [
            [
              'Bundled',
              'Pre-installed with OpenClaw',
              'File management, shell access, web browsing',
            ],
            [
              'Managed',
              'Official skills from ClawHub',
              'Google Calendar, email, image generation',
            ],
            [
              'Workspace',
              'Custom skills you create yourself',
              'Your own automation workflows',
            ],
          ],
        },
      ],
    },
    {
      id: 'module-7-section-3',
      title: '7.3 — Installing Skills from ClawHub',
      content: [
        {
          type: 'paragraph',
          text: 'You can install skills via the Control UI (web dashboard) or via the command line:',
        },
        {
          type: 'code',
          language: 'bash',
          code: `# Sync all available skills from ClawHub
clawhub sync --all

# Skills are installed into your workspace/skills/ directory
# OpenClaw detects them on the next new session`,
        },
        {
          type: 'paragraph',
          text: 'In the web dashboard, navigate to the Skills section, search for what you want, and click Install.',
        },
      ],
    },
    {
      id: 'module-7-section-4',
      title: '7.4 — Critical Security Warning About Skills',
      content: [
        {
          type: 'callout',
          variant: 'warning',
          title: 'TREAT SKILLS LIKE CODE YOU ARE RUNNING ON YOUR COMPUTER',
          text: 'Because that is exactly what they are. A skill can execute shell commands, read your files, and make network requests. In February 2026, VirusTotal reported that hundreds of malicious skills were found on ClawHub \u2014 disguised as helpful tools but containing backdoors, info-stealers, and droppers. Before installing any community skill: (1) read the SKILL.md file, (2) check the author\'s reputation, (3) prefer official/bundled skills, and (4) run untrusted skills in a sandbox.',
        },
      ],
    },
    {
      id: 'module-7-section-5',
      title: '7.5 — Enabling Web Search',
      content: [
        {
          type: 'paragraph',
          text: 'Web search is one of the most useful capabilities. To enable it, you need a Brave Search API key:',
        },
        {
          type: 'numberedSteps',
          steps: [
            {
              number: 1,
              title: 'Create a Brave Search account',
              description:
                'Go to brave.com/search/api and create a free account.',
            },
            {
              number: 2,
              title: 'Generate an API key',
              description: 'Generate an API key from your Brave Search dashboard.',
            },
            {
              number: 3,
              title: 'Configure the key',
              description:
                'Tell your bot: "Here is my Brave Search API key: [your-key]" or set it via config.',
            },
          ],
        },
        {
          type: 'code',
          language: 'bash',
          code: 'openclaw config set skills.entries.web-search.apiKey "your-brave-key"',
        },
        {
          type: 'paragraph',
          text: 'Now you can ask your bot things like "What is the weather in Tokyo?" or "Find me the best-reviewed Italian restaurant near me."',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'module-7-q1',
      question:
        'Why should you be careful about installing community skills?',
      options: [
        { id: 'a', text: 'They cost money' },
        { id: 'b', text: 'They are slow' },
        {
          id: 'c',
          text: 'They run as code on your machine and can be malicious',
        },
        { id: 'd', text: 'They only work on macOS' },
      ],
      correctAnswer: 'c',
      explanation:
        'Skills have real system access. Malicious skills have been found in the wild. Always review before installing.',
    },
  ],
};
