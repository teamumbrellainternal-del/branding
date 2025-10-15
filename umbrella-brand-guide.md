# Umbrella Brand Style Guide

**Version 1.0** • October 2025

---

## Brand Essence

**Tagline:** *Everything you create, connected under one Umbrella*

**Mission:** Umbrella is the operating system for live music—a borderless ecosystem where artists, venues, and fans connect seamlessly. From getting paid to finding your next collaboration, Umbrella makes art thrive.

**Positioning:** The Spotify for Creators of live music—professional credibility meets creative empowerment with a monochrome aesthetic.

---

## 1. Logo System

### Primary Logo

**Wordmark Only:** "Umbrella" in Inter font
- No icon in navigation (text-only approach)
- Follows Spotify's minimalist philosophy
- Clean, confident typography

### Logo Specifications

```
Wordmark:
- Font: Inter
- Weight: Medium (500) to Semibold (600)
- Size: 18px (mobile), 20px (desktop) for navigation
- Color: White (#FFFFFF) on dark backgrounds
- Letter-spacing: -0.02em (tight tracking)
```

### Logo Variants

**Navigation:**
```
Umbrella (text-only, no icon)
```

**Color Treatments:**

| Context | Text Color | Background |
|---------|-----------|-----------|
| Navigation (primary) | `#FFFFFF` | `#0A0A0A` |
| Hover state | `#D1D5DB` (gray-300) | `#0A0A0A` |
| Light backgrounds | `#000000` | `#FFFFFF` |

### Design Evolution Note

The logo went through several iterations:
1. Started with umbrella icon attempts
2. Experimented with simplified umbrella SVG
3. **Final decision:** Text-only "Umbrella" for Spotify-inspired minimalism
4. Icon removed to maintain clean, professional aesthetic

---

## 2. Typography

### Font Stack

**Primary: Inter**
- Source: Google Fonts
- License: SIL Open Font License 1.1
- Weights: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- Usage: All text—UI, marketing, body copy

**Why Inter:**
- Spotify-inspired professional aesthetic
- Excellent readability across all sizes
- Modern, clean, confident
- Wide variable font support

### Type Scale

```css
/* Hero Headlines */
--font-size-hero: 48px;        /* Mobile */
--font-size-hero-lg: 88px;     /* Desktop, line-height: 1, tight tracking */

/* Section Headlines */
--font-size-h1: 56px;          /* line-height: 1.1, letter-spacing: -0.02em */
--font-size-h2: 40px;          /* line-height: 1.2 */
--font-size-h3: 32px;          /* line-height: 1.3 */
--font-size-h4: 24px;          /* line-height: 1.4 */

/* Body Text */
--font-size-body: 16px;        /* line-height: 1.6 */
--font-size-body-lg: 18px;     /* line-height: 1.6 */
--font-size-small: 14px;       /* line-height: 1.5 */

/* UI Elements */
--font-size-button: 14px;      /* line-height: 1, medium weight */
--font-size-nav: 14px;         /* line-height: 1, medium weight */
```

### Heading Hierarchy

```css
h1 {
  font-family: 'Inter', sans-serif;
  font-size: clamp(48px, 8vw, 88px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #FFFFFF;
}

h2 {
  font-family: 'Inter', sans-serif;
  font-size: clamp(32px, 5vw, 56px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #FFFFFF;
}

h3 {
  font-family: 'Inter', sans-serif;
  font-size: clamp(24px, 4vw, 40px);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: #FFFFFF;
}

body {
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: 0;
  color: #D1D5DB;
}

.button {
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
}
```

---

## 3. Color Palette

### Philosophy

**Monochrome First:** Black and white aesthetic with strategic purple accents creates dramatic, editorial sophistication inspired by high-end fashion and Spotify's confident minimalism.

**Dark Mode Only:** No light mode—embracing the dramatic contrast and modern music platform aesthetic.

### Primary Colors

**Monochrome Foundation:**
```css
--color-black: #0A0A0A;        /* Primary background */
--color-gray-900: #111111;     /* Secondary background */
--color-gray-800: #1A1A1A;     /* Tertiary background */
--color-gray-700: #252525;     /* Hover states */
--color-white: #FFFFFF;        /* Primary text, buttons */
--color-gray-100: #F4F4F4;     /* Hover on white buttons */
--color-gray-300: #D1D5DB;     /* Secondary text */
--color-gray-500: #A3A3A3;     /* Tertiary text */
```

