import { CategoryData, Stats } from './types';

export const STATS: Stats[] = [
  { count: "100+", label: "AI Tools" },
  { count: "8", label: "Categories" },
  { count: "50M+", label: "Monthly Users" },
  { count: "Daily", label: "Updates" },
];

export const CATEGORIES_DATA: CategoryData[] = [
  {
    id: 'conversational',
    title: 'Conversational AI & LLMs',
    icon: '💬',
    tools: [
      {
        name: 'ChatGPT',
        logo: 'C',
        description: 'Industry-leading conversational AI with 100M+ users. GPT-4 powered assistant for writing, coding, and analysis.',
        category: 'Conversational AI & LLMs',
        tags: ['Conversation', 'Writing'],
        featuredBadge: '⭐ Top Traffic',
        url: 'https://chatgpt.com/'
      },
      {
        name: 'Claude',
        logo: 'C',
        description: "Anthropic's advanced AI with 200K context window. Excels at long-form analysis, coding, and nuanced conversations.",
        category: 'Conversational AI & LLMs',
        tags: ['Long Context', 'Analysis'],
        featuredBadge: '⭐ Top Traffic',
        url: 'https://claude.ai/new'
      },
      {
        name: 'Google Gemini',
        logo: 'G',
        description: 'Multimodal AI from Google with real-time web access. Integrates with Google Workspace for productivity.',
        category: 'Conversational AI & LLMs',
        tags: ['Multimodal', 'Real-time'],
        featuredBadge: '⭐ Top Traffic',
        url: 'https://gemini.google.com/app'
      },
      {
        name: 'DeepSeek',
        logo: 'D',
        description: 'Open-source LLM alternative with competitive performance. Cost-effective solution for developers and researchers.',
        category: 'Conversational AI & LLMs',
        tags: ['Open Source', 'Developer'],
        url: 'https://chat.deepseek.com/'
      },
      {
        name: 'Perplexity',
        logo: 'P',
        description: 'AI-powered search engine with cited sources. Combines conversational interface with accurate research capabilities.',
        category: 'Conversational AI & LLMs',
        tags: ['Search', 'Research'],
        featuredBadge: '⭐ Rising Star',
        url: 'https://www.perplexity.ai/'
      },
      {
        name: 'Poe',
        logo: 'P',
        description: 'Multi-model platform by Quora. Access multiple AI models in one interface with customizable bots.',
        category: 'Conversational AI & LLMs',
        tags: ['Multi-Model', 'Bot Builder'],
        url: 'https://poe.com/'
      }
    ]
  },
  {
    id: 'image',
    title: 'Image Generation & Editing',
    icon: '🎨',
    tools: [
      {
        name: 'Leonardo AI',
        logo: 'L',
        description: 'Professional AI image generation with game assets and consistent character creation. 5M+ monthly users.',
        category: 'Image Generation & Editing',
        tags: ['Game Assets', 'Characters'],
        featuredBadge: '⭐ High Traffic',
        url: 'https://leonardo.ai/'
      },
      {
        name: 'Ideogram',
        logo: 'I',
        description: 'Text-to-image AI with superior typography rendering. Create logos, posters, and marketing materials.',
        category: 'Image Generation & Editing',
        tags: ['Typography', 'Marketing'],
        featuredBadge: '⭐ High Traffic',
        url: 'https://ideogram.ai/t/explore'
      },
      {
        name: 'Krea AI',
        logo: 'K',
        description: 'Real-time AI image generation with instant previews. Perfect for rapid prototyping and iteration.',
        category: 'Image Generation & Editing',
        tags: ['Real-time', 'Prototyping'],
        url: 'https://www.krea.ai/home'
      },
      {
        name: 'NightCafe',
        logo: 'N',
        description: 'Community-driven AI art platform with multiple models. Daily challenges and social sharing features.',
        category: 'Image Generation & Editing',
        tags: ['Community', 'Multi-Model'],
        url: 'https://creator.nightcafe.studio/my-creations'
      },
      {
        name: 'Google ImageFX',
        logo: 'G',
        description: "Google's Imagen 2 powered generator. Clean interface with safety filters and commercial usage rights.",
        category: 'Image Generation & Editing',
        tags: ['Safe', 'Commercial'],
        url: 'https://labs.google/fx/tools/image-fx'
      }
    ]
  },
  {
    id: 'code',
    title: 'Code Generation & Development',
    icon: '⚡',
    tools: [
      {
        name: 'Bolt.new',
        logo: 'B',
        description: 'Full-stack app generation from prompts. Deploy React, Vue, or Node.js apps in minutes with 300% traffic growth.',
        category: 'Code Generation & Development',
        tags: ['Full-stack', 'Deploy'],
        featuredBadge: '⭐ Rising Star',
        url: 'https://bolt.new/'
      },
      {
        name: 'v0 by Vercel',
        logo: 'V',
        description: 'Generate UI components with Shadcn and Tailwind. Instant code-to-preview with production-ready exports.',
        category: 'Code Generation & Development',
        tags: ['UI Components', 'React'],
        featuredBadge: '⭐ Rising Star',
        url: 'https://v0.dev/'
      },
      {
        name: 'Lovable',
        logo: 'L',
        description: 'AI-powered app builder with natural language. Create full applications without writing code.',
        category: 'Code Generation & Development',
        tags: ['No-code', 'Full Apps'],
        url: 'https://lovable.dev/'
      },
      {
        name: 'CerebrasCoder',
        logo: 'C',
        description: 'Fast code generation with Cerebras hardware acceleration. Optimized for large codebases.',
        category: 'Code Generation & Development',
        tags: ['Fast', 'Enterprise'],
        url: 'https://cerebrascoder.com/'
      },
      {
        name: 'Llama Coder',
        logo: 'L',
        description: 'Open-source code generation using Llama models. Privacy-focused local development tool.',
        category: 'Code Generation & Development',
        tags: ['Open Source', 'Local'],
        url: 'https://llamacoder.together.ai/'
      }
    ]
  },
  {
    id: 'seo',
    title: 'SEO & Marketing Optimization',
    icon: '📊',
    tools: [
      {
        name: 'Ahrefs Free Tools',
        logo: 'A',
        description: 'Industry-standard SEO toolkit with free utilities. Backlink checker, keyword research, and site audit capabilities.',
        category: 'SEO & Marketing Optimization',
        tags: ['Backlinks', 'Keywords'],
        featuredBadge: '⭐ SEO Leader',
        url: 'https://ahrefs.com/free-seo-tools?utm_source=toolbar'
      },
      {
        name: 'AITDK',
        logo: 'A',
        description: 'Free AI-powered SEO generator suite. Create meta tags, content briefs, and schema markup automatically.',
        category: 'SEO & Marketing Optimization',
        tags: ['Meta Tags', 'Free'],
        url: 'https://aitdk.com/'
      },
      {
        name: 'Marketing Miner',
        logo: 'M',
        description: 'Bulk SEO data analysis tool. Process thousands of URLs for technical audits and competitive research.',
        category: 'SEO & Marketing Optimization',
        tags: ['Bulk Analysis', 'Technical SEO'],
        url: 'https://www.marketingminer.com/en/features/bulk-data-analysis'
      },
      {
        name: 'PromptPerfect',
        logo: 'P',
        description: 'Optimize AI prompts for better outputs. Test and refine prompts across multiple models simultaneously.',
        category: 'SEO & Marketing Optimization',
        tags: ['Prompt Engineering', 'Multi-Model'],
        url: 'https://promptperfect.jina.ai/agents?environment=TcwWCy5ucbxI9Tyt5HqK'
      }
    ]
  },
  {
    id: 'automation',
    title: 'AI Agents & Automation',
    icon: '🤖',
    tools: [
      {
        name: 'Flowise',
        logo: 'F',
        description: 'Open-source LangChain visual builder. Create AI workflows with drag-and-drop interface.',
        category: 'AI Agents & Automation',
        tags: ['Open Source', 'No-code', 'LangChain'],
        url: 'https://cloud.flowiseai.com/'
      },
      {
        name: 'Activepieces',
        logo: 'A',
        description: 'No-code automation platform with AI integrations. Build complex workflows connecting 100+ services.',
        category: 'AI Agents & Automation',
        tags: ['Automation', 'Integrations'],
        url: 'https://cloud.activepieces.com/projects/UbPUxiYEaAOWgLyL3oESM/flows?cursor=&limit=10'
      },
      {
        name: 'n8n',
        logo: 'N',
        description: 'Self-hosted workflow automation. Fair-code alternative to Zapier with AI node support.',
        category: 'AI Agents & Automation',
        tags: ['Self-hosted', 'Fair-code'],
        url: 'https://chinamentor.app.n8n.cloud/home/workflows'
      },
      {
        name: 'Google AI Studio',
        logo: 'G',
        description: 'Gemini API playground and prompt tuning. Free tier for developers building AI agents.',
        category: 'AI Agents & Automation',
        tags: ['API', 'Free Tier'],
        url: 'https://aistudio.google.com/apps?source=user'
      }
    ]
  },
  {
    id: 'media',
    title: 'Media Creation & Editing',
    icon: '🎬',
    tools: [
      {
        name: 'PlayHT',
        logo: 'P',
        description: 'Ultra-realistic AI voice generation. 300+ voices in 142 languages with commercial licensing.',
        category: 'Media Creation & Editing',
        tags: ['Text-to-Speech', 'Commercial'],
        featuredBadge: '⭐ Voice Leader',
        url: 'https://play.ht/studio/api-access'
      },
      {
        name: 'Speechma',
        logo: 'S',
        description: 'Free unlimited text-to-speech with multiple voices. No watermarks or usage limits.',
        category: 'Media Creation & Editing',
        tags: ['Free', 'Unlimited'],
        url: 'https://speechma.com/'
      },
      {
        name: 'Tella',
        logo: 'T',
        description: 'Website screenshot to video generator. Create demo videos and social content automatically.',
        category: 'Media Creation & Editing',
        tags: ['Video', 'Screenshots'],
        url: 'https://www.tella.com/tools/website-screenshot-video'
      },
      {
        name: 'BrandBird',
        logo: 'B',
        description: 'Social media graphics generator. Create Instagram posts, tweet animations, and marketing visuals.',
        category: 'Media Creation & Editing',
        tags: ['Social Media', 'Marketing'],
        url: 'https://www.brandbird.app/tools/instagram-post-generator'
      }
    ]
  },
  {
    id: 'utility',
    title: 'Productivity & Utilities',
    icon: '🛠️',
    tools: [
      {
        name: 'NotebookLM',
        logo: 'N',
        description: "Google's AI research assistant. Upload documents and chat with your sources using Gemini.",
        category: 'Productivity & Utilities',
        tags: ['Research', 'Documents'],
        url: 'https://notebooklm.google.com/?_gl=1*18t5pvv*_ga*NDcxNDkzMzM1LjE3NDE0NDQ0Nzg.*_ga_W0LDH41ZCB*MTc0MTQ0NDQ3OC4xLjEuMTc0MTQ0NDQ3OC42MC4wLjA.&original_referer=https:%2F%2Fnotebooklm.google%23&pli=1'
      },
      {
        name: 'Gradio',
        logo: 'G',
        description: 'Build and share ML demos instantly. Create interfaces for models with Python in minutes.',
        category: 'Productivity & Utilities',
        tags: ['ML Demos', 'Python'],
        url: 'https://www.gradio.app/'
      },
      {
        name: 'HuggingFace Spaces',
        logo: 'H',
        description: 'Host and discover ML applications. Access thousands of free AI demos and models.',
        category: 'Productivity & Utilities',
        tags: ['Community', 'Free Demos'],
        url: 'https://huggingface.co/spaces/'
      },
      {
        name: 'Deep Chat',
        logo: 'D',
        description: 'Embeddable AI chat component. Add conversational AI to any website with one line of code.',
        category: 'Productivity & Utilities',
        tags: ['Embeddable', 'Component'],
        url: 'https://deepchat.dev/'
      }
    ]
  },
  {
    id: 'specialized',
    title: 'Specialized & Niche Tools',
    icon: '🎯',
    tools: [
      {
        name: 'HSReplay',
        logo: 'H',
        description: 'Hearthstone meta statistics and deck tracking. Analyze millions of games for competitive advantage.',
        category: 'Specialized & Niche Tools',
        tags: ['Gaming', 'Analytics'],
        url: 'https://hsreplay.net/'
      },
      {
        name: 'LeiaPix',
        logo: 'L',
        description: 'Convert 2D images to 3D depth animations. Create engaging parallax effects for social media.',
        category: 'Specialized & Niche Tools',
        tags: ['3D', 'Animation'],
        url: 'https://convert.leiapix.com/'
      },
      {
        name: 'Namy.ai',
        logo: 'N',
        description: "AI domain name generator that's actually good. Find available domains with brandable suggestions.",
        category: 'Specialized & Niche Tools',
        tags: ['Domains', 'Branding'],
        url: 'https://namy.ai/'
      },
      {
        name: '1337.me',
        logo: '1',
        description: 'Leetspeak generator and converter. Transform text into hacker-style leetspeak variations.',
        category: 'Specialized & Niche Tools',
        tags: ['Text', 'Fun'],
        url: 'https://1337.me/'
      }
    ]
  }
];