import type { ModuleData } from '../../types/course';

export const module2: ModuleData = {
  id: 'module-2',
  number: 2,
  title: 'Prerequisites — What You Need Before You Start',
  subtitle:
    'This module ensures you have everything ready before installation. Skipping this causes 90% of beginner frustration.',
  depthZone: 'Shallows',
  depthMeters: 20,
  estimatedMinutes: 20,
  sections: [
    {
      id: 'section-2-1',
      title: '2.1 — Choosing Where to Run OpenClaw',
      content: [
        {
          type: 'paragraph',
          text: 'This is the single most important decision. You have two main options:',
        },
        {
          type: 'comparison',
          headers: ['Local Machine (Your Laptop/Desktop)', 'VPS (Virtual Private Server)'],
          rows: [
            {
              cells: [
                'Good for experimenting and learning',
                'Good for always-on, real-world usage',
              ],
            },
            {
              cells: [
                'Bot stops when your laptop sleeps/closes',
                'Runs 24/7 even when your laptop is off',
              ],
            },
            {
              cells: [
                'Free (beyond API costs)',
                '$5\u201320/month for a basic VPS',
              ],
            },
            {
              cells: [
                'Easier to set up',
                'Requires SSH and basic server knowledge',
              ],
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Recommendation for this course',
          text: 'Start on your local machine. You can always move to a VPS later. Learning the fundamentals is easier when the bot is right in front of you.',
        },
      ],
    },
    {
      id: 'section-2-2',
      title: '2.2 — System Requirements',
      content: [
        {
          type: 'unorderedList',
          items: [
            'macOS, Linux, or Windows (with WSL2)',
            'Node.js version 22 or newer (the installer can install this for you)',
            'At least 2 GB of RAM (4 GB recommended)',
            'A terminal application (Terminal on Mac, any Linux terminal, or Windows Terminal with WSL2)',
            'An AI provider API key (you will get this during setup)',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Windows Users',
          text: 'OpenClaw strongly recommends running under WSL2 (Windows Subsystem for Linux). If you are on Windows, you should install WSL2 first. Open PowerShell as Admin and run: wsl --install. Then restart your computer and open the Ubuntu terminal app.',
        },
      ],
    },
    {
      id: 'section-2-3',
      title: '2.3 — Getting Your AI Provider API Key',
      content: [
        {
          type: 'paragraph',
          text: 'OpenClaw needs an LLM to be the "Brain." You need an API key from at least one provider. Here are the most common options:',
        },
        {
          type: 'boldText',
          label: 'Anthropic (Claude) — Recommended',
          text: 'Go to console.anthropic.com, create an account, add billing information, then go to API Keys and create a new key. Copy and save it somewhere secure.',
        },
        {
          type: 'boldText',
          label: 'OpenAI (GPT-4)',
          text: 'Go to platform.openai.com, create an account, add billing, then go to API Keys and generate one.',
        },
        {
          type: 'boldText',
          label: 'Local Models (Ollama/LM Studio)',
          text: 'Free and private. You run the model on your own machine. Requires more RAM (16 GB+) and technical setup. We will not cover this in detail, but it is a valid option.',
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Protect your API key',
          text: 'Your API key is like a password that lets anyone spend money on your account. Never share it publicly, never paste it into a chat message, and never commit it to a code repository.',
        },
      ],
    },
    {
      id: 'section-2-4',
      title: '2.4 — Getting a Messaging Platform Ready',
      content: [
        {
          type: 'paragraph',
          text: 'You will connect at least one messaging channel during setup. The easiest option is Telegram:',
        },
        {
          type: 'orderedList',
          items: [
            'Install the Telegram app on your phone if you do not already have it.',
            'Open Telegram and search for @BotFather.',
            'Send the command /newbot to BotFather.',
            'Follow the prompts: give your bot a display name (e.g., "My OpenClaw") and a username (must end in _bot, e.g., "my_openclaw_bot").',
            'BotFather will give you a Bot Token. Save this — you will paste it during OpenClaw onboarding.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Alternative: WhatsApp',
          text: 'If you prefer WhatsApp, you do not need a separate token. During onboarding, OpenClaw will show you a QR code to scan with your phone, just like WhatsApp Web.',
        },
      ],
    },
    {
      id: 'section-2-5',
      title: '2.5 — Module 2 Checkpoint',
      content: [],
    },
  ],
  quiz: [
    {
      id: 'q2-1',
      question: 'What is the minimum Node.js version required?',
      options: [
        { id: 'a', text: 'Node 16' },
        { id: 'b', text: 'Node 18' },
        { id: 'c', text: 'Node 22' },
        { id: 'd', text: 'Node 20' },
      ],
      correctAnswer: 'c',
      explanation:
        "OpenClaw requires Node 22+. The installer will install it for you if you don't have it.",
    },
    {
      id: 'q2-2',
      question: 'What should Windows users do before installing OpenClaw?',
      options: [
        { id: 'a', text: 'Nothing special' },
        { id: 'b', text: 'Install WSL2' },
        { id: 'c', text: 'Install Docker' },
        { id: 'd', text: 'Switch to macOS' },
      ],
      correctAnswer: 'b',
      explanation:
        'OpenClaw strongly recommends WSL2 on Windows. Run wsl --install in PowerShell as Admin.',
    },
  ],
};