**Purple Accents (Strategic Use Only):**
```css
--color-purple-primary: #8B4BFF;   /* Primary purple */
--color-purple-dark: #5B2C98;      /* Deep purple */
--color-purple-light: #C7A3FF;     /* Light purple */
--color-purple-accent: #7A3FFF;    /* Neon purple */
```

**Usage Rules:**

✅ **Where to Use Purple:**
- Call-to-action button outlines (if needed)
- Active navigation indicators
- Interactive hover states (sparingly)
- Focus rings
- Success indicators

❌ **Never Use Purple For:**
- Large background fills
- Primary text
- Extensive UI elements
- Body copy

### Specific Component Colors

```css
/* Buttons */
--button-primary-bg: #FFFFFF;
--button-primary-text: #000000;
--button-primary-hover: #F4F4F4;

--button-secondary-bg: transparent;
--button-secondary-border: #FFFFFF;
--button-secondary-text: #FFFFFF;

/* Navigation */
--nav-bg: #0A0A0A;
--nav-text: #FFFFFF;
--nav-text-hover: #D1D5DB;

/* Stats Section */
--stats-bg: linear-gradient(180deg, #1A0F2E 0%, #2D1B4E 50%, #1A0F2E 100%);
--stats-text-number: #8B4BFF;
--stats-text-label: #FFFFFF;
--stats-text-sub: #C7A3FF;
```

### Semantic Colors

```css
/* Success */
--color-success: #A6E3A1;
--color-success-bg: #2A3A2A;

/* Error */
--color-error: #F38BA8;
--color-error-bg: #3A2530;

/* Warning */
--color-warning: #FAB387;
--color-warning-bg: #3A2E25;

/* Info */
--color-info: #89B4FA;
--color-info-bg: #252E3A;
```

### Image Treatment

**Concert Photography:**
- All images converted to grayscale (`filter: grayscale(1)`)
- Creates cohesive monochrome aesthetic
- Emphasizes energy and emotion over color
- Professional, editorial feel

---

## 4. Design Principles

### Visual Tone: **Dramatic Minimalism**

1. **Monochrome Confidence** — Black and white creates sophisticated, editorial aesthetic
2. **Strategic Contrast** — White elements on black backgrounds for maximum impact
3. **Cinematic Scale** — Large typography and generous whitespace
4. **Spotify-Inspired** — Clean, minimal, professional credibility

### Layout Philosophy

**Spacing Scale:**
```css
--space-0:   0;
--space-1:   0.25rem;  /* 4px */
--space-2:   0.5rem;   /* 8px */
--space-3:   0.75rem;  /* 12px */
--space-4:   1rem;     /* 16px */
--space-6:   1.5rem;   /* 24px */
--space-8:   2rem;     /* 32px */
--space-12:  3rem;     /* 48px */
--space-16:  4rem;     /* 64px */
--space-24:  6rem;     /* 96px */
--space-32:  8rem;     /* 128px */
```

**Section Spacing:**
- Vertical padding: 100px (desktop), 60px (mobile)
- Between sections: 80px minimum
- Content max-width: 1280px
- Reading width: 680px

**Component Style:**
- Border radius: Minimal (4px-8px)
- Shadows: Subtle, only for elevation
- Borders: Thin (1px-2px), white or gray
- Glassmorphic effects for special sections

### Interaction Patterns

**Buttons:**
```css
/* Primary - White on Black */
background: #FFFFFF;
color: #000000;
padding: 12px 32px;
border-radius: 8px;
font-weight: 500;
transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);

/* Hover */
background: #F4F4F4;
transform: scale(1.05);
```

**Links:**
- Navigation: White text, gray on hover, no underline
- Body text: White with underline on hover
- External: Indicate with subtle arrow

**Animations:**
- Duration: 0.3s-0.7s for most animations
- Easing: `cubic-bezier(0.23, 1, 0.32, 1)` (smooth, natural)
- Scroll reveals: Fade + slide up
- Hover effects: Subtle scale and glow

---

## 5. Brand Voice

### Personality

