import { NavBar } from "@/components/NavBar";

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  headerRight?: React.ReactNode;
  noPadding?: boolean;
}

/**
 * Root layout: sticky top header + scrollable content + fixed bottom NavBar.
 * Mobile-first, max-width constrained for large screens.
 */
export function Layout({
  children,
  title,
  headerRight,
  noPadding = false,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top header */}
      {title && (
        <header className="sticky top-0 z-40 bg-card border-b border-border shadow-xs">
          <div className="flex items-center justify-between max-w-lg mx-auto px-4 h-14">
            <h1 className="text-base font-display font-semibold text-foreground tracking-tight">
              {title}
            </h1>
            {headerRight && (
              <div className="flex items-center gap-2">{headerRight}</div>
            )}
          </div>
        </header>
      )}

      {/* Scrollable content — padded bottom for NavBar */}
      <main
        className={
          noPadding
            ? "flex-1 pb-20 max-w-lg mx-auto w-full"
            : "flex-1 pb-20 max-w-lg mx-auto w-full px-4 py-4 space-y-4"
        }
      >
        {children}
      </main>

      {/* Branding footer — shown above NavBar on desktop, hidden on mobile scroll */}
      <footer className="hidden sm:block bg-muted/40 border-t border-border pb-20">
        <div className="max-w-lg mx-auto px-4 py-3 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline transition-smooth"
          >
            caffeine.ai
          </a>
        </div>
      </footer>

      <NavBar />
    </div>
  );
}
