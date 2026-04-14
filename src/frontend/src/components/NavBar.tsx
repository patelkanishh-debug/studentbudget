import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowLeftRight, LayoutDashboard, PiggyBank, User } from "lucide-react";

interface NavItem {
  to: string;
  label: string;
  icon: React.ElementType;
  ocid: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    to: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    ocid: "nav.dashboard_link",
  },
  {
    to: "/transactions",
    label: "Transactions",
    icon: ArrowLeftRight,
    ocid: "nav.transactions_link",
  },
  {
    to: "/savings",
    label: "Savings",
    icon: PiggyBank,
    ocid: "nav.savings_link",
  },
  { to: "/account", label: "Account", icon: User, ocid: "nav.account_link" },
];

export function NavBar() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-elevated safe-area-pb">
      <div className="flex items-stretch max-w-lg mx-auto">
        {NAV_ITEMS.map(({ to, label, icon: Icon, ocid }) => {
          const isActive =
            to === "/" ? currentPath === "/" : currentPath.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              data-ocid={ocid}
              className={cn(
                "relative flex flex-col items-center justify-center gap-0.5 flex-1 py-2.5 px-1 transition-smooth",
                "text-xs font-body min-h-[56px]",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "w-5 h-5 transition-smooth",
                  isActive ? "stroke-[2.5]" : "stroke-[1.8]",
                )}
              />
              <span className={cn("leading-none", isActive && "font-semibold")}>
                {label}
              </span>
              {isActive && (
                <span className="absolute top-0 w-8 h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