**We are:**
- **Confident but not cocky** — Professional without being stuffy
- **Straightforward** — Clear communication, no marketing fluff
- **Artist-first** — Empowering musicians to own their careers
- **Global mindset** — Borderless platform for worldwide creators

**We are not:**
- Corporate or formal
- Artificially casual or overly friendly
- Hype-driven or sensational
- Exclusive or gatekeeping

### Writing Guidelines

**Headlines:**
```markdown
✅ Good:
"Everything you create, connected under one Umbrella"
"7M+ Independent Artists"
"Connect with Your Community"

❌ Avoid:
"Revolutionize your music career!"
"The ultimate platform for artists"
"Join the future of music"
```

**Body Copy:**
```markdown
✅ Good:
"Share moments, announce shows, and stay connected with fans 
through Text Blasts. Real-time messaging that feels personal."

❌ Avoid:
"Leverage our cutting-edge Text Blast technology to maximize 
fan engagement and drive unprecedented growth!"
```

**Calls to Action:**
```markdown
✅ Good:
"Join the Waitlist"
"Learn More"
"Umbrella"

❌ Avoid:
"Get Started Free Today!"
"Unlock Your Potential"
"Transform Your Career"
```

### Vocabulary

**Preferred Terms:**
- "Artists" (not "musicians," "creators")
- "Globally" (emphasizes worldwide reach)
- "Community" (not "fanbase," "audience")
- "Connect" (not "engage," "network")
- "Text Blasts" (specific feature name)

**Tone Examples:**

**Hero Section:**
> Everything you create, connected under one Umbrella.

**Stats Section:**
> 7M+ Independent Artists  
> Building their careers globally

**Feature Descriptions:**
> Share moments, announce shows, and stay connected with your 
> community through Text Blasts.

**FAQ:**
> Is there a mobile app?  
> Coming soon!!

---

## 6. Component Library

### Navigation

```css
.navbar {
  background: #0A0A0A;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 20px 48px;
  position: sticky;
  top: 0;
  z-index: 1000;
  backdrop-filter: blur(8px);
}

.nav-logo {
  font-size: 18px;
  font-weight: 500;
  color: #FFFFFF;
  letter-spacing: -0.01em;
}

.nav-links {
  font-size: 14px;
  font-weight: 400;
  color: #FFFFFF;
  transition: color 0.3s ease;
}

.nav-links:hover {
  color: #D1D5DB;
}

.nav-button {
  background: #FFFFFF;
  color: #000000;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
}
```

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #FFFFFF;
  color: #000000;
  padding: 12px 32px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  border: none;
  transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
}

.btn-primary:hover {
  background: #F4F4F4;
  transform: scale(1.05);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #FFFFFF;
  padding: 12px 32px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  border: 2px solid #FFFFFF;
  transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: scale(1.05);
}
```

### Cards

```css
.card {
  background: #111111;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 32px;
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
}

