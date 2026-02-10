import type { ModuleData } from '../../types/course';

export const module3: ModuleData = {
  id: 'module-3',
  number: 3,
  title: 'Installation — Getting OpenClaw on Your Machine',
  subtitle:
    'This is the hands-on module. Follow every step exactly. If anything goes wrong, the troubleshooting section at the end of this module will help.',
  depthZone: 'Reef Zone',
  depthMeters: 30,
  estimatedMinutes: 25,
  sections: [
    {
      id: 'section-3-1',
      title: '3.1 — Opening Your Terminal',
      content: [
        {
          type: 'boldText',
          label: 'macOS',
          text: 'Press Cmd + Space, type "Terminal", press Enter.',
        },
        {
          type: 'boldText',
          label: 'Linux',
          text: 'Press Ctrl + Alt + T (on most distributions).',
        },
        {
          type: 'boldText',
          label: 'Windows (WSL2)',
          text: 'Open the Ubuntu app from your Start Menu.',
        },
      ],
    },
    {
      id: 'section-3-2',
      title: '3.2 — Running the Installer',
      content: [
        {
          type: 'paragraph',
          text: 'Copy and paste this single command into your terminal and press Enter:',
        },
        {
          type: 'heading',
          level: 4,
          text: 'macOS / Linux / WSL2',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'curl -fsSL https://openclaw.ai/install.sh | bash',
        },
        {
          type: 'heading',
          level: 4,
          text: 'Windows (PowerShell, without WSL2)',
        },
        {
          type: 'code',
          language: 'powershell',
          code: 'iwr -useb https://openclaw.ai/install.ps1 | iex',
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'What is happening behind the scenes?',
          text: 'This command downloads the OpenClaw installer script and runs it. The script: (1) checks if Node.js 22+ is installed and installs it if missing, (2) installs the OpenClaw CLI globally via npm, and (3) launches the onboarding wizard.',
        },
        {
          type: 'paragraph',
          text: 'You will see progress output in your terminal. When it finishes, it will say "Installation Complete" and automatically launch the onboarding wizard.',
        },
      ],
    },
    {
      id: 'section-3-3',
      title: '3.3 — The Onboarding Wizard',
      content: [
        {
          type: 'paragraph',
          text: 'The onboarding wizard is an interactive terminal UI (TUI) that guides you through first-time setup. Here is what to expect at each step:',
        },
        {
          type: 'numberedSteps',
          steps: [
            {
              number: 1,
              title: 'Quick Start',
              description:
                'When prompted, select "Quick Start". This configures safe defaults and is recommended for beginners.',
            },
            {
              number: 2,
              title: 'Choose Your AI Provider',
              description:
                'Select your provider (e.g., Anthropic for Claude). When prompted, paste the API key you saved in Module 2.',
            },
            {
              number: 3,
              title: 'Connect a Chat Channel',
              description:
                'Select your messaging platform (e.g., Telegram). If you chose Telegram, paste the Bot Token from BotFather. If you chose WhatsApp, scan the QR code that appears with your phone.',
            },
            {
              number: 4,
              title: 'Set Up Skills',
              description:
                'When asked to configure skills, select Yes. For the node package manager, choose npm. Then select "Skip for now" when asked which skills to install — we will add them later.',
            },
            {
              number: 5,
              title: 'API Keys for Optional Services',
              description:
                'You may be asked for additional API keys (e.g., Brave Search API). You can say No and add these later.',
            },
            {
              number: 6,
              title: 'Choose Your Interface',
              description:
                'Select TUI (terminal interface) for now. You can switch to the web-based Control UI later.',
            },
            {
              number: 7,
              title: 'Hatch Your Bot',
              description:
                'Select "Hatch" when prompted. The wizard will ask you to name your bot and specify how the bot should address you. Fill these in.',
            },
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Congratulations!',
          text: 'If you see a chat prompt in your terminal, OpenClaw is running. Try typing "Hello!" and pressing Enter. Your bot should respond.',
        },
      ],
    },
    {
      id: 'section-3-4',
      title: '3.4 — Verifying the Installation',
      content: [
        {
          type: 'paragraph',
          text: 'Open a new terminal window (keep the first one running) and run these health check commands:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'openclaw doctor         # Checks for configuration issues\nopenclaw status         # Shows gateway status\nopenclaw dashboard      # Opens the web-based Control UI',
        },
        {
          type: 'paragraph',
          text: 'If openclaw doctor reports no errors, you are in great shape.',
        },
      ],
    },
    {
      id: 'section-3-5',
      title: '3.5 — Troubleshooting Common Problems',
      content: [
        {
          type: 'heading',
          level: 3,
          text: '"openclaw: command not found"',
        },
        {
          type: 'paragraph',
          text: "This means your terminal cannot find the OpenClaw binary. The fix is to add npm's global bin directory to your PATH:",
        },
        {
          type: 'code',
          language: 'bash',
          code: '# Find where npm installs global packages:\nnpm prefix -g\n\n# Add it to your shell config (for zsh, the macOS default):\necho \'export PATH="$(npm prefix -g)/bin:$PATH"\' >> ~/.zshrc\nsource ~/.zshrc',
        },
        {
          type: 'heading',
          level: 3,
          text: '"sharp" build errors on macOS',
        },
        {
          type: 'paragraph',
          text: "If you have Homebrew's libvips installed, sharp (an image processing dependency) can conflict. Fix it with:",
        },
        {
          type: 'code',
          language: 'bash',
          code: 'SHARP_IGNORE_GLOBAL_LIBVIPS=1 npm install -g openclaw@latest',
        },
        {
          type: 'heading',
          level: 3,
          text: 'Gateway not responding / "0 tokens used"',
        },
        {
          type: 'paragraph',
          text: 'Your API key may be incorrect or expired. Re-enter it:',
        },
        {
          type: 'code',
          language: 'bash',
          code: 'openclaw config set providers.anthropic.apiKey "sk-ant-your-key-here"',
        },
      ],
    },
    {
      id: 'section-3-6',
      title: '3.6 — Module 3 Checkpoint',
      content: [],
    },
  ],
  quiz: [
    {
      id: 'q3-1',
      question: 'What does the installer script handle automatically?',
      options: [
        { id: 'a', text: 'Only installing Node.js' },
        {
          id: 'b',
          text: 'Node detection, CLI installation, and launching onboarding',
        },
        { id: 'c', text: 'Only downloading the source code' },
        { id: 'd', text: 'Setting up your messaging channel' },
      ],
      correctAnswer: 'b',
      explanation:
        'The installer is a one-step process that handles all three.',
    },
    {
      id: 'q3-2',
      question: 'What command checks if OpenClaw is healthy?',
      options: [
        { id: 'a', text: 'openclaw check' },
        { id: 'b', text: 'openclaw test' },
        { id: 'c', text: 'openclaw doctor' },
        { id: 'd', text: 'openclaw verify' },
      ],
      correctAnswer: 'c',
      explanation:
        'openclaw doctor is your go-to diagnostic command. Run it whenever something feels off.',
    },
  ],
};
