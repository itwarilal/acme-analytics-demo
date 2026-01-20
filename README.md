# Acme Analytics Demo Website

A comprehensive demo website for a fictional B2B SaaS analytics platform. Built with HTML, Tailwind CSS (via CDN), and vanilla JavaScript.

## Purpose

This website serves as a demo/testing site for [Intentify](https://github.com/itwarilal/intentify) - an AI-powered website change suggestion platform. It provides diverse UI elements for testing annotation and code generation features.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Landing page with hero, features, testimonials, stats |
| About | `about.html` | Company info, team cards, timeline, values |
| Products | `products.html` | Product showcase with filtering, tabs, cards |
| Pricing | `pricing.html` | Pricing tiers, comparison table, monthly/annual toggle |
| Blog | `blog.html` | Article listing with category filters, pagination |
| Contact | `contact.html` | Contact form with various input types |
| Settings | `settings.html` | Mock dashboard with toggles, sliders, preferences |

## UI Elements

This demo site includes a comprehensive set of UI elements for testing:

- **Forms**: Text inputs, textareas, dropdowns, checkboxes, radio buttons
- **Cards**: Product cards, blog cards, team cards, pricing cards
- **Grids**: Feature grids, team grids, blog article grids
- **Tables**: Pricing comparison table
- **Modals**: Newsletter signup, demo request dialogs
- **Tabs**: Product category tabs, settings tabs, detail tabs
- **Toggles**: Billing cycle toggle, notification settings toggles
- **Sliders**: Refresh rate slider
- **Pagination**: Blog pagination
- **Accordions**: FAQ sections

## Tech Stack

- **HTML5** - Semantic markup
- **Tailwind CSS** - Via CDN for styling (no build step required)
- **Vanilla JavaScript** - For interactive elements
- **Inter Font** - Via Google Fonts

## Quick Start

1. Clone the repository:
   ```bash
   git clone https://github.com/itwarilal/acme-analytics-demo.git
   cd acme-analytics-demo
   ```

2. Serve the files using any static server:
   ```bash
   # Using Python
   python -m http.server 3001

   # Using Node.js (npx)
   npx serve -p 3001

   # Using PHP
   php -S localhost:3001
   ```

3. Open `http://localhost:3001` in your browser

## File Structure

```
acme-analytics-demo/
├── index.html          # Home/landing page
├── about.html          # About page with team
├── pricing.html        # Pricing tiers & comparison
├── products.html       # Product showcase
├── blog.html           # Blog listing
├── contact.html        # Contact form
├── settings.html       # Mock dashboard/settings
├── styles.css          # Custom styles (supplements Tailwind)
├── script.js           # JavaScript for interactivity
└── README.md           # This file
```

## Design

- **Color Scheme**: Professional indigo/purple primary (#4f46e5)
- **Typography**: Inter font family
- **Style**: Clean, modern SaaS aesthetic
- **Responsive**: Mobile-friendly layouts

## Features by Page

### Home (`index.html`)
- Hero section with CTA buttons
- Feature cards grid
- Customer logos section
- Statistics counters
- Testimonials carousel
- Demo request modal

### About (`about.html`)
- Mission statement
- Company story with stats
- Company values cards
- Timeline/milestones
- Team member cards

### Products (`products.html`)
- Category tabs (All, Analytics, Automation, Integrations)
- Product cards with filtering
- Sort dropdown
- Featured product detail with nested tabs
- Mock dashboard preview

### Pricing (`pricing.html`)
- Monthly/Annual toggle
- 3 pricing tiers (Starter, Professional, Enterprise)
- Feature comparison table
- FAQ accordion

### Blog (`blog.html`)
- Category filters
- Search input
- Featured article hero
- Article cards grid
- Pagination
- Newsletter signup

### Contact (`contact.html`)
- Comprehensive contact form
- Text inputs, dropdowns, radio buttons, checkboxes
- Contact information sidebar
- FAQ section

### Settings (`settings.html`)
- Dashboard-style layout with sidebar
- Multiple settings tabs (Profile, Notifications, Security, Billing, Data)
- Toggle switches
- Range slider
- Form sections
- Usage progress bars

## License

MIT License - Feel free to use this for testing and development purposes.
