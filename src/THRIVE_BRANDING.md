# 🌟 THRIVE Platform Branding Guide

## Brand Identity

### Name
**THRIVE** - Together We THRIVE

### Tagline
"Empowering Communities. Amplifying Voices. Building a Better Tomorrow."

### Mission Statement
A movement that puts people first — connecting communities, tracking engagement, and creating real change across Zambia.

---

## Visual Identity

### Logo/Brand Mark
- **Icon:** Sparkles (✨) - Represents hope, growth, and positive change
- **Typography:** Bold, modern, accessible
- **Usage:** "THRIVE" in uppercase with sparkle icon

### Color Palette

#### Primary Colors
- **THRIVE Blue:** `#2563eb` to `#1e40af`
  - Represents trust, stability, leadership
  - Used for primary actions, headers, admin sections

- **THRIVE Orange:** `#f97316` to `#ea580c`
  - Represents energy, passion, action
  - Used for CTAs, supporter actions, highlights

#### Secondary Colors
- **Success Green:** `#16a34a` to `#15803d`
  - Community growth, positive metrics
  
- **Analytics Purple:** `#9333ea`
  - Data visualization, insights

- **Warning Yellow:** `#fbbf24`
  - Alerts, important updates

#### Neutral Colors
- **White:** `#ffffff` - Clean backgrounds
- **Gray 50:** `#f9fafb` - Light backgrounds
- **Gray 900:** `#111827` - Dark text, footers

### Gradients

#### Hero Gradient
```css
from-blue-600 via-blue-700 to-blue-900
```

#### Highlight Gradient (for "THRIVE")
```css
from-yellow-300 via-orange-300 to-yellow-400
```

#### Card Gradients
- **Supporter:** `from-white to-blue-50`
- **Admin:** `from-white to-green-50`

---

## Typography

### Headings
- **H1 (Hero):** 5xl to 7xl (48px - 72px)
- **H2 (Sections):** 4xl (36px)
- **H3 (Card Titles):** 3xl to 2xl (24px - 30px)

### Body Text
- **Large:** xl to 2xl (18px - 24px)
- **Regular:** base to lg (16px - 18px)
- **Small:** sm to xs (12px - 14px)

### Font Weights
- **Bold:** Headings, CTAs
- **Regular:** Body text
- **Light:** Descriptions, metadata

---

## Iconography

### Primary Icons (Lucide React)

#### Brand Icons
- **Sparkles** - Platform identity, hope
- **Heart** - Community, supporter care
- **TrendingUp** - Growth, progress

#### Feature Icons
- **UserPlus** - Supporter registration
- **Shield** - Admin access, security
- **Users** - Community, database
- **BarChart3** - Analytics
- **MessageSquare** - Communications
- **Calendar** - Events
- **CheckCircle2** - Success, completion

### Icon Sizes
- **Hero:** 12x12 (48px)
- **Section:** 10x10 to 6x6 (24px - 40px)
- **Inline:** 5x5 to 4x4 (16px - 20px)

---

## Component Styling

### Buttons

#### Primary CTA (Supporter)
```tsx
className="bg-gradient-to-r from-orange-500 to-orange-600 
           hover:from-orange-600 hover:to-orange-700 
           text-white shadow-xl"
```

#### Secondary (Admin)
```tsx
className="bg-gradient-to-r from-green-600 to-green-700 
           hover:from-green-700 hover:to-green-800 
           text-white shadow-lg"
```

#### Ghost/Outline
```tsx
className="bg-white/10 backdrop-blur-sm 
           border-2 border-white/30 
           hover:bg-white/20"
```

### Cards

#### Standard Card
- Border radius: `rounded-xl` to `rounded-2xl`
- Shadow: `shadow-xl hover:shadow-2xl`
- Hover effect: `hover:-translate-y-2`
- Transition: `transition-all`

#### Feature Card
```tsx
className="p-6 bg-gradient-to-br from-blue-50 to-transparent rounded-xl"
```

### Badges

#### Live Badge
```tsx
className="bg-green-500 text-white px-4 py-2 rounded-full 
           flex items-center gap-2 shadow-lg"
```

#### Category Badge
```tsx
className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full 
           border border-white/20"
```

---

## Photography Style

### Hero Images
- **Subject:** Real people from Zambian communities
- **Emotion:** Joy, hope, empowerment
- **Setting:** Authentic community environments
- **Color:** Vibrant, warm tones
- **Branding:** Visible THRIVE branding (when appropriate)

### Example
Current hero image shows a smiling child at a THRIVE-branded water station - perfect representation of community impact and joy.

---

## Voice & Tone

