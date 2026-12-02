# Citeface Design System Usage

Use the variables in `apps/web/src/styles/design-system.css` as the only source of truth for shared UI values.

## Typography

- Body text: `--cf-text-14` or `--cf-text-16`
- Secondary text: `--cf-text-12`
- Headings: `h1`, `h2`, and `h3` tokens
- Allowed weights: 400, 500, 600, and 700
- Body line-height: `--cf-leading-body`
- Heading line-height: `--cf-leading-heading`

## Colors

- Key actions: `--cf-primary` and `--cf-primary-hover`
- Light surfaces: `--cf-background`, `--cf-surface`, and `--cf-surface-raised`
- Text: `--cf-ink`, `--cf-text`, `--cf-muted`, and `--cf-subtle`
- Feedback: `--cf-success`, `--cf-warning`, `--cf-error`, and `--cf-info`
- Set `data-theme="dark"` on `:root` for an explicit dark theme.

## Spacing and shape

- Use `--cf-space-1` through `--cf-space-12` for layout spacing.
- Cards use `--cf-radius-card`.
- Media uses `--cf-radius-media`.
- Avatars and compact status elements use `--cf-radius-avatar` or `--cf-radius-pill`.

## Shared components

`apps/web/src/components/Ui.tsx` provides `Button`, `Card`, `Avatar`, `Badge`, `Skeleton`, `EmptyState`, and `Modal`.

- Prefer `Button` variants instead of page-specific button styles.
- Use `Avatar` for researcher and user identities.
- Use `Skeleton` for initial loading rather than spinners.
- Use `EmptyState` for no-data and recoverable error views.
