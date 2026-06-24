# Design Brief: SHUBH SCHOOL ERP — Blog Module

## Direction
Institutional prestige with editorial warmth. A blogging corner where students and alumni share stories, updates, and ideas within the trusted school ecosystem.

## Tone
Authoritative yet conversational. Navy-gold institutional backbone with card-based editorial layout for the blog feed.

## Differentiation
Blog cards feel like a community magazine inside a professional ERP — left navy stripe, gold accents, clean typography hierarchy.

## Color Palette
| Token | OKLCH | Role |
|-------|-------|------|
| background | 0.97 0.007 240 | Warm off-white, main canvas |
| foreground | 0.15 0.04 240 | Dark navy text |
| card | 1 0 0 | Pure white content containers |
| primary | 0.28 0.12 245 | Deep navy — authority, buttons |
| accent | 0.68 0.18 198 | Gold/amber — highlights, active |
| muted | 0.93 0.015 240 | Subtle grey for secondary |
| destructive | 0.52 0.22 25 | Red for moderation actions |

## Typography
- Display: Space Grotesk — blog post titles, page headings
- Body: DM Sans — excerpts, comments, meta text
- Mono: Geist Mono — moderation logs, timestamps
- Scale: post title `text-xl font-semibold`, excerpt `text-sm`, meta `text-sm text-muted-foreground`

## Elevation & Depth
- Blog cards: `shadow-sm` at rest, `shadow-elevated` on hover, subtle `border-primary/30` glow on hover
- Comment cards: `bg-muted/30` with `border-border`, no shadow
- Modals: `shadow-elevated` for create/edit post dialogs

## Structural Zones
| Zone | Background | Border | Notes |
|------|------------|--------|-------|
| Sidebar | Deep navy | — | Gold active state for Blog nav item |
| Blog Feed | bg-background | — | Card grid, 1-2 columns responsive |
| Post Detail | bg-background | — | Full post + comment thread below |
| Comment Thread | bg-muted/20 | border-t | Separated from post body |
| Moderation Log | bg-card | border | Admin-only, table view |

## Spacing & Rhythm
- Base 4px; blog cards 20px padding, 16px gap in grid
- Comment thread: 12px gap between comments
- Page header: 24px bottom margin

## Component Patterns
- Blog Post Card: `.blog-post-card` — white bg, left navy border stripe, title + meta + excerpt
- Comment Card: `.blog-comment-card` — muted bg, author + body + timestamp
- Badges: `.blog-draft-badge` (grey, border), `.blog-moderation-badge` (destructive tint)
- Author Avatar: `.blog-author-avatar` — initials in muted circle

## Motion
- Entrance: `.animate-fade-in` for feed load, `.animate-slide-up` for modals
- Hover: `blog-card-hover` keyframe lifts card 2px, shadow elevates
- Smooth: `transition-smooth` on all interactive elements

## Constraints
- No gradients; solid colors only
- No blur or glassmorphism
- No nested comment replies (flat thread only)
- No likes, reactions, or categories
- Author names link to alumni/student profile where available

## Signature Detail
Left navy border stripe on every blog card creates visual rhythm and anchors the feed to the institutional brand.
