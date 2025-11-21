# Design System - AI Job Board

## Overview
The design follows a modern, clean aesthetic with a focus on usability and clarity. The interface employs a minimalist approach with subtle shadows, rounded corners, and a neutral color palette accented by vibrant brand colors. The design emphasizes whitespace, clear visual hierarchy, and consistent component styling across the application.

## Color Palette

### Primary Colors
- **Black**: `#000000` - Used for primary buttons (Apply Now, Post a Job) and primary text
- **Green Brand**: `#10B981` (Emerald-500) - Primary brand color, used for success states, checkmarks, active navigation items, and the Apply button

### Secondary Colors
- **Gray-50**: `#F9FAFB` - Light background for cards and surfaces
- **Gray-100**: `#F3F4F6` - Slightly darker surface color, used for secondary buttons (Save Job, Cancel)
- **Gray-200**: `#E5E7EB` - Border color for inputs and cards
- **Gray-300**: `#D1D5DB` - Inactive slider track, disabled states
- **Gray-600**: `#4B5563` - Secondary text color
- **Gray-700**: `#374151` - Tertiary text, placeholder text
- **Gray-900**: `#111827` - Primary text color (headings, body text)

### Accent Colors
- **Yellow/Gold**: `#FCD34D` (Yellow-300) - Featured badge background
- **Green Accent**: `#34D399` (Emerald-400) - Lighter green for hover states and highlights

### Functional Colors
- **Success**: `#10B981` (Green) - Success toast, checkmarks, confirmed actions
- **Error/Danger**: `#EF4444` (Red-500) - Delete button, error states
- **Warning**: `#F59E0B` (Amber-500) - Warning states (if needed)
- **Info**: `#3B82F6` (Blue-500) - Informational elements

### Backgrounds & Surfaces
- **Page Background**: `#F3F4F6` (Gray-100) - Main page background
- **Card Background**: `#FFFFFF` - White cards with subtle shadows
- **Sidebar Background**: `#FFFFFF` - White sidebar
- **Featured Card Border**: `#10B981` (Green) - 2px border for featured job cards
- **Modal Backdrop**: `rgba(0, 0, 0, 0.5)` - Semi-transparent black

### Text Colors
- **Primary Text**: `#111827` (Gray-900) - Headings, primary content
- **Secondary Text**: `#6B7280` (Gray-500) - Supporting text, metadata
- **Tertiary Text**: `#9CA3AF` (Gray-400) - Placeholder text, disabled text
- **Link Text**: `#000000` - Navigation links default to black
- **Active Link**: `#10B981` - Active navigation state

## Typography

### Font Families
- **Primary Font**: Inter (sans-serif) - Used throughout the interface
- **Fallback**: system-ui, -apple-system, sans-serif

### Font Weights
- **Regular (400)**: Body text, secondary information
- **Medium (500)**: Navigation items, form labels, tags
- **Semibold (600)**: Job titles, card headings, button text
- **Bold (700)**: Page headings, modal titles

### Text Styles

#### Headings
- **H1 (Page Title)**:
  - Font size: 32px
  - Font weight: 700
  - Line height: 40px
  - Example: "Job Search", "Applications"

- **H2 (Section Title)**:
  - Font size: 24px
  - Font weight: 600
  - Line height: 32px
  - Example: "Senior Product Designer"

- **H3 (Subsection)**:
  - Font size: 18px
  - Font weight: 600
  - Line height: 28px
  - Example: "About", "Careers"

#### Body Text
- **Body Large**:
  - Font size: 16px
  - Font weight: 400
  - Line height: 24px
  - Usage: Card descriptions, form inputs

- **Body Regular**:
  - Font size: 14px
  - Font weight: 400
  - Line height: 20px
  - Usage: Secondary information, metadata

- **Body Small**:
  - Font size: 12px
  - Font weight: 400
  - Line height: 16px
  - Usage: Timestamps, footer text, captions

#### Labels & Tags
- **Label**:
  - Font size: 14px
  - Font weight: 500
  - Line height: 20px
  - Example: "Email Address", "Experience Level"

- **Tag Text**:
  - Font size: 12px
  - Font weight: 500
  - Line height: 16px
  - Example: "Remote", "Python", "Contract"

## Component Styles

### Buttons

#### Primary Button (Apply Now, Post a Job)
- Background: `#000000` (Black)
- Text color: `#FFFFFF` (White)
- Font size: 16px
- Font weight: 600
- Padding: 12px 24px
- Border radius: 8px
- Border: none
- Hover: `#1F2937` (Gray-800)
- Active: `#374151` (Gray-700)
- Disabled: `#9CA3AF` with 50% opacity