### Brand Voice
- **Empowering** - You can make a difference
- **Inclusive** - Everyone has a voice
- **Authentic** - Real people, real change
- **Hopeful** - Building a better tomorrow
- **Action-oriented** - Let's get started

### Tone Guidelines

#### For Supporters
- Welcoming and inviting
- Personal and caring
- Simple and clear
- "Your voice matters"

#### For Admins
- Professional but friendly
- Data-driven
- Efficient and clear
- "Powerful tools to organize"

#### Multilingual
- Culturally appropriate
- Locally resonant
- Respectful of language nuances

---

## Layout Patterns

### Hero Section
```
┌─────────────────────────────────────────┐
│  [Badge: COMMUNITY PLATFORM]            │
│  HEADLINE + THRIVE HIGHLIGHT            │
│  Tagline (large)                        │
│  Mission statement (paragraph)          │
│  [CTA Buttons: Primary + Secondary]     │
│  [Stats Grid: 4 metrics]                │
│                                         │
│  [Hero Image with overlay badge] ───►   │
└─────────────────────────────────────────┘
```

### Two-Path Cards
```
┌──────────────────┐  ┌──────────────────┐
│  Icon (gradient) │  │  Icon (gradient) │
│  Title           │  │  Title           │
│  Description     │  │  Description     │
│  ✓ Feature list  │  │  ✓ Feature list  │
│  [CTA Button]    │  │  [CTA Button]    │
│  Metadata        │  │  Metadata        │
└──────────────────┘  └──────────────────┘
```

### Why Section
```
[Feature Grid: 2x2 or 4 columns]
Each feature:
  Icon (colored background)
  Heading
  Description
```

---

## Animation & Interaction

### Hover States
- **Cards:** Lift effect (`-translate-y-2`)
- **Buttons:** Color shift (darker shade)
- **Shadows:** Increase intensity

### Transitions
- **Duration:** Fast (150ms - 300ms)
- **Easing:** `transition-all`
- **Focus:** Maintain accessibility

### Live Indicators
- **Pulse animation:** Green dot
- **Color:** `bg-green-500` or `bg-white`
- **Usage:** "Live Platform" badge

---

## Accessibility

### Color Contrast
- **White on Blue-600:** ✅ WCAG AAA
- **White on Orange-500:** ✅ WCAG AA
- **Gray-700 on White:** ✅ WCAG AAA

### Focus States
- Visible focus rings on all interactive elements
- Keyboard navigation supported
- Screen reader friendly

### Multilingual Support
- English (en)
- Bemba (bem)
- Nyanja (nya)

---

## Usage Examples

### Correct Usage ✅
- Hero headline includes "THRIVE" with gradient highlight
- Sparkle icon used consistently for brand identity
- Orange buttons for supporter CTAs
- Blue/Green for admin sections
- Real community photos

### Incorrect Usage ❌
- Don't use THRIVE in lowercase
- Don't change brand colors
- Don't use generic stock photos
- Don't mix icon styles
- Don't remove gradient from THRIVE highlight

---

## Platform Stats (for Marketing)

### Key Metrics to Highlight
- **10K+** Community Members
- **72** Regions Covered
- **94%** Engagement Rate
- **500+** Events Organized

### Social Proof Elements
- Live platform badge
- Growth statistics
- Active community indicators
- Real-time engagement numbers

---

## File Assets

### Current Assets
- **Hero Image:** `figma:asset/badffd8d63438ff3d7541d6578b2206330d9c8d4.png`
  - Shows THRIVE branded water station
  - Joyful community engagement
  - Authentic Zambian setting

### Future Asset Needs
- Additional community photos
- Team/volunteer photos
- Event photography
- Regional diversity representation

---

## Brand Extensions

### Social Media
- Use sparkle emoji ✨
- Hashtags: #TogetherWeThrive #THRIVEZambia
- Blue/Orange color scheme
- Community-focused content

### Print Materials
- Use full tagline
- Include mission statement
- Show real community impact
- Multilingual versions

### Partnerships
- "Powered by THRIVE"
- Co-branding with community colors
- Maintain logo visibility

---

## Version Control

**Current Version:** 1.0  
**Last Updated:** October 27, 2025  
**Platform Name:** THRIVE  
**Theme:** Community Empowerment & Political Engagement  

---

## Contact & Support

For brand assets, questions, or guidelines:
- Platform maintained for Zambian political organizing
- Built with cultural sensitivity and local context
- Designed for maximum community impact

---

**Remember:** THRIVE is more than a platform — it's a movement. Every design choice should reflect our commitment to empowering communities and amplifying voices across Zambia. 🌟
