# Nahj Landing Page Design Guidelines

You have provided comprehensive frontend guidelines. Here they are organized for implementation:

## Design Philosophy
**Institutional, calm, modern** - Replicate Misk's interaction philosophy and layout restraint without copying visuals. High readability, strong typographic hierarchy, generous whitespace, subtle motion.

## Color System (Mandatory)
```
--color-bg: #FFFFFF (primary background)
--color-primary: #2BB9D6 (light cyan-blue for UI elements, buttons, links, icons)
--color-primary-weak: #E6F8FB (very light cyan tint for subtle backgrounds/pills)
--color-accent: #C8A24A (muted gold - sparingly for dividers, indicators, underlines)
--color-text-primary: #0F172A (near-navy for body text)
--color-text-secondary: #475569 (slate)
--color-border: #E2E8F0
```

**Color Rules:**
- White is the canvas
- Cyan-blue for interactive elements and brand moments
- Muted gold only as small accents (never large backgrounds)
- Near-navy for body text (NOT cyan-blue)
- No gradients, no flashy effects

## Layout System
- 12-column grid, max-width: `max-w-6xl` or `max-w-7xl`
- Section padding: 80-120px desktop, 48-72px mobile
- Consistent spacing tokens (no random values)
- One dominant idea per viewport height
- Mobile-first responsive design

## Typography Hierarchy
- Large declarative headings drive structure
- Short paragraphs, structured bullets
- Typography is the primary structural element

## Motion & Animation
- Subtle fade + slight translate on scroll entrance animations
- Tab transitions under 200ms (no bounce)
- Motion explains and guides (no decorative animations)
- Trigger entrance animations once when sections enter view

## Complete Page Structure

### 1. Header (Sticky)
White background, subtle bottom border, optional thin gold accent line. Logo left. Nav: Tracks, Framework, Impact, Principles, Get Involved. Active link: muted gold underline. Scroll behavior: subtle blur/shadow.

### 2. Hero
Headline + subtext + two CTAs ("Explore the Tracks", "Partner with Nahj"). Include minimal SVG illustration showing three tracks branching from Nahj (cyan-blue strokes, small muted-gold nodes).

### 3. Metrics (Glance)
Grid with animated counters (trigger on scroll): Youth served, Sessions delivered, Volunteer hours, Internship matches. Numbers in near-navy, small muted-gold underlines, cyan-blue icons.

### 4. Framework Flow
3 clickable steps with cyan-blue icons, muted-gold connectors:
1. Inspire (Resala)
2. Engage (Badir)  
3. Enable (Nomakkin)

Clicking scrolls to Track Navigator and auto-selects track. Active step: gold underline.

### 5. Track Navigator (Core Interactive)
Segmented control/tabs for three tracks. Active state: cyan-blue text with muted-gold indicator. Transition: fade/translate <200ms. Updates URL hash. 

Each track panel includes: What it is, How it works (3 steps with icons), Outcomes (3 bullets), Sample cards (2-3), Track-specific CTA button.

### 6. Nomakkin Matching Demo
Form with 3 dropdowns (Interests, Availability, Location). "Find Opportunities" button shows 2-3 static example cards. Clean, report-like styling. Disclaimer: "Sample opportunities shown for demonstration."

### 7. Impact & Achievements
Metrics grid + paragraph. Optional toggle: "Since founding" / "Last year" swapping displayed numbers.

### 8. Principles (Accordion)
Four expandable cards: Structured development, Opportunity with purpose, Youth-centered design, Community responsibility. Muted-gold dividers, cyan-blue icons.

### 9. Founder's Message
Portrait placeholder, quote block, name + title. Optional "Read more" expands 2-line paragraph. Restrained and institutional.

### 10. Find Your Path (Routing Cards)
Three cards: Youth, Volunteer, Partner. Each routes to relevant section. Subtle hover: border emphasis or slight elevation.

### 11. Get Involved (Modal Form)
CTA opens Dialog modal: Name, Email, "I am a:" dropdown, Message. Client-side validation, clear success state.

### 12. Footer
Minimal: quick links, contact placeholders, copyright.

## Component Standards
- Document-like cards: flat, subtle borders/shadows, structured metadata
- CTAs: quiet confidence tone
- Keyboard navigation and aria labels required
- All interactions accessible

## Content Tone
Institutional, concise. No hype, no exclamation marks. Favor structured bullets over long paragraphs.

## Images
No large hero background image. Use minimal SVG illustration in hero showing track branching structure (cyan-blue + muted gold).