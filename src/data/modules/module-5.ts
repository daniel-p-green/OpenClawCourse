import type { ModuleData } from '../../types/course';

export const module5: ModuleData = {
  id: 'module-5',
  number: 5,
  title: 'Channels',
  subtitle: 'Connecting Your Messaging Platforms',
  depthZone: 'Open Water',
  depthMeters: 50,
  estimatedMinutes: 20,
  sections: [
    {
      id: 'module-5-intro',
      title: 'Introduction',
      content: [
        {
          type: 'paragraph',
          text: "One of OpenClaw's superpowers is that it supports an enormous range of messaging platforms. In this module, you will learn how to connect and manage them.",
        },
      ],
    },
    {
      id: 'module-5-section-1',
      title: '5.1 — Supported Channels',
      content: [
        {
          type: 'paragraph',
          text: 'OpenClaw supports the following platforms out of the box: WhatsApp, Telegram, Slack, Discord, Google Chat, Signal, iMessage (via BlueBubbles), Microsoft Teams, Matrix, WebChat, and more.',
        },
      ],
    },
    {
      id: 'module-5-section-2',
      title: '5.2 — Setting Up Telegram (Step-by-Step)',
      content: [
        {
          type: 'paragraph',
          text: 'If you did not connect Telegram during onboarding, here is how to do it now:',
        },
        {
          type: 'numberedSteps',
          steps: [
            {
              number: 1,
              title: 'Get your Bot Token',
              description:
                'If you do not already have one, message @BotFather on Telegram, send /newbot, and follow the prompts. Save the token.',
            },
            {
              number: 2,
              title: 'Configure OpenClaw',
              description:
                'Run the following command, replacing the placeholder with your actual token: openclaw config set channels.telegram.botToken "YOUR_BOT_TOKEN_HERE"',
            },
            {
              number: 3,
              title: 'Restart the Gateway',
              description:
                'For the change to take effect: openclaw gateway restart',
            },
            {
              number: 4,
              title: 'Message your bot',
              description:
                'Open Telegram, find your bot by username, and send it a message. It should respond!',
            },
            {
              number: 5,
              title: 'Approve yourself',
              description:
                'If your DM policy is set to "pairing," the bot will ask for a pairing code. You will see the code in your terminal or Control UI. Send it back to the bot to verify.',
            },
          ],
        },
      ],
    },
    {
      id: 'module-5-section-3',
      title: '5.3 — Setting Up WhatsApp (Step-by-Step)',
      content: [
        {
          type: 'paragraph',
          text: 'WhatsApp uses a QR-code-based pairing, similar to WhatsApp Web:',
        },
        {
          type: 'numberedSteps',
          steps: [
            {
              number: 1,
              title: 'Run the setup command',
              description: 'Run: openclaw channel whatsapp setup',
            },
            {
              number: 2,
              title: 'View the QR code',
              description: 'A QR code will appear in your terminal.',
            },
            {
              number: 3,
              title: 'Open WhatsApp on your phone',
              description:
                'Go to Settings > Linked Devices > Link a Device.',
            },
            {
              number: 4,
              title: 'Scan the QR code',
              description: "Scan the QR code with your phone's camera.",
            },
            {
              number: 5,
              title: 'Test the connection',
              description:
                'The connection is established. Send yourself a message to test.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'WhatsApp sessions expire',
          text: "If your Gateway restarts or your phone disconnects, you may need to re-scan the QR code. This is a limitation of WhatsApp's linking system, not an OpenClaw bug.",
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'module-5-q1',
      question: 'How does WhatsApp authentication work with OpenClaw?',
      options: [
        { id: 'a', text: 'You paste an API token' },
        { id: 'b', text: 'You scan a QR code, like WhatsApp Web' },
        { id: 'c', text: 'You enter your phone number and password' },
        { id: 'd', text: 'It uses OAuth' },
      ],
      correctAnswer: 'b',
      explanation:
        'WhatsApp uses the same QR-code linking mechanism as WhatsApp Web.',
    },
  ],
};
