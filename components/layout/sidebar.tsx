"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, GraduationCap, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

// ── Shared Types ───────────────────────────────────────────────────

export interface MenuChild {
  key: string;
  label: string;
  href: string;
}

export interface MenuItem {
  key: string;
  label: string;
  icon: React.ElementType;
  href?: string;
  children?: MenuChild[];
}

export interface SidebarUser {
  name: string;
  subtitle: string;
  initials: string;
}

export interface AppSidebarProps {
  /** Role-specific navigation items */
  menuItems: MenuItem[];
  /** Subtitle shown under "Skoolar" logo */
  roleLabel: string;
  /** Where the logo links to */
  homePath: string;
  /** Which menu group is expanded by default */
  defaultExpanded?: string;
  /** User info for the bottom card */
  user: SidebarUser;
  /** Show logout button */
  showLogout?: boolean;
  /** Handler for logout click */
  onLogout?: () => void;
}

// ── Helper: determine active key from pathname ─────────────────────

function getActiveKeyFromPath(
  pathname: string,
  menuItems: MenuItem[]
): string {
  // Check children first (more specific paths)
  for (const item of menuItems) {
    if (item.children) {
      for (const child of item.children) {
        if (pathname === child.href || pathname.startsWith(child.href + "/")) {
          return child.key;
        }
      }
    }
  }
  // Fallback: check top-level items (exact match for home paths)
  for (const item of menuItems) {
    if (item.href && pathname === item.href) return item.key;
  }
  return "";
}

function getExpandedParentsFromPath(
  pathname: string,
  menuItems: MenuItem[],
  fallback?: string
): string[] {
  const expanded: string[] = [];
  for (const item of menuItems) {
    if (item.children) {
      for (const child of item.children) {
        if (pathname === child.href || pathname.startsWith(child.href + "/")) {
          expanded.push(item.key);
        }
      }
    }
  }
  return expanded.length > 0 ? expanded : fallback ? [fallback] : [];
}

// ════════════════════════════════════════════════════════════════════
// ── APP SIDEBAR COMPONENT ──────────────────────────────────────────
// ════════════════════════════════════════════════════════════════════

export function AppSidebar({
  menuItems,
  roleLabel,
  homePath,
  defaultExpanded,
  user,
  showLogout = true,
  onLogout,
}: AppSidebarProps) {
  const pathname = usePathname();
  const activeItem = getActiveKeyFromPath(pathname, menuItems);

  const [expandedMenus, setExpandedMenus] = useState<string[]>(() =>
    getExpandedParentsFromPath(pathname, menuItems, defaultExpanded)
  );

  function toggleMenu(key: string) {
    setExpandedMenus((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }

  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-card">
      {/* ── Logo ────────────────────────────────────── */}
      <Link href={homePath} className="flex items-center gap-2.5 px-5 py-5">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <GraduationCap className="size-5" />
        </div>
        <div>
          <p className="text-sm font-bold leading-tight tracking-tight">
            Skoolar
          </p>
          <p className="text-[0.65rem] text-muted-foreground leading-tight">
            {roleLabel}
          </p>
        </div>
      </Link>

      <Separator />

      {/* ── Navigation ──────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="grid gap-0.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedMenus.includes(item.key);
            const hasChildren = !!item.children?.length;
            const isParentActive =
              hasChildren &&
              item.children!.some((c) => c.key === activeItem);
            const isTopActive = !hasChildren && activeItem === item.key;

            return (
              <li key={item.key}>
                {/* Parent button / link */}
                {hasChildren ? (
                  <button
                    onClick={() => toggleMenu(item.key)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isParentActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "size-3.5 transition-transform duration-200",
                        isExpanded && "rotate-180"
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href!}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isTopActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                  </Link>
                )}

                {/* Children */}
                {hasChildren && isExpanded && (
                  <ul className="mt-0.5 ml-4 grid gap-0.5 border-l border-border pl-3">
                    {item.children!.map((child) => (
                      <li key={child.key}>
                        <Link
                          href={child.href}
                          className={cn(
                            "flex w-full items-center rounded-md px-2.5 py-1.5 text-[0.8rem] transition-colors",
                            activeItem === child.key
                              ? "bg-primary/10 font-medium text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── Footer ──────────────────────────────────── */}
      <Separator />
      <div className="px-4 py-3 space-y-2">
        <div className="flex items-center gap-2.5 px-1">
          <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
            {user.initials}
          </div>
          <div className="grid gap-0.5">
            <p className="text-xs font-medium leading-tight">{user.name}</p>
            <p className="text-[0.65rem] text-muted-foreground leading-tight">
              {user.subtitle}
            </p>
          </div>
        </div>
        {showLogout && (
          <button 
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
          >
            <LogOut className="size-3.5" />
            Keluar
          </button>
        )}
        <p className="text-[0.6rem] text-muted-foreground/60 pt-1">
          © 2026 Skoolar v0.1.0
        </p>
      </div>
    </aside>
  );
}