#### Secondary Button (Save Job, Cancel)
- Background: `#FFFFFF` (White)
- Text color: `#374151` (Gray-700)
- Font size: 16px
- Font weight: 600
- Padding: 12px 24px
- Border radius: 8px
- Border: 1px solid `#E5E7EB` (Gray-200)
- Hover: Background `#F9FAFB` (Gray-50)
- Active: Background `#F3F4F6` (Gray-100)

#### Accent Button (Apply on featured card)
- Background: `#10B981` (Green)
- Text color: `#FFFFFF` (White)
- Font size: 14px
- Font weight: 600
- Padding: 10px 20px
- Border radius: 6px
- Border: none
- Hover: `#059669` (Emerald-600)

#### Danger Button (Delete)
- Background: `#EF4444` (Red-500)
- Text color: `#FFFFFF` (White)
- Font size: 14px
- Font weight: 600
- Padding: 10px 20px
- Border radius: 6px
- Border: none
- Hover: `#DC2626` (Red-600)

#### Ghost Button (Clear Filters)
- Background: `#000000` (Black)
- Text color: `#FFFFFF` (White)
- Font size: 14px
- Font weight: 500
- Padding: 8px 16px
- Border radius: 6px
- Smaller size for utility actions

### Cards

#### Job Card (Standard)
- Background: `#FFFFFF`
- Border: 1px solid `#E5E7EB` (Gray-200)
- Border radius: 12px
- Padding: 20px
- Shadow: 0px 1px 3px rgba(0, 0, 0, 0.1)
- Hover: Shadow increases to 0px 4px 6px rgba(0, 0, 0, 0.1)

#### Featured Job Card
- Background: `#FFFFFF`
- Border: 2px solid `#10B981` (Green)
- Border radius: 12px
- Padding: 24px
- Shadow: 0px 2px 4px rgba(0, 0, 0, 0.1)
- Yellow "Featured" badge in top-right corner

#### Application Status Cards
- Background: `#FFFFFF`
- Border: 1px solid `#E5E7EB`
- Border radius: 8px
- Padding: 16px
- Sections separated by subtle dividers

### Input Fields

#### Text Input (Email Address)
- Background: `#FFFFFF`
- Border: 1px solid `#D1D5DB` (Gray-300)
- Border radius: 8px
- Padding: 12px 16px
- Font size: 14px
- Placeholder color: `#9CA3AF` (Gray-400)
- Focus state: Border color `#10B981` (Green), 2px width
- Focus ring: 0px 0px 0px 3px rgba(16, 185, 129, 0.1)

#### Dropdown (Experience Level)
- Background: `#FFFFFF`
- Border: 1px solid `#D1D5DB` (Gray-300)
- Border radius: 8px
- Padding: 12px 16px
- Font size: 14px
- Dropdown arrow: Gray-600
- Focus state: Same as text input

#### Text Area (Cover Letter)
- Background: `#FFFFFF`
- Border: 1px solid `#D1D5DB` (Gray-300)
- Border radius: 8px
- Padding: 12px 16px
- Font size: 14px
- Min height: 120px
- Resize: vertical

#### Search Input
- Background: `#FFFFFF`
- Border: 1px solid `#E5E7EB` (Gray-200)
- Border radius: 8px
- Padding: 10px 16px 10px 40px (space for search icon)
- Font size: 14px
- Search icon: Gray-400, positioned left

#### File Upload (Drag & Drop)
- Background: `#FFFFFF`
- Border: 2px dashed `#D1D5DB` (Gray-300)
- Border radius: 8px
- Padding: 32px
- Text color: `#6B7280` (Gray-500)
- Icon: Cloud upload, Gray-400
- Hover: Border color `#10B981` (Green)
- Success state: Shows filename with green checkmark

#### Slider (Salary Range)
- Track: `#E5E7EB` (Gray-200), height 4px
- Filled track: `#10B981` (Green)
- Thumb: `#FFFFFF` with `#10B981` border, 16px diameter
- Thumb shadow: 0px 1px 2px rgba(0, 0, 0, 0.2)

#### Checkbox (Job Type)
- Unchecked: `#FFFFFF` background, 1px solid `#D1D5DB`
- Checked: `#10B981` background with white checkmark
- Size: 18px x 18px
- Border radius: 4px
- Label spacing: 8px

### Badges & Tags

#### Featured Badge
- Background: `#FCD34D` (Yellow-300)
- Text color: `#78350F` (Yellow-900)
- Font size: 12px
- Font weight: 600
- Padding: 4px 12px
- Border radius: 12px (pill shape)
- Icon: Star icon before text

#### Salary Range Badge
- Background: `#F3F4F6` (Gray-100)
- Text color: `#374151` (Gray-700)
- Font size: 13px
- Font weight: 500
- Padding: 6px 12px
- Border radius: 6px

