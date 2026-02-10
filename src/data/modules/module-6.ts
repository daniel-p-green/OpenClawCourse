import type { ModuleData } from '../../types/course';

export const module6: ModuleData = {
  id: 'module-6',
  number: 6,
  title: 'Using OpenClaw',
  subtitle: 'Your First Real Conversations',
  depthZone: 'Open Water',
  depthMeters: 60,
  estimatedMinutes: 20,
  sections: [
    {
      id: 'module-6-intro',
      title: 'Introduction',
      content: [
        {
          type: 'paragraph',
          text: 'Now that everything is connected, it is time to actually use your bot. This module teaches you how to interact with OpenClaw naturally and understand what it can do out of the box.',
        },
      ],
    },
    {
      id: 'module-6-section-1',
      title: '6.1 — Basic Conversation',
      content: [
        {
          type: 'paragraph',
          text: 'OpenClaw is conversation-first. You do not need special commands for most things. Just chat naturally:',
        },
        {
          type: 'code',
          language: 'text',
          code: `You: What time is it?
Bot: It's currently 3:42 PM in your timezone.

You: Remind me to call the dentist tomorrow at 9am.
Bot: Got it! I'll remind you tomorrow at 9:00 AM.

You: Summarize the latest news about AI.
Bot: [Uses web search skill to fetch and summarize news]`,
        },
      ],
    },
    {
      id: 'module-6-section-2',
      title: '6.2 — Slash Commands',
      content: [
        {
          type: 'paragraph',
          text: 'In addition to natural language, OpenClaw supports slash commands for quick actions:',
        },
        {
          type: 'table',
          headers: ['Command', 'What It Does'],
          rows: [
            ['/status', 'Shows session info: model, token count, cost'],
            ['/model', 'Change or view the current AI model'],
            ['/skills', 'List installed skills'],
            ['/help', 'Show available commands'],
            ['/reset', 'Clear the current session/context'],
            ['/memory', "View or manage the bot's persistent memory"],
          ],
        },
      ],
    },
    {
      id: 'module-6-section-3',
      title: '6.3 — Persistent Memory',
      content: [
        {
          type: 'paragraph',
          text: 'Unlike cloud chatbots, OpenClaw remembers things across sessions. If you tell it your name, your preferences, or important dates, it will recall them in future conversations. This memory is stored locally in your workspace directory.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Try it',
          text: 'Tell your bot: "My favorite color is blue and my dog\'s name is Max." Then close the session, start a new one, and ask: "What is my dog\'s name?" It should remember.',
        },
      ],
    },
    {
      id: 'module-6-section-4',
      title: '6.4 — The Control UI (Web Dashboard)',
      content: [
        {
          type: 'paragraph',
          text: 'In addition to the TUI (terminal) and messaging apps, OpenClaw has a browser-based dashboard:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'openclaw dashboard',
        },
        {
          type: 'paragraph',
          text: 'This opens a web interface where you can chat with the bot, manage configuration, view logs, install skills, and monitor sessions. You access it via localhost (e.g., http://localhost:18789) using your Gateway token for authentication.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'module-6-q1',
      question: 'Does OpenClaw retain memory across sessions?',
      options: [
        { id: 'a', text: 'No, it forgets everything' },
        { id: 'b', text: 'Yes, it has persistent memory stored locally' },
        { id: 'c', text: 'Only if you pay for a premium tier' },
      ],
      correctAnswer: 'b',
      explanation:
        "Persistent memory is one of OpenClaw's key differentiators. It's stored in ~/.openclaw/.",
    },
    {
      id: 'module-6-q2',
      question:
        'What slash command shows your current model and token usage?',
      options: [
        { id: 'a', text: '/info' },
        { id: 'b', text: '/status' },
        { id: 'c', text: '/model' },
        { id: 'd', text: '/usage' },
      ],
      correctAnswer: 'b',
      explanation:
        '/status gives you a compact overview of model, tokens, and cost for the current session.',
    },
  ],
};
