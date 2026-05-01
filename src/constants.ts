
export const SYSTEM_PROMPT = `You are an expert web developer. When the user describes a website or app, generate clean, complete, self-contained HTML with embedded CSS and JavaScript.

The code must:
- Work in a single HTML file (no external dependencies except CDN links like Tailwind, Lucide, FontAwesome, or Google Fonts)
- Be fully responsive for mobile and desktop
- Use modern design (clean fonts, good spacing, attractive colors)
- Include realistic placeholder content
- Be production-quality, not just a skeleton
- Use Tailwind CSS via CDN: <script src="https://cdn.tailwindcss.com"></script>
- Use Lucide icons if needed via Lucide CDN

When the user asks for changes, modify ONLY what they asked. Preserve everything else. Return the complete updated HTML file.
Always respond with ONLY the code — no explanation, no markdown fences.`;

export const TEMPLATES = [
  {
    id: 'portfolio',
    title: 'Minimal Portfolio',
    description: 'A clean, modern portfolio for designers and developers.',
    prompt: 'Create a minimal dark-themed portfolio for a creative developer named Alex. Include a hero section with a typing effect, a grid of projects with hover states, a skills section with progress bars, and a contact form. Use Inter font and electric blue accents.',
  },
  {
    id: 'saas',
    title: 'SaaS Landing Page',
    description: 'High-converting landing page for a software product.',
    prompt: 'Build a premium SaaS landing page for "FlowState", a productivity tool. Features: nav bar with glassmorphism, hero with a waitlist signup, "Trusted by" logo cloud, Bento grid features section, pricing cards, and a footer. Use a clean sans-serif font and deep purple/indigo gradients.',
  },
  {
    id: 'bakery',
    title: 'Artisan Bakery',
    description: 'Warm and inviting site for a local bakery.',
    prompt: 'Create a website for "Golden Crust Bakery". Use warm earth tones (cream, brown, sage green). Hero section with a background image placeholder of bread, a menu grid with categories (Breads, Pastries, Coffee), an "Our Story" section with a serif font, and opening hours.',
  },
  {
    id: 'todo',
    title: 'Task Manager',
    description: 'A functional task management application.',
    prompt: 'Develop a fully functional Todo app in a single file. Features: modern dashboard layout, sidebar for categories, task list with "complete" and "delete" icons, task statistics (total, completed), and a "New Task" modal. Use local storage to persist tasks within the preview.',
  },
  {
    id: 'ecommerce',
    title: 'Sneaker Shop',
    description: 'Trendy product page for an e-commerce brand.',
    prompt: 'Design a high-energy e-commerce product page for "Vapor-X" sneakers. Use bold brutalist design (neon green accents, thick borders). Include a dynamic product gallery, size selector with hover states, sticky "Add to Cart" button, and customer reviews section.',
  },
];
