import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactNode,
} from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "destructive";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
  leadingIcon?: ReactNode;
}

export function Button({
  variant = "secondary",
  size = "md",
  loading = false,
  leadingIcon,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`cf-button cf-button--${variant} cf-button--${size} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {leadingIcon && <span className="cf-button__icon">{leadingIcon}</span>}
      {loading ? "Please wait..." : children}
    </button>
  );
}

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: "article" | "section" | "div";
}

export function Card({
  as: Element = "article",
  className = "",
  ...props
}: CardProps) {
  return <Element className={`cf-card ${className}`} {...props} />;
}

interface AvatarProps {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg";
  alt?: string;
  className?: string;
}

export function Avatar({
  name,
  src,
  size = "md",
  alt = "",
  className = "",
}: AvatarProps) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <span
      className={`cf-avatar cf-avatar--${size} ${className}`}
      aria-label={alt || undefined}
    >
      {src ? (
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      ) : (
        <span aria-hidden="true">{initials || "C"}</span>
      )}
    </span>
  );
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "info" | "success" | "warning" | "error";
}

export function Badge({
  tone = "neutral",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`cf-badge cf-badge--${tone} ${className}`}
      {...props}
    />
  );
}

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "line" | "circle" | "card";
}

export function Skeleton({
  variant = "line",
  className = "",
  ...props
}: SkeletonProps) {
  return (
    <div
      className={`cf-skeleton cf-skeleton--${variant} ${className}`}
      aria-hidden="true"
      {...props}
    />
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  tone?: "neutral" | "error";
}

export function EmptyState({
  title,
  description,
  action,
  tone = "neutral",
}: EmptyStateProps) {
  return (
    <Card
      as="section"
      className={`cf-empty-state cf-empty-state--${tone}`}
      role={tone === "error" ? "alert" : "status"}
    >
      <h2>{title}</h2>
      <p>{description}</p>
      {action}
    </Card>
  );
}

interface ModalProps {
  open: boolean;
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
}

export function Modal({
  open,
  title,
  description,
  children,
  onClose,
}: ModalProps) {
  if (!open) return null;

  return (
    <div className="cf-modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="cf-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cf-modal-title"
        aria-describedby={description ? "cf-modal-description" : undefined}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="cf-modal__header">
          <div>
            <h2 id="cf-modal-title">{title}</h2>
            {description && (
              <p id="cf-modal-description">{description}</p>
            )}
          </div>
          <button
            type="button"
            className="cf-modal__close"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <span aria-hidden="true">×</span>
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}