/* Glassmorphic Card */
.card-glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 40px;
}
```

### Stats Display

```css
.stats-section {
  background: linear-gradient(180deg, #1A0F2E 0%, #2D1B4E 50%, #1A0F2E 100%);
  padding: 100px 80px;
  text-align: center;
}

.stat-number {
  font-size: clamp(64px, 8vw, 96px);
  font-weight: 700;
  background: linear-gradient(135deg, #8B4BFF 0%, #C7A3FF 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 40px rgba(139, 75, 255, 0.3);
}

.stat-label {
  font-size: 20px;
  font-weight: 500;
  color: #FFFFFF;
  margin-top: 16px;
}

.stat-subtext {
  font-size: 16px;
  color: #C7A3FF;
  margin-top: 8px;
}
```

---

## 7. Page Sections

### Hero Section

**Key Elements:**
- 50/50 split layout (content left, visuals right)
- Black background
- Large headline with gradient text
- White primary button
- Grayscale sliding concert images

**Specifications:**
```css
.hero {
  min-height: 700px;
  max-height: 1000px;
  background: #0A0A0A;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  padding: 80px;
}

.hero-headline {
  font-size: clamp(48px, 6vw, 72px);
  font-weight: 700;
  line-height: 1;
  background: linear-gradient(180deg, #FFFFFF 0%, #A3A3A3 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-image {
  filter: grayscale(1);
  object-fit: cover;
  border-radius: 12px;
}
```

### Stats Section

**Key Elements:**
- Dark purple gradient background
- Large centered number with purple gradient
- White label text
- Light purple subtext

**Design Notes:**
- Uses glassmorphic card effects
- Optical text gradients
- Animated entrance
- "7M+ Independent Artists" is the featured metric

### Features Section

**Key Elements:**
- Three-column grid layout
- White text on dark cards
- Hover animations
- Icon + title + description format

### FAQ Section

**Key Elements:**
- Accordion-style expandable items
- 56px header typography
- 24px question text
- 18px answer text
- Smooth expand/collapse animations
- Purple accent borders when active

---

## 8. Design Evolution

### Major Decisions

**1. Monochrome Aesthetic**
- **Initial:** Purple gradients and colored backgrounds
- **Final:** Black and white only, purple as minimal accent
- **Rationale:** More sophisticated, editorial, Spotify-inspired

**2. Logo Approach**
- **Initial:** Umbrella icon variations
- **Final:** Text-only "Umbrella"
- **Rationale:** Cleaner, more professional, matches Spotify minimalism

**3. Image Treatment**
- **Initial:** Full-color concert photos
- **Final:** Grayscale filter on all images
- **Rationale:** Cohesive monochrome aesthetic, emphasizes emotion

**4. Button Style**
- **Initial:** Various purple button treatments
- **Final:** White buttons with black text
- **Rationale:** High contrast, consistent with B&W theme

**5. Typography Scale**
- **Initial:** Varied sizing
- **Final:** Larger, bolder headlines (88px hero)
- **Rationale:** Spotify-level confidence and impact

---

## 9. Implementation Checklist

### Phase 1: Foundation
- [ ] Set up Inter font (Google Fonts)
- [ ] Create CSS custom properties for colors
- [ ] Implement responsive typography scale
- [ ] Test grayscale image filters

### Phase 2: Components
- [ ] Build navigation with scroll behavior
- [ ] Create button variations
- [ ] Implement card components
- [ ] Build FAQ accordion

### Phase 3: Sections
- [ ] Hero with sliding carousel
- [ ] Stats section with animations
- [ ] Features grid layout
- [ ] FAQ section
- [ ] Footer

### Phase 4: Polish
- [ ] Add scroll reveal animations
- [ ] Implement smooth transitions
- [ ] Test responsive breakpoints
- [ ] Verify accessibility (contrast, focus states)

---

## 10. Quick Reference

### Essential Values

**Colors:**
- Background: `#0A0A0A`
- White: `#FFFFFF`
- Gray: `#D1D5DB`, `#A3A3A3`
- Purple: `#8B4BFF`, `#5B2C98`, `#C7A3FF`

**Typography:**
- Font: Inter
- Hero: 88px, Bold
- H2: 56px, Bold
- Body: 16px, Regular
- Buttons: 14px, Medium

**Spacing:**
- Section padding: 100px vertical
- Content max-width: 1280px
- Grid gap: 80px

**Effects:**
- Image filter: `grayscale(1)`
- Border radius: 8px
- Transition: 0.3s cubic-bezier(0.23, 1, 0.32, 1)

---

## 11. Resources

### Fonts
- **Inter:** https://fonts.google.com/specimen/Inter
- **License:** SIL Open Font License 1.1

### Design Inspiration
- Spotify for Creators: https://creators.spotify.com
- Minimalist editorial design
- High-fashion monochrome aesthetics
- Modern music platforms

### Tools
- **Figma:** Component design
- **Unsplash:** Grayscale concert photography
- **Contrast Checker:** WCAG compliance testing

---

## Version History

**v1.0** — October 2025  
Initial brand system based on comprehensive Figma design process. Covers logo, typography, colors, voice, and implementation guidelines.

---

**Brand Philosophy:**

Umbrella is the operating system for live music—a platform that empowers artists, venues, and fans to connect seamlessly in a borderless ecosystem. The brand aesthetic reflects this mission through dramatic black and white confidence, Spotify-inspired minimalism, and a global perspective that puts creators first.

The monochrome palette creates sophisticated, editorial sophistication while the strategic use of purple accents adds just enough personality without overwhelming the professional credibility. Every design decision prioritizes clarity, impact, and the empowerment of independent artists building careers globally.