#### Job Type Tags (Remote, Python, Contract)
- **Remote Tag**:
  - Background: `#D1FAE5` (Green-100)
  - Text color: `#065F46` (Green-800)

- **Python Tag**:
  - Background: `#DBEAFE` (Blue-100)
  - Text color: `#1E40AF` (Blue-800)

- **Contract Tag**:
  - Background: `#F3F4F6` (Gray-100)
  - Text color: `#374151` (Gray-700)

- **Common Properties**:
  - Font size: 12px
  - Font weight: 500
  - Padding: 6px 12px
  - Border radius: 16px (pill shape)
  - No border

### Icons
- **Style**: Outline icons (Heroicons or similar)
- **Sizes**:
  - Small: 16px (tags, inline icons)
  - Medium: 20px (navigation, form fields)
  - Large: 24px (page actions, headers)
- **Color**: Inherits from parent or `#6B7280` (Gray-500) by default
- **Stroke width**: 2px
- **Usage**: Search icon, dashboard icon, bookmark, settings, notification bell, star (featured), cloud upload, checkmark

### Navigation

#### Sidebar Navigation
- Background: `#FFFFFF`
- Width: 200px
- Padding: 24px 16px
- Border right: 1px solid `#E5E7EB` (Gray-200)

#### Navigation Items
- **Default State**:
  - Text color: `#374151` (Gray-700)
  - Font size: 14px
  - Font weight: 500
  - Padding: 10px 12px
  - Border radius: 6px
  - Icon + text layout with 8px gap

- **Hover State**:
  - Background: `#F9FAFB` (Gray-50)

- **Active State** (Applications):
  - Background: `#D1FAE5` (Green-100)
  - Text color: `#065F46` (Green-800)
  - Icon color: `#10B981` (Green)

#### Brand Logo (AI Jobs)
- Icon + text layout
- Font size: 18px
- Font weight: 600
- Margin bottom: 32px

#### User Profile (Footer)
- Avatar: 40px circular
- Name: 14px, medium weight
- Exit icon: 20px, gray

### Modals & Dialogs

#### Delete Confirmation Modal
- Background: `#FFFFFF`
- Border radius: 12px
- Padding: 24px
- Shadow: 0px 20px 25px rgba(0, 0, 0, 0.15)
- Max width: 400px

- **Title**:
  - Font size: 20px
  - Font weight: 700
  - Color: `#111827`
  - Margin bottom: 8px

- **Description**:
  - Font size: 14px
  - Color: `#6B7280`
  - Margin bottom: 20px

- **Button Layout**:
  - Horizontal flex with 12px gap
  - Cancel (secondary) + Delete (danger)

### Toast Notifications

#### Success Toast (Profile updated successfully)
- Background: `#1F2937` (Gray-800)
- Text color: `#FFFFFF`
- Font size: 14px
- Font weight: 500
- Padding: 12px 16px
- Border radius: 8px
- Icon: Green checkmark in circle (`#10B981`)
- Icon size: 20px
- Gap between icon and text: 12px
- Shadow: 0px 4px 6px rgba(0, 0, 0, 0.2)
- Position: Bottom-left
- Animation: Slide up and fade in
- Duration visible: 3-5 seconds

### Empty States

#### No Jobs Found
- Background: `#FFFFFF`
- Border radius: 12px
- Padding: 48px
- Shadow: 0px 1px 3px rgba(0, 0, 0, 0.1)
- Centered content

- **Illustration**:
  - Cardboard box illustration
  - Size: ~120px
  - Colors: Tan/beige tones
  - Margin bottom: 16px

- **Heading**:
  - Text: "No jobs found"
  - Font size: 20px
  - Font weight: 700
  - Color: `#111827`
  - Margin bottom: 8px

- **Subtext**:
  - Text: "Try adjusting your filters."
  - Font size: 14px
  - Color: `#6B7280`
  - Margin bottom: 20px

- **CTA Button**:
  - Black ghost button
  - Text: "Clear Filters"

### Search & Filters

#### Search Bar (Main)
- Background: `#FFFFFF`
- Border: 1px solid `#E5E7EB`
- Border radius: 8px
- Padding: 10px 16px 10px 40px
- Full width (within container)
- Search icon positioned left
- Placeholder: "Search jobs, companies, or keywords..."

#### Filter Sidebar (Job Search)
- Background: `#FFFFFF`
- Border radius: 12px
- Padding: 20px
- Shadow: 0px 1px 3px rgba(0, 0, 0, 0.1)
- Width: 280px

#### Filter Sections
- Section title: 14px, semibold, `#111827`
- Section spacing: 24px between sections
- Label spacing: 8px from input

