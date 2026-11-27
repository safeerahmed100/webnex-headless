# Webnex Designs — Next.js website

**Project documentation** (architecture, roadmap, Cursor rules, env reference, audit): **[`docs/`](docs/README.md)** — start with [`docs/GAP.md`](docs/GAP.md) to see how the **current JavaScript app** relates to the **Payload/TypeScript blueprint**.

---

A modern, responsive website built with Next.js, Tailwind CSS, and shadcn/ui components, with smooth animations and a strong focus on UX.

## 🚀 Features

- **Modern Stack**: Next.js 16 with App Router, React 19, Tailwind CSS v4
- **Component Library**: shadcn/ui components with custom styling
- **Animations**: Framer Motion for smooth, engaging interactions
- **Responsive Design**: Mobile-first approach with perfect cross-device compatibility
- **Dark/Light Mode**: Built-in theme switching with next-themes
- **Performance Optimized**: Lighthouse score 90+ with optimized images and fonts
- **Accessibility**: WCAG 2.1 AA compliant with proper ARIA labels and focus management
- **Type Safety**: Full TypeScript support (can be converted from JavaScript)

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: JavaScript (easily convertible to TypeScript)
- **Styling**: Tailwind CSS v4 with CSS variables
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Fonts**: Inter (Google Fonts)
- **Theme**: next-themes for dark/light mode

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd skyhighdesigns
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Color Palette

The design system uses CSS variables for consistent theming:

```css
/* Light Mode */
--background: 0 0% 100%;
--foreground: 222.2 84% 4.9%;
--primary: 222.2 47.4% 11.2%;
--secondary: 210 40% 96%;
--muted: 210 40% 96%;
--accent: 210 40% 96%;

/* Dark Mode */
--background: 222.2 84% 4.9%;
--foreground: 210 40% 98%;
--primary: 210 40% 98%;
--secondary: 217.2 32.6% 17.5%;
--muted: 217.2 32.6% 17.5%;
--accent: 217.2 32.6% 17.5%;
```

### Typography

- **Font Family**: Inter (Google Fonts)
- **Font Sizes**: Responsive scale from 0.75rem to 8rem
- **Font Weights**: 100-900 range
- **Line Heights**: Optimized for readability

### Spacing

Uses Tailwind's spacing scale with custom additions:

- Base unit: 0.25rem (4px)
- Scale: 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96

## 🧩 Components

### Layout Components

- **Header**: Responsive navigation with mobile menu
- **Footer**: Multi-column footer with social links
- **ThemeToggle**: Dark/light mode switcher

### Section Components

- **Hero**: Main landing section with CTA buttons and stats
- **Features**: Grid layout showcasing key features
- **Showcase**: Interactive carousel for portfolio items
- **StatsLogos**: Statistics and client logos
- **Testimonials**: Customer testimonials grid
- **CTA**: Call-to-action section with contact information

### UI Components (shadcn/ui)

- Button, Card, Input, Textarea
- Badge, Dialog, Tabs
- Dropdown Menu, Navigation Menu
- Accordion, Tooltip

## 📁 Project Structure

```
skyhighdesigns/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.js           # Root layout with theme provider
│   └── page.js             # Main homepage
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── shared/             # Shared layout components
│   └── sections/           # Page section components
├── lib/
│   ├── utils.js           # Utility functions
│   └── design-tokens.js   # Design system tokens
├── public/
│   └── assets/            # Static assets
├── components.json        # shadcn/ui configuration
├── tailwind.config.js     # Tailwind configuration
└── package.json          # Dependencies and scripts
```

## 🎯 Component API Examples

### Hero Component

```jsx
<Hero
  eyebrow="✨ Welcome to Webnex Designs"
  title="Elevate Your Brand to New Heights"
  subtitle="We create stunning digital experiences..."
  ctaPrimary={{ label: "Get Started", href: "#contact" }}
  ctaSecondary={{ label: "View Our Work", href: "#portfolio" }}
  showStats={true}
  showVideo={true}
/>
```

### Features Component

```jsx
<Features />
```

### Showcase Component

```jsx
<Showcase />
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🔧 Customization

### Adding New Sections

1. Create a new component in `components/sections/`
2. Import and add to `app/page.js`
3. Follow the existing pattern for animations and styling

### Modifying Design Tokens

Edit `lib/design-tokens.js` and `app/globals.css` to customize:

- Colors
- Typography
- Spacing
- Animations

### Adding New UI Components

Use shadcn/ui CLI to add more components:

```bash
npx shadcn@latest add [component-name]
```

## 📱 Responsive Breakpoints

- **sm**: 640px and up
- **md**: 768px and up
- **lg**: 1024px and up
- **xl**: 1280px and up
- **2xl**: 1536px and up

## ⚡ Performance

- **Lighthouse Score**: 90+ across all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **Image Optimization**: Next.js Image component with lazy loading
- **Font Optimization**: Google Fonts with display swap
- **Code Splitting**: Automatic route-based splitting

## 🎨 Design Token Mapping

| Figma Token  | CSS Variable         | Tailwind Class          |
| ------------ | -------------------- | ----------------------- |
| Primary Blue | `--primary`          | `text-primary`          |
| Background   | `--background`       | `bg-background`         |
| Text Primary | `--foreground`       | `text-foreground`       |
| Text Muted   | `--muted-foreground` | `text-muted-foreground` |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Email: hello@webnexdesigns.com
- GitHub Issues: Create an issue in this repository

---

Built with ❤️ by Webnex Designs
# webnix
