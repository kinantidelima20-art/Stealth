import { Link, router, usePage } from '@inertiajs/react';
import {
  Activity,
  AppWindow,
  BookOpen,
  Bot,
  ChevronsLeft,
  ChevronsRight,
  Database,
  Globe,
  HardDrive,
  LayoutDashboard,
  Menu,
  Moon,
  Rocket,
  ScrollText,
  Search,
  Settings,
  Sun,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
} from 'motion/react';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import { UserMenu } from '../components/arc/user-menu/user-menu';
import { Button } from '../components/ui/button';
import { cn } from '../lib/utils';

type AuthUser = {
  name: string;
  email: string;
  role: string;
  avatarUrl: string;
};

type NavItem = {
  label: string;
  icon: LucideIcon;
  href?: string;
  external?: boolean;
  exact?: boolean;
};

type NavGroup = { title: string; items: NavItem[] };

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0.17 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20 13.5029L13.334 20.1699H0V6.83691L6.66602 0.169922H20V13.5029ZM6.66602 5.50488H14.666V13.5049H16V4.16992H6.66602V5.50488ZM6.66602 13.5029H13.332V6.83691H6.66602V13.5029ZM6.66602 2.83594H17.332V13.5029H18.666V1.50195H6.66602V2.83594Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ThemeToggle({
  collapsed = false,
  showLabel = false,
}: {
  collapsed?: boolean;
  showLabel?: boolean;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === 'dark';
  const labeled = showLabel && !collapsed;

  return (
    <Button
      type="button"
      role={labeled ? 'switch' : undefined}
      aria-checked={labeled ? dark : undefined}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={
        labeled
          ? undefined
          : dark
            ? 'Switch to light theme'
            : 'Switch to dark theme'
      }
      title={
        labeled
          ? undefined
          : dark
            ? 'Switch to light theme'
            : 'Switch to dark theme'
      }
      variant="ghost"
      size={labeled ? 'nav' : 'icon'}
      className={labeled ? 'w-full justify-between px-2.5' : undefined}
    >
      <span className="flex items-center gap-2.5">
        {labeled || !dark ? (
          <Moon className="size-4 shrink-0" aria-hidden="true" />
        ) : (
          <Sun className="size-4 shrink-0" aria-hidden="true" />
        )}
        {labeled && <span>Dark mode</span>}
      </span>
      {labeled && (
        <span
          aria-hidden="true"
          className={cn(
            'relative h-5 w-9 shrink-0 rounded-full transition-colors',
            dark ? 'bg-sidebar-primary' : 'bg-sidebar-accent',
          )}
        >
          <span
            className={cn(
              'absolute top-0.5 left-0.5 size-4 rounded-full bg-sidebar-foreground shadow-sm transition-transform',
              dark && 'translate-x-4',
            )}
          />
        </span>
      )}
    </Button>
  );
}

const itemClass = (active: boolean, collapsed: boolean) =>
  cn(
    'group relative flex h-8 items-center gap-2.5 rounded-md text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring',
    collapsed ? 'justify-center px-2' : 'px-2.5',
    active
      ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
      : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
  );

function NavLink({
  item,
  active,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;
  const inner = (
    <>
      {active && (
        <span
          aria-hidden="true"
          className={`absolute top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full bg-sidebar-foreground ${
            collapsed ? 'left-0' : '-left-2.5'
          }`}
        />
      )}
      <Icon
        className="size-4 shrink-0"
        strokeWidth={active ? 2.2 : 1.8}
        aria-hidden="true"
      />
      {!collapsed && (
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
      )}
      {collapsed && <span className="sr-only">{item.label}</span>}
      {!collapsed && !item.href && (
        <span className="rounded-sm bg-sidebar-accent px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-sidebar-foreground/50 uppercase">
          Soon
        </span>
      )}
    </>
  );

  if (!item.href) {
    return (
      <span
        aria-disabled="true"
        title={collapsed ? `${item.label} (coming soon)` : undefined}
        className={`${itemClass(false, collapsed)} cursor-not-allowed opacity-60`}
      >
        {inner}
      </span>
    );
  }

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noreferrer"
        title={collapsed ? item.label : undefined}
        className={itemClass(active, collapsed)}
        onClick={onNavigate}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      title={collapsed ? item.label : undefined}
      className={itemClass(active, collapsed)}
      onClick={onNavigate}
    >
      {inner}
    </Link>
  );
}

function SidebarContent({
  collapsed,
  onNavigate,
  onToggleCollapse,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
  onToggleCollapse?: () => void;
}) {
  const page = usePage();
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const props = page.props as { name?: unknown; auth?: AuthUser };
  const appName = typeof props.name === 'string' ? props.name : 'Stealth';
  const user = props.auth;
  const isAdmin = user?.role === 'admin';
  const url = page.url.split('?')[0];
  const themePreference =
    theme === 'light' || theme === 'dark' || theme === 'system'
      ? theme
      : 'system';

  const groups: NavGroup[] = isAdmin
    ? [
        {
          title: 'Platform',
          items: [
            {
              label: 'Overview',
              icon: LayoutDashboard,
              href: '/admin',
              exact: true,
            },
            { label: 'Users', icon: Users, href: '/admin/users' },
            { label: 'AI', icon: Bot, href: '/admin/ai' },
            { label: 'Usage', icon: Activity },
          ],
        },
        {
          title: 'System',
          items: [
            { label: 'Deployments', icon: Rocket },
            { label: 'Logs', icon: ScrollText },
            { label: 'Settings', icon: Settings },
          ],
        },
      ]
    : [
        {
          title: 'Workspace',
          items: [
            {
              label: 'Overview',
              icon: LayoutDashboard,
              href: '/dashboard',
              exact: true,
            },
            { label: 'AI Agent', icon: Bot, href: '/agent' },
          ],
        },
        {
          title: 'Deploy',
          items: [
            { label: 'Applications', icon: AppWindow },
            { label: 'Databases', icon: Database },
            { label: 'Storage', icon: HardDrive, href: '/storage' },
            {
              label: 'Deployments',
              icon: Rocket,
              href: '/deployments',
            },
            { label: 'Domains', icon: Globe },
          ],
        },
        {
          title: 'Operate',
          items: [
            { label: 'Monitoring', icon: Activity },
            { label: 'Logs', icon: ScrollText },
            { label: 'Settings', icon: Settings },
          ],
        },
      ];

  const general: NavItem[] = [
    {
      label: 'Documentation',
      icon: BookOpen,
      href: 'https://laravel.com/cloud/docs',
      external: true,
    },
  ];

  const isActive = (item: NavItem) =>
    Boolean(item.href) &&
    !item.external &&
    (url === item.href || (!item.exact && url.startsWith(`${item.href}/`)));

  const normalizedQuery = query.trim().toLowerCase();
  const matches = (item: NavItem) =>
    item.label.toLowerCase().includes(normalizedQuery);
  const visibleGroups = normalizedQuery
    ? groups
        .map((group) => ({
          ...group,
          items: group.items.filter(matches),
        }))
        .filter((group) => group.items.length > 0)
    : groups;
  const visibleGeneral = normalizedQuery ? general.filter(matches) : general;
  const hasResults = visibleGroups.length > 0 || visibleGeneral.length > 0;
  const handleNavigate = () => {
    setQuery('');
    onNavigate?.();
  };

  return (
    <div className="flex h-full flex-col">
      {/* Brand + collapse */}
      <div
        className={`flex h-14 shrink-0 items-center border-b border-sidebar-border ${
          collapsed ? 'justify-center px-2' : 'px-4'
        }`}
      >
        <Link
          href="/"
          aria-label={`${appName} home`}
          className="flex min-w-0 items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          onClick={onNavigate}
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <BrandMark className="size-4" />
          </span>
          {!collapsed && (
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-semibold tracking-tight text-sidebar-foreground">
                {appName}
              </span>
              <span className="block text-[11px] text-sidebar-foreground/50">
                {isAdmin ? 'Admin console' : 'Cloud workspace'}
              </span>
            </span>
          )}
        </Link>
        {onToggleCollapse && !collapsed && (
          <Button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            variant="ghost"
            size="iconSm"
            className="ml-auto text-sidebar-foreground/50"
          >
            <ChevronsLeft className="size-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      {/* Search */}
      {!collapsed ? (
        <div className="shrink-0 px-3 pt-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-sidebar-foreground/40"
              aria-hidden="true"
            />
            <input
              ref={searchRef}
              type="search"
              data-sidebar-search
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  setQuery('');
                  searchRef.current?.blur();
                }
              }}
              placeholder="Search..."
              aria-label="Search sidebar"
              className="h-8 w-full rounded-md border border-sidebar-border bg-sidebar-accent/50 pr-11 pl-8 text-sm text-sidebar-foreground outline-none placeholder:text-sidebar-foreground/40 focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rounded border border-sidebar-border bg-sidebar px-1.5 py-0.5 font-mono text-[10px] text-sidebar-foreground/40">
              ⌘K
            </kbd>
          </div>
        </div>
      ) : (
        onToggleCollapse && (
          <div className="flex shrink-0 justify-center px-2 pt-3">
            <Button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Search"
              title="Search (Ctrl+K)"
              variant="ghost"
              size="icon"
              className="size-8 text-sidebar-foreground/50"
            >
              <Search className="size-4" aria-hidden="true" />
            </Button>
          </div>
        )
      )}

      {/* Nav */}
      <nav
        aria-label="Dashboard"
        className={`min-h-0 flex-1 overflow-y-auto py-4 ${
          collapsed ? 'px-2' : 'px-3'
        }`}
      >
        {visibleGroups.map((group, i) => (
          <div key={group.title} className={i > 0 ? 'mt-6' : undefined}>
            {collapsed ? (
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-px w-6 bg-sidebar-border"
              />
            ) : (
              <p className="px-2.5 pb-1.5 font-mono text-[11px] font-medium tracking-wider text-sidebar-foreground/40 uppercase">
                {group.title}
              </p>
            )}
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => (
                <li key={item.label}>
                  <NavLink
                    item={item}
                    active={isActive(item)}
                    collapsed={collapsed}
                    onNavigate={handleNavigate}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}

        {normalizedQuery && !hasResults && (
          <p className="px-2.5 py-6 text-center text-xs text-sidebar-foreground/50">
            No results
          </p>
        )}

        {visibleGeneral.length > 0 && (
          <div className="mt-6">
            {collapsed ? (
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-px w-6 bg-sidebar-border"
              />
            ) : (
              <p className="px-2.5 pb-1.5 font-mono text-[11px] font-medium tracking-wider text-sidebar-foreground/40 uppercase">
                General
              </p>
            )}
            <ul className="flex flex-col gap-0.5">
              {visibleGeneral.map((item) => (
                <li key={item.label}>
                  <NavLink
                    item={item}
                    active={false}
                    collapsed={collapsed}
                    onNavigate={handleNavigate}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Footer: account menu */}
      <div
        className={`shrink-0 border-t border-sidebar-border ${
          collapsed ? 'px-2 py-3' : 'px-3 py-3'
        }`}
      >
        {user && (
          <div
            className={cn(
              'flex min-w-0 items-center',
              collapsed ? 'justify-center' : 'px-1',
            )}
          >
            <UserMenu
              user={{
                name: user.name,
                email: user.email,
                plan: user.role.toUpperCase(),
                avatarSrc: user.avatarUrl || undefined,
              }}
              theme={themePreference}
              onThemeChange={setTheme}
              showName={!collapsed}
              align={collapsed ? 'center' : 'start'}
              onSignOut={() => router.post('/logout')}
              className="max-w-full"
            />
          </div>
        )}

        {onToggleCollapse && collapsed && (
          <div className="mt-2 flex justify-center">
            <Button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              variant="ghost"
              size="icon"
              className="text-sidebar-foreground/50"
            >
              <ChevronsRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function FlashToast() {
  const { toast } = usePage().flash;
  const [visible, setVisible] = useState<string | null>(() =>
    typeof toast === 'string' ? toast : null,
  );

  useEffect(() => {
    if (typeof toast !== 'string') return;
    setVisible(toast);
    const timer = window.setTimeout(() => setVisible(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-[60] flex max-w-sm items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground shadow-lg"
    >
      <span className="min-w-0 flex-1">{visible}</span>
      <button
        type="button"
        onClick={() => setVisible(null)}
        aria-label="Dismiss notification"
        className="grid size-6 shrink-0 place-items-center rounded text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const dragControls = useDragControls();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setCollapsed(localStorage.getItem('sidebar-collapsed') === '1');
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const drawer = drawerRef.current;
    const focusables = () =>
      Array.from(
        drawer?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
    focusables()[0]?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      // Let the portaled account menu handle its own keyboard while it is open.
      if (e.target instanceof Element && e.target.closest('[role="menu"]')) {
        return;
      }
      if (e.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !drawer?.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleCollapse = () => {
    setCollapsed((value) => {
      localStorage.setItem('sidebar-collapsed', value ? '0' : '1');
      return !value;
    });
  };

  useEffect(() => {
    const focusSearch = () => {
      const input = Array.from(
        document.querySelectorAll<HTMLInputElement>('[data-sidebar-search]'),
      ).find((element) => element.offsetParent !== null);
      input?.focus();
      input?.select();
    };
    const onKey = (event: KeyboardEvent) => {
      if (
        !(event.metaKey || event.ctrlKey) ||
        event.key.toLowerCase() !== 'k'
      ) {
        return;
      }
      event.preventDefault();
      if (window.matchMedia('(min-width: 1024px)').matches) {
        if (collapsed) {
          toggleCollapse();
          requestAnimationFrame(() => requestAnimationFrame(focusSearch));
        } else {
          focusSearch();
        }
      } else if (!mobileOpen) {
        setMobileOpen(true);
        requestAnimationFrame(() => requestAnimationFrame(focusSearch));
      } else {
        focusSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [collapsed, mobileOpen]);

  return (
    <div className="min-h-dvh bg-background font-sans text-foreground antialiased">
      <FlashToast />
      <div className="flex">
        {/* Desktop sidebar */}
        <motion.aside
          aria-label="Sidebar"
          initial={false}
          animate={{ width: collapsed ? 68 : 256 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 420, damping: 42, mass: 0.85 }
          }
          className="sticky top-0 hidden h-dvh shrink-0 overflow-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:block"
        >
          <SidebarContent
            collapsed={collapsed}
            onToggleCollapse={toggleCollapse}
          />
        </motion.aside>

        <div className="min-w-0 flex-1">
          {/* Mobile top bar */}
          <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur lg:hidden">
            <Button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-sidebar"
              variant="ghost"
              size="icon"
              className="size-9 shrink text-foreground hover:bg-accent hover:text-foreground focus-visible:ring-ring"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
            <span className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground">
                <BrandMark className="size-3.5" />
              </span>
              <span className="text-sm font-semibold tracking-tight">
                Stealth
              </span>
            </span>
            <span className="ml-auto">
              <ThemeToggle />
            </span>
          </header>

          <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence
        onExitComplete={() => {
          if (!mobileOpen) menuButtonRef.current?.focus();
        }}
      >
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <motion.button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1 },
              }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.2 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            <motion.aside
              id="mobile-sidebar"
              ref={drawerRef}
              tabIndex={-1}
              drag={reducedMotion ? false : 'y'}
              dragControls={dragControls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.04, bottom: 0.9 }}
              dragMomentum={false}
              onDragEnd={(_, info) => {
                if (info.offset.y > 80 || info.velocity.y > 500) {
                  setMobileOpen(false);
                }
              }}
              variants={{
                hidden: { y: reducedMotion ? 0 : '100%' },
                visible: { y: 0 },
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      type: 'spring',
                      stiffness: 420,
                      damping: 42,
                      mass: 0.85,
                    }
              }
              className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col overflow-hidden rounded-t-2xl border-t border-sidebar-border bg-sidebar text-sidebar-foreground shadow-xl outline-none"
            >
              <div
                className="flex shrink-0 cursor-grab touch-none justify-center py-2.5 active:cursor-grabbing"
                aria-hidden="true"
                onPointerDown={(event) => dragControls.start(event)}
              >
                <span className="h-1.5 w-9 rounded-full bg-sidebar-foreground/20" />
              </div>
              <Button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                variant="ghost"
                size="icon"
                className="absolute top-5 right-3 z-10 shrink hover:text-sidebar-foreground"
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
              <div className="min-h-0 flex-1 overflow-y-auto">
                <SidebarContent
                  collapsed={false}
                  onNavigate={() => setMobileOpen(false)}
                />
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