#### Salary Range Slider
- Label display: Two badges showing min/max
- Badge style: Gray-600 background, white text
- Slider below labels with 12px margin

## Spacing System

- **4px**: Internal icon padding, tight element spacing
- **8px**: Gap between related elements (icon + text, checkbox + label)
- **12px**: Standard padding in buttons, input fields, gaps in button groups
- **16px**: Standard padding in cards, spacing between form fields
- **20px**: Card internal padding, section spacing
- **24px**: Large card padding, spacing between major sections
- **32px**: Large vertical spacing, logo margin bottom
- **48px**: Empty state padding, major section dividers

## Border Radius

- **4px**: Checkboxes
- **6px**: Small buttons (Clear Filters), navigation items, salary badges
- **8px**: Standard inputs, dropdowns, text areas, cards, modals
- **12px**: Job cards, feature cards, toasts, badges (pills use 16px+)
- **16px**: Tags (pill shape)
- **Full (50%)**: Circular elements (avatars, badge pills with equal height/width)

## Shadows

### Elevation Levels

#### Level 1 (Resting)
- Box shadow: `0px 1px 3px rgba(0, 0, 0, 0.1)`
- Usage: Default card state, sidebar

#### Level 2 (Hover)
- Box shadow: `0px 4px 6px rgba(0, 0, 0, 0.1)`
- Usage: Card hover state, raised elements

#### Level 3 (Modal)
- Box shadow: `0px 20px 25px rgba(0, 0, 0, 0.15)`
- Usage: Modals, overlays

#### Level 4 (Toast)
- Box shadow: `0px 4px 6px rgba(0, 0, 0, 0.2)`
- Usage: Toast notifications

## Animations & Transitions

### Button Hover Effects
- Transition: `all 150ms ease-in-out`
- Properties: background-color, border-color, box-shadow

### Card Hover Effects
- Transition: `box-shadow 200ms ease-in-out`
- Shadow increases from level 1 to level 2

### Modal Animations
- Backdrop: Fade in over 200ms
- Modal: Scale from 0.95 to 1.0 with fade over 200ms
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)`

### Toast Animations
- Entry: Slide up 20px with fade over 300ms
- Exit: Fade out over 200ms
- Easing: `ease-out`

### Input Focus
- Transition: `border-color 150ms ease-in-out, box-shadow 150ms ease-in-out`
- Focus ring appears with border color change

## Layout Patterns

### Grid System

#### Job Card Grid
- Columns: 1 column (mobile), 2 columns (tablet 768px+), 3 columns (desktop 1280px+)
- Gap: 20px between cards
- Container max-width: 1280px

#### Two-Column Layout
- Sidebar: 200px fixed width
- Content area: Flexible, min 600px
- Gap: 0 (sidebar has border)

### Container Widths
- **Max content width**: 1440px
- **Sidebar width**: 200px
- **Filter sidebar width**: 280px
- **Content area padding**: 32px (desktop), 16px (mobile)
- **Card max width**: 400px (for modal cards)

### Responsive Breakpoints (Inferred)
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px - 1440px
- **Large desktop**: > 1440px

## Design Principles Observed

### 1. Modern Minimalism
- Clean, uncluttered interfaces with generous whitespace
- Subtle shadows and borders rather than heavy visual elements
- Focus on content hierarchy and readability

### 2. Consistency
- Consistent border radius across components (8px standard, 12px for cards)
- Uniform spacing scale (4/8/12/16/24/32/48px)
- Predictable color usage (green for success/primary, red for danger, gray for neutral)

### 3. Visual Hierarchy
- Clear typographic scale from body text to headings
- Strategic use of font weight (regular body, semibold titles, bold headings)
- Color contrast for emphasis (black buttons, green accents)

### 4. Accessibility Considerations
- Sufficient color contrast ratios
- Clear focus states on interactive elements
- Icon + text labels in navigation
- Readable font sizes (minimum 12px)

### 5. Whitespace Usage
- Generous padding in cards (20-24px)
- Comfortable spacing between elements (12-16px)
- Breathing room around major sections (32-48px)

### 6. Component Reusability
- Modular button variants (primary, secondary, ghost, danger)
- Consistent card structure across different contexts
- Standardized input field styling

### 7. Feedback & States
- Clear hover states on interactive elements
- Success feedback via toast notifications
- Loading and empty states designed
- Destructive action confirmation (delete modal)

### 8. Brand Identity
- Green (`#10B981`) as primary brand color throughout
- Black for authority and prominence (primary buttons, headers)
- Yellow for featured content highlighting
- Consistent iconography style (outline icons)

---

This design system provides a comprehensive foundation for implementing the AI Job Board interface. All measurements and colors have been extracted from the provided design assets and can be directly translated into code using Tailwind CSS utilities or custom CSS variables.