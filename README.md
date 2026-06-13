# MDC Technology Consultancy — Website

Marketing / lead-gen site for a technology consultancy with an AI-disruptor positioning.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion v12 |
| Icons | lucide-react |
| Forms | React Hook Form + Zod |
| Font | Inter (via next/font/google) |

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

---

## Project structure

```
app/
  layout.tsx              Root layout (font, metadata)
  page.tsx                Single-page home (all sections)
  globals.css             Tailwind v4 @theme tokens + base styles
  contact/
    page.tsx              Standalone /contact route
  api/
    contact/
      route.ts            POST handler — see integration point below

components/
  ui/
    Button.tsx            primary / secondary / ghost variants
    Card.tsx              default / dark / bordered variants
    SectionHeader.tsx     Eyebrow + heading + subtitle
    StatBlock.tsx         Animated counter stat
    Accordion.tsx         Animated FAQ accordion
    FormInput.tsx         FormInput / FormTextarea / FormSelect
  layout/
    Navbar.tsx            Sticky, scroll-aware, mobile-responsive
    Footer.tsx            Depth-background, three-column links
  sections/
    Hero.tsx              Animated SVG arc hero
    TrustBar.tsx          Scrolling marquee logo strip
    Services.tsx          6-card service grid
    Process.tsx           4-step horizontal process
    Results.tsx           Animated stat counters (dark section)
    WhyUs.tsx             Differentiators split layout
    Testimonials.tsx      3-card quote grid
    About.tsx             Team bios (dark section)
    ConsultationForm.tsx  Validated contact form
    FAQ.tsx               Accordion FAQ

lib/
  tokens.ts               Brand colour constants + services data array
  validators.ts           Zod schema for contact form
```

---

## Brand colour tokens

All tokens are defined in **`lib/tokens.ts`** (JS) and **`app/globals.css`** (`@theme` block for Tailwind v4).

| Token | Hex | Usage |
|---|---|---|
| `depth` | `#0E1E2C` | Dark backgrounds, headings on light |
| `signal-blue` | `#1666C2` | Brand accent, secondary buttons, links |
| `sky` | `#5BA3F5` | Icons, illustrations, decorative accents |
| `slate` | `#3D5E7C` | Body text on light backgrounds |
| `electric-teal` | `#00E5FF` | Primary CTAs, data highlights — use sparingly |
| `ice` | `#F0F7FF` | Card and section backgrounds |
| `alabaster` | `#F8F9FA` | Default page background |

To change a colour, edit `globals.css` (`@theme` block). Tailwind classes like `bg-electric-teal` pick it up automatically.

---

## Wiring up the contact form (Supabase)

The API route at `app/api/contact/route.ts` validates the form payload with Zod and logs to console. To persist submissions:

1. **Create a Supabase project** and run this migration:

```sql
create table contact_submissions (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  company    text not null,
  service    text not null,
  message    text not null,
  created_at timestamptz default now()
);
```

2. **Add environment variables** (`.env.local`):

```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

3. **Install the client**:

```bash
npm install @supabase/supabase-js
```

4. **Uncomment the integration block** in `app/api/contact/route.ts` (it's clearly marked with a comment block).

Optionally add a notification email step (Resend or SendGrid) after the DB insert — there's a comment placeholder for that too.

---

## Editing content

- **Services list** → `lib/tokens.ts` — edit the `services` array; icons are mapped in `components/sections/Services.tsx`
- **Stats** → `components/sections/Results.tsx` — edit the `stats` array
- **Process steps** → `components/sections/Process.tsx` — edit the `steps` array
- **Testimonials** → `components/sections/Testimonials.tsx` — edit the `testimonials` array
- **Team** → `components/sections/About.tsx` — edit the `team` array
- **FAQ** → `components/sections/FAQ.tsx` — edit the `faqs` array
- **Navigation links** → `components/layout/Navbar.tsx` — `navLinks` array
- **Footer links** → `components/layout/Footer.tsx` — `footerLinks` object
