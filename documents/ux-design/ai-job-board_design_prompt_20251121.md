# AI Job Board Platform - Implementation-Ready UI Design Prompt

**Generated**: 2025-11-21
**Feature**: 001-ai-job-board
**Design System**: [ai-job-board_design_system.md](../designs/ai-job-board_design_system.md)
**Specification**: [spec.md](../../specs/001-ai-job-board/spec.md)

---

## Design Aesthetics & Principles

### Visual Philosophy
Build a **modern, minimalist AI job board** that prioritizes clarity, usability, and visual hierarchy. The design should feel professional yet approachable, with generous whitespace and subtle visual elements that guide users through their job search journey.

### Core Aesthetic Principles

#### 1. Modern Minimalism
- Clean, uncluttered interfaces with focus on essential information
- Subtle shadows and borders (avoid heavy visual elements)
- Let content breathe with generous whitespace
- Remove unnecessary decorative elements

#### 2. Whitespace as a Design Tool
- Use padding generously: 20-24px in cards, 32-48px for major sections
- Maintain comfortable spacing between elements (12-16px)
- Create breathing room around critical actions
- Balance density with readability

#### 3. Visual Hierarchy Through Typography
- **Bold headings (700)** for page titles and major sections
- **Semibold (600)** for job titles and card headings
- **Medium (500)** for labels and navigation
- **Regular (400)** for body text and descriptions
- Clear typographic scale: 32px → 24px → 18px → 16px → 14px → 12px

#### 4. Strategic Color Usage
- **Green (`#10B981`)** = Success, primary actions, brand identity
- **Black (`#000000`)** = Authority, prominence, primary CTAs
- **Yellow (`#FCD34D`)** = Featured content, premium listings
- **Red (`#EF4444`)** = Destructive actions, errors
- **Gray scale** = Neutral UI, borders, backgrounds, supporting text

#### 5. Consistent Component Language
- **8px border radius** for inputs, buttons, and standard elements
- **12px border radius** for cards and elevated surfaces
- **Pill shapes (16px+)** for tags and badges
- Uniform spacing scale: 4/8/12/16/20/24/32/48px
- Predictable shadow levels for elevation

#### 6. Clear Feedback & States
- Hover states with subtle background changes and shadow elevation
- Focus states with green accent rings
- Success feedback via toast notifications
- Empty states with illustrations and clear CTAs
- Confirmation modals for destructive actions

---

## Project Design Guidelines

### Color Palette Implementation

#### Primary Brand Colors
```css
--color-brand-primary: #10B981;      /* Emerald-500 - Main brand color */
--color-brand-accent: #34D399;       /* Emerald-400 - Hover states */
--color-featured: #FCD34D;           /* Yellow-300 - Featured badge */
--color-authority: #000000;          /* Black - Primary buttons, headers */
```

#### Functional Colors
```css
--color-success: #10B981;            /* Green - Success states */
--color-error: #EF4444;              /* Red-500 - Errors, danger */
--color-warning: #F59E0B;            /* Amber-500 - Warnings */
--color-info: #3B82F6;               /* Blue-500 - Info */
```

#### Neutral Palette
```css
--color-gray-50: #F9FAFB;            /* Light surface */
--color-gray-100: #F3F4F6;           /* Page background */
--color-gray-200: #E5E7EB;           /* Borders */
--color-gray-300: #D1D5DB;           /* Disabled states */
--color-gray-400: #9CA3AF;           /* Placeholder text */
--color-gray-500: #6B7280;           /* Secondary text */
--color-gray-600: #4B5563;           /* Tertiary text */
--color-gray-700: #374151;           /* Supporting text */
--color-gray-800: #1F2937;           /* Toast background */
--color-gray-900: #111827;           /* Primary text */
```

### Typography System

