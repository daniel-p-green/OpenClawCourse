import type { ModuleData } from '../../types/course';

export const module1: ModuleData = {
  id: 'module-1',
  number: 1,
  title: 'What Is OpenClaw?',
  subtitle:
    'Before you install anything, you need a clear mental model of what OpenClaw actually is and why it exists. Without this foundation, every step that follows will feel arbitrary.',
  depthZone: 'Shallows',
  depthMeters: 10,
  estimatedMinutes: 15,
  sections: [
    {
      id: 'section-1-1',
      title: '1.1 — The One-Sentence Explanation',
      content: [
        {
          type: 'paragraph',
          text: 'OpenClaw is a self-hosted AI agent that runs on your own computer (or server) and can chat with you through messaging apps like WhatsApp, Telegram, Discord, Slack, and more — while also being able to take real actions on your system like running commands, managing files, browsing the web, and automating tasks.',
        },
      ],
    },
    {
      id: 'section-1-2',
      title: '1.2 — How Is This Different from ChatGPT or Claude?',
      content: [
        {
          type: 'paragraph',
          text: 'When you use ChatGPT or Claude in a browser, you are chatting with an AI that lives on someone else\'s server. It can talk to you, but it cannot touch your files, run programs on your computer, or message you proactively at 8am to remind you about a meeting. OpenClaw changes that.',
        },
        {
          type: 'comparison',
          headers: ['Feature', 'Cloud AI (ChatGPT/Claude)', 'OpenClaw'],
          rows: [
            { cells: ['Where it runs', "Company's servers", 'Your machine / VPS'] },
            {
              cells: [
                'Chat interface',
                'Web browser',
                'WhatsApp, Telegram, Slack, Discord, iMessage, web, etc.',
              ],
            },
            { cells: ['Can run shell commands', 'No', 'Yes'] },
            { cells: ['Can manage your files', 'No', 'Yes'] },
            {
              cells: [
                'Persistent memory',
                'Limited',
                'Yes — remembers across sessions',
              ],
            },
            {
              cells: [
                'Runs 24/7 proactively',
                'No',
                'Yes (on a VPS or always-on machine)',
              ],
            },
            { cells: ['Your data stays local', 'No', 'Yes'] },
            {
              cells: ['Cost model', 'Subscription', 'Free software + AI API costs'],
            },
          ],
        },
      ],
    },
    {
      id: 'section-1-3',
      title: '1.3 — The Architecture: Brain and Hands',
      content: [
        {
          type: 'paragraph',
          text: 'OpenClaw splits into two conceptual parts. Understanding this will help everything else click:',
        },
        {
          type: 'boldText',
          label: 'The Brain (Reasoning Engine)',
          text: 'This is the large language model (LLM) that thinks, plans, and generates responses. It could be Claude, GPT-4, a local model via Ollama, or any provider you configure. OpenClaw does not include its own AI model — you bring your own via an API key.',
        },
        {
          type: 'boldText',
          label: 'The Hands (Execution Environment)',
          text: 'This is the local Gateway daemon that actually performs actions — running shell commands, reading/writing files, browsing the web, sending messages. The Gateway is the always-on process running on your machine.',
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Think of it this way',
          text: 'OpenClaw is like hiring a remote assistant (the Brain) and giving them a desk in your office with access to your tools (the Hands). The assistant thinks, but the desk is where the work happens.',
        },
      ],
    },
    {
      id: 'section-1-4',
      title: '1.4 — The Data Flow',
      content: [
        {
          type: 'paragraph',
          text: 'Here is the path a message takes when you text your OpenClaw bot on WhatsApp:',
        },
        {
          type: 'numberedSteps',
          steps: [
            {
              number: 1,
              title: 'You send a message',
              description:
                'You type something like "What meetings do I have today?" in WhatsApp.',
            },
            {
              number: 2,
              title: 'The Gateway receives it',
              description:
                'Your OpenClaw Gateway (running on your machine) receives the message through the WhatsApp channel.',
            },
            {
              number: 3,
              title: 'The Brain processes it',
              description:
                'The Gateway sends the message to your configured AI model (e.g., Claude via Anthropic API). The Brain decides what to do.',
            },
            {
              number: 4,
              title: 'The Hands execute',
              description:
                'If the Brain decides it needs to check your calendar, the Gateway runs the appropriate skill/tool on your local machine.',
            },
            {
              number: 5,
              title: 'You get the reply',
              description:
                'The result flows back through the Gateway, to WhatsApp, and appears as a message from your bot.',
            },
          ],
        },
      ],
    },
    {
      id: 'section-1-5',
      title: '1.5 — Key Vocabulary',
      content: [
        {
          type: 'paragraph',
          text: 'You will see these terms throughout the course. Bookmark this section mentally:',
        },
        {
          type: 'vocabulary',
          terms: [
            {
              term: 'Gateway',
              definition:
                'The always-on daemon process that manages connections, sessions, and tool execution.',
            },
            {
              term: 'Channel',
              definition:
                'A messaging platform connection (WhatsApp, Telegram, Slack, Discord, etc.).',
            },
            {
              term: 'Skill',
              definition:
                'A plugin that gives your agent new capabilities (e.g., web search, file management, calendar access).',
            },
            {
              term: 'Workspace',
              definition:
                'The directory where OpenClaw stores its configuration, memory, and skill files (~/.openclaw/).',
            },
            {
              term: 'Agent',
              definition:
                'A configured instance with its own personality, skills, and permissions.',
            },
            {
              term: 'Onboarding',
              definition:
                'The interactive setup wizard that runs after installation.',
            },
            {
              term: 'TUI',
              definition:
                'Text User Interface — the terminal-based interface for managing OpenClaw.',
            },
            {
              term: 'Control UI',
              definition:
                'The web-based dashboard for managing your OpenClaw instance.',
            },
            {
              term: 'DM Policy',
              definition:
                'The rule for who is allowed to message your bot (pairing, allowlist, or open).',
            },
            {
              term: 'ClawHub',
              definition:
                'The public marketplace/registry for community-created skills.',
            },
          ],
        },
      ],
    },
    {
      id: 'section-1-6',
      title: '1.6 — Module 1 Checkpoint',
      content: [
        {
          type: 'callout',
          variant: 'info',
          title: 'Active Recall',
          text: 'Cover the answers below and try to answer from memory before peeking. This retrieval effort is what builds lasting knowledge.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'q1-1',
      question: "What are the two conceptual parts of OpenClaw's architecture?",
      options: [
        { id: 'a', text: 'Frontend and Backend' },
        { id: 'b', text: 'Brain and Hands' },
        { id: 'c', text: 'Client and Server' },
        { id: 'd', text: 'Model and Gateway' },
      ],
      correctAnswer: 'b',
      explanation:
        'The Brain is the LLM that reasons. The Hands are the local Gateway that executes actions.',
    },
    {
      id: 'q1-2',
      question: 'Does OpenClaw include its own AI model?',
      options: [
        { id: 'a', text: 'Yes, it comes with a built-in model' },
        { id: 'b', text: 'No, you bring your own via an API key' },
      ],
      correctAnswer: 'b',
      explanation:
        'OpenClaw is the agent framework. You configure it to use Claude, GPT-4, a local model, or any supported provider.',
    },
    {
      id: 'q1-3',
      question: 'What is the Gateway?',
      options: [
        { id: 'a', text: 'A web browser plugin' },
        { id: 'b', text: 'A cloud API endpoint' },
        {
          id: 'c',
          text: 'The always-on daemon process that manages connections and executes tools',
        },
        { id: 'd', text: 'The AI model itself' },
      ],
      correctAnswer: 'c',
      explanation:
        'The Gateway is the heart of OpenClaw — it runs locally, connects to channels, and coordinates everything.',
    },
  ],
};
