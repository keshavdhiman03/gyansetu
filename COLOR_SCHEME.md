# GyanSetu Color Scheme

## Color Palette Overview

The GyanSetu design uses a modern, sophisticated dark theme with vibrant accent colors that create visual hierarchy and guide user attention.

## Primary Colors

### Brand Colors (Indigo)
- **Primary**: `#6366f1` - Main brand color (buttons, links, highlights)
- **Hover**: `#4f46e5` - Darker shade for hover states
- **Light**: `#818cf8` - Lighter tint for subtle accents
- **Dark**: `#3730a3` - Deep shade for emphasis

**Usage**: Primary CTAs, active states, important links, focus indicators

### Accent Colors
- **Amber**: `#f59e0b` - Warm accent for highlights
- **Success/Green**: `#10b981` - Success states, positive indicators
- **Error/Red**: `#ef4444` - Error states, warnings

## Background Colors

### Dark Theme Base
- **Primary BG**: `#0f172a` - Main background (slate-900)
- **Secondary BG**: `#1e293b` - Elevated surfaces, cards (slate-800)
- **Tertiary BG**: `#334155` - Hover states, dividers (slate-700)

**Usage**: Creates depth through layering

## Text Colors

- **Primary Text**: `#f1f5f9` - Headings, important text (slate-100)
- **Secondary Text**: `#cbd5e1` - Body text, descriptions (slate-300)
- **Muted Text**: `#94a3b8` - Less important text, labels (slate-400)

## Borders & Strokes

- **Default Border**: `#334155` - Standard borders
- **Light Border**: `#475569` - Hover borders
- **Accent Border**: `#6366f1` - Focus, active borders

## Gradients

### Brand Gradient
```css
linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)
```
Indigo → Violet gradient for premium feel

### Accent Gradient
```css
linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)
```
Amber → Red for warm accents

### Success Gradient
```css
linear-gradient(135deg, #10b981 0%, #14b8a6 100%)
```
Green → Teal for positive indicators

## Shadows

- **Small**: `0 1px 3px rgba(0, 0, 0, 0.3)`
- **Medium**: `0 4px 16px rgba(0, 0, 0, 0.4)`
- **Large**: `0 10px 40px rgba(0, 0, 0, 0.5)`
- **Brand Shadow**: `0 8px 24px rgba(99, 102, 241, 0.3)` - Glowing brand effect

## Effects

### Focus Ring
```css
box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.4);
```

### Glow Effect
```css
box-shadow: 0 0 20px rgba(99, 102, 241, 0.4);
```

## Component-Specific Colors

### Cards
- Background: Gradient `#1e293b → #0f172a`
- Border: `#334155`
- Hover: Lift with increased shadow

### Buttons (Primary)
- Background: Brand gradient
- Shadow: Brand shadow with glow
- Hover: Lift + enhanced shadow

### Buttons (Outline)
- Background: Transparent
- Border: `#334155`
- Hover: Border `#6366f1`, background `rgba(99, 102, 241, 0.1)`

### Inputs
- Background: `#1e293b`
- Border: `#334155`
- Focus: Border `#6366f1` + focus ring

### Navigation
- Background: `rgba(15, 23, 42, 0.9)` with blur
- Border bottom: `#334155`
- Links: `#cbd5e1` → `#f1f5f9` on hover

## Accessibility Notes

- All text colors meet WCAG AA contrast requirements against their backgrounds
- Focus indicators use 3px ring for visibility
- Hover states include both color AND transform changes for motion-reduction support
- Success/error states use color + icons for colorblind accessibility

## Implementation

All colors are defined as CSS custom properties in `src/styles.css`:

```css
:root {
  --brand: #6366f1;
  --text-primary: #f1f5f9;
  /* ... etc */
}
```

Components reference these variables:
```css
.button {
  background: var(--brand);
  color: var(--text-primary);
}
```

## Color Psychology

- **Indigo/Purple** - Trust, wisdom, creativity (education-focused)
- **Amber** - Energy, optimism, warmth (encouragement)
- **Green** - Success, growth, progress (learning outcomes)
- **Dark backgrounds** - Focus, sophistication, reduced eye strain

## Before & After

### Old Scheme
- Bright blue `#165DFF` - Too saturated
- Gray backgrounds - Lacked depth
- Limited hierarchy

### New Scheme
- Refined indigo `#6366f1` - Elegant, modern
- Layered slate backgrounds - Visual depth
- Clear hierarchy through color, shadows, and gradients

---

For best results, use the color variables rather than hardcoded hex values. This maintains consistency and makes theme changes easier.