#### Font Stack
```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

#### Type Scale
```css
--text-h1: 32px / 40px, weight 700;      /* Page titles */
--text-h2: 24px / 32px, weight 600;      /* Section titles, job titles */
--text-h3: 18px / 28px, weight 600;      /* Subsections */
--text-body-lg: 16px / 24px, weight 400; /* Card descriptions, inputs */
--text-body: 14px / 20px, weight 400;    /* Secondary info, metadata */
--text-body-sm: 12px / 16px, weight 400; /* Timestamps, captions */
--text-label: 14px / 20px, weight 500;   /* Form labels */
--text-tag: 12px / 16px, weight 500;     /* Tags, badges */
```

### Component Specifications

#### Buttons
- **Primary (Black)**: 16px text, 600 weight, 12px 24px padding, 8px radius
- **Secondary (White)**: 16px text, 600 weight, 12px 24px padding, 8px radius, 1px gray-200 border
- **Accent (Green)**: 14px text, 600 weight, 10px 20px padding, 6px radius
- **Danger (Red)**: 14px text, 600 weight, 10px 20px padding, 6px radius
- **Ghost (Black)**: 14px text, 500 weight, 8px 16px padding, 6px radius

#### Cards
- **Standard Job Card**: White bg, 1px gray-200 border, 12px radius, 20px padding
- **Featured Job Card**: White bg, 2px green border, 12px radius, 24px padding
- **Hover State**: Elevate shadow from level 1 to level 2

#### Input Fields
- **Text/Dropdown**: White bg, 1px gray-300 border, 8px radius, 12px 16px padding
- **Focus State**: Green border (2px), green focus ring (3px with 10% opacity)
- **Search Input**: 40px left padding for icon
- **File Upload**: White bg, 2px dashed gray-300 border, 8px radius, 32px padding
- **Slider**: Gray-200 track (4px height), green filled track, white thumb (16px) with green border

#### Badges & Tags
- **Featured Badge**: Yellow-300 bg, yellow-900 text, 12px text, 600 weight, 4px 12px padding, 12px radius
- **Salary Badge**: Gray-100 bg, gray-700 text, 13px text, 500 weight, 6px 12px padding, 6px radius
- **Job Type Tags**: Colored backgrounds (green-100, blue-100, gray-100), 12px text, 500 weight, 6px 12px padding, 16px radius (pill)

#### Navigation
- **Sidebar**: 200px width, white bg, 24px 16px padding, 1px gray-200 right border
- **Nav Items**: 14px text, 500 weight, 10px 12px padding, 6px radius
- **Active State**: Green-100 bg, green-800 text, green icon color

#### Modals
- **Container**: White bg, 12px radius, 24px padding, max-width 400px
- **Shadow**: Level 3 (0px 20px 25px rgba(0,0,0,0.15))
- **Backdrop**: rgba(0,0,0,0.5)

#### Toast Notifications
- **Container**: Gray-800 bg, white text, 14px text, 500 weight, 12px 16px padding, 8px radius
- **Position**: Bottom-left
- **Icon**: Green checkmark (20px), 12px gap from text
- **Animation**: Slide up 20px with fade (300ms ease-out)

### Spacing System
```css
--space-1: 4px;   /* Tight spacing */
--space-2: 8px;   /* Related elements (icon + text) */
--space-3: 12px;  /* Button padding, element gaps */
--space-4: 16px;  /* Card padding, form field spacing */
--space-5: 20px;  /* Card internal padding */
--space-6: 24px;  /* Large card padding, sections */
--space-8: 32px;  /* Large vertical spacing */
--space-12: 48px; /* Major section dividers */
```

### Shadow Levels
```css
--shadow-1: 0px 1px 3px rgba(0, 0, 0, 0.1);      /* Resting cards */
--shadow-2: 0px 4px 6px rgba(0, 0, 0, 0.1);      /* Hover elevation */
--shadow-3: 0px 20px 25px rgba(0, 0, 0, 0.15);   /* Modals */
--shadow-4: 0px 4px 6px rgba(0, 0, 0, 0.2);      /* Toasts */
```

### Animation Timings
```css
--transition-fast: 150ms ease-in-out;     /* Buttons, inputs */
--transition-medium: 200ms ease-in-out;   /* Cards, modals */
--transition-slow: 300ms ease-out;        /* Toasts, complex animations */
--easing-standard: cubic-bezier(0.4, 0, 0.2, 1);
```