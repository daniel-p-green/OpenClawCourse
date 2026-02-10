import type { ModuleData } from '../../types/course';

export const module4: ModuleData = {
  id: 'module-4',
  number: 4,
  title: 'Configuration — Understanding openclaw.json',
  subtitle:
    'Now that OpenClaw is running, you need to understand how to configure it. All configuration lives in a single JSON file, and understanding its structure gives you control over everything.',
  depthZone: 'Reef Zone',
  depthMeters: 40,
  estimatedMinutes: 20,
  sections: [
    {
      id: 'section-4-1',
      title: '4.1 — Where Configuration Lives',
      content: [
        {
          type: 'code',
          language: 'text',
          code: '~/.openclaw/openclaw.json',
        },
        {
          type: 'paragraph',
          text: 'This file was created automatically during onboarding. You can edit it in three ways:',
        },
        {
          type: 'orderedList',
          items: [
            'CLI commands: openclaw config set <key> <value> (safest, recommended)',
            'Direct editing: Open the file with any text editor (nano, vim, VS Code)',
            'Environment variables: Override any setting temporarily (e.g., OPENCLAW_GATEWAY_PORT=9000)',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Priority Order',
          text: 'Environment Variables > Config File > Default Values. This means you can temporarily override any config setting via an environment variable without editing the file.',
        },
      ],
    },
    {
      id: 'section-4-2',
      title: '4.2 — The Five Sections of openclaw.json',
      content: [
        {
          type: 'paragraph',
          text: 'Think of the config file as having five logical sections, each controlling a different layer:',
        },
        {
          type: 'table',
          headers: ['Section', 'Controls', 'Example Settings'],
          rows: [
            ['Gateway', 'The entry point and networking', 'Port, tokens, tunnel settings'],
            [
              'Channels',
              'Messaging platform connections',
              'WhatsApp, Telegram, Slack credentials',
            ],
            [
              'Skills',
              'What your agent can do',
              'Enabled skills, API keys for skills',
            ],
            [
              'Providers',
              'The AI model (the Brain)',
              'Which LLM, API key, failover models',
            ],
            [
              'Security',
              'Protection and permissions',
              'DM policy, sandbox, exec permissions',
            ],
          ],
        },
      ],
    },
    {
      id: 'section-4-3',
      title: '4.3 — Essential Settings to Know',
      content: [
        {
          type: 'heading',
          level: 3,
          text: 'Changing Your AI Provider/Model',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'openclaw config set providers.anthropic.apiKey "your-key"\nopenclaw config set agents.defaults.model "anthropic:claude-sonnet-4-5-20250929"',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Changing Your Gateway Port',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'openclaw config set gateway.port 18789',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Setting Your DM Policy',
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Options: pairing (default), allowlist, open, disabled\nopenclaw config set security.dmPolicy "pairing"',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Never use "open" DM policy',
          text: 'The "open" DM policy allows anyone to message your bot and trigger actions on your machine. Only use "pairing" (requires a verification code) or "allowlist" (whitelist of approved contacts).',
        },
      ],
    },
    {
      id: 'section-4-4',
      title: '4.4 — Module 4 Checkpoint',
      content: [],
    },
  ],
  quiz: [
    {
      id: 'q4-1',
      question: 'Where is the main OpenClaw configuration file?',
      options: [
        { id: 'a', text: '/etc/openclaw/config.yaml' },
        { id: 'b', text: '~/.openclaw/openclaw.json' },
        { id: 'c', text: '/usr/local/openclaw.conf' },
        { id: 'd', text: '~/openclaw/settings.ini' },
      ],
      correctAnswer: 'b',
      explanation:
        'All configuration lives in this single JSON file in your home directory.',
    },
    {
      id: 'q4-2',
      question:
        'If you set a value both in the config file and as an environment variable, which wins?',
      options: [
        { id: 'a', text: 'Config file' },
        { id: 'b', text: 'Default values' },
        { id: 'c', text: 'Environment variable' },
        { id: 'd', text: 'Whichever was set first' },
      ],
      correctAnswer: 'c',
      explanation:
        'Priority: Environment Variables > Config File > Defaults.',
    },
  ],
};
