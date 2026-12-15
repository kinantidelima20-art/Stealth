import { Link, router, usePage } from '@inertiajs/react';
import {
  Activity,
  AppWindow,
  BookOpen,
  ChevronsLeft,
  ChevronsRight,
  Database,
  Globe,
  HardDrive,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Rocket,
  ScrollText,
  Settings,
  Sun,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState, type ReactNode } from 'react';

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

function ThemeToggle({ collapsed = false }: { collapsed?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="grid size-8 shrink-0 place-items-center rounded-md text-sidebar-foreground/70 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring"
    >
      {dark ? (
        <Sun className="size-4" aria-hidden="true" />
      ) : (
        <Moon className="size-4" aria-hidden="true" />
      )}
      {!collapsed && <span className="sr-only">Toggle theme</span>}
    </button>
  );
}

const itemClass = (active: boolean, collapsed: boolean) =>
  `group relative flex h-8 items-center gap-2.5 rounded-md text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring ${
    collapsed ? 'justify-center px-2' : 'px-2.5'
  } ${
    active
      ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
      : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground'
  }`;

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
          className="absolute top-1/2 -left-2.5 h-4 w-[3px] -translate-y-1/2 rounded-full bg-sidebar-foreground"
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
  const props = page.props as { name?: unknown; auth?: AuthUser };
  const appName = typeof props.name === 'string' ? props.name : 'Stealth';
  const user = props.auth;
  const isAdmin = user?.role === 'admin';
  const url = page.url.split('?')[0];

  const groups: NavGroup[] = isAdmin
    ? [
        {
          title: 'Platform',
          items: [
            { label: 'Overview', icon: LayoutDashboard, href: '/admin' },
            { label: 'Users', icon: Users, href: '/admin/users' },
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
            { label: 'Overview', icon: LayoutDashboard, href: '/customer' },
          ],
        },
        {
          title: 'Deploy',
          items: [
            { label: 'Applications', icon: AppWindow },
            { label: 'Databases', icon: Database },
            { label: 'Storage', icon: HardDrive, href: '/customer/storage' },
            { label: 'Deployments', icon: Rocket },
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

  // "/admin" is a prefix of "/admin/users", so Overview only matches exactly.
  const isActive = (item: NavItem) =>
    Boolean(item.href) &&
    !item.external &&
    (url === item.href ||
      (item.href !== '/admin' && url.startsWith(`${item.href}/`)));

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
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            className="ml-auto grid size-7 shrink-0 place-items-center rounded-md text-sidebar-foreground/50 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          >
            <ChevronsLeft className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav
        aria-label="Dashboard"
        className={`min-h-0 flex-1 overflow-y-auto py-4 ${
          collapsed ? 'px-2' : 'px-3'
        }`}
      >
        {groups.map((group, i) => (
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
                    onNavigate={onNavigate}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}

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
            {general.map((item) => (
              <li key={item.label}>
                <NavLink
                  item={item}
                  active={false}
                  collapsed={collapsed}
                  onNavigate={onNavigate}
                />
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Footer: user + actions */}
      <div
        className={`shrink-0 border-t border-sidebar-border ${
          collapsed ? 'px-2 py-3' : 'px-3 py-3'
        }`}
      >
        {user && (
          <div
            className={`flex items-center gap-2.5 ${
              collapsed ? 'justify-center' : 'px-1.5'
            }`}
          >
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt=""
                className="size-8 shrink-0 rounded-full bg-sidebar-accent ring-1 ring-sidebar-border"
                loading="lazy"
              />
            ) : (
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground ring-1 ring-sidebar-border">
                {user.name.charAt(0).toUpperCase()}
              </span>
            )}
            {!collapsed && (
              <span className="min-w-0 flex-1 leading-tight">
                <span className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-medium text-sidebar-foreground">
                    {user.name}
                  </span>
                  <span className="shrink-0 rounded-sm bg-sidebar-accent px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-sidebar-foreground/60 uppercase">
                    {user.role}
                  </span>
                </span>
                <span className="block truncate text-xs text-sidebar-foreground/50">
                  {user.email}
                </span>
              </span>
            )}
          </div>
        )}

        <div
          className={`flex items-center gap-1 ${
            collapsed ? 'mt-2 flex-col' : 'mt-2'
          }`}
        >
          <ThemeToggle collapsed={collapsed} />
          <button
            type="button"
            onClick={() => router.post('/logout')}
            title={collapsed ? 'Sign out' : undefined}
            className={`flex h-8 items-center gap-2 rounded-md text-sm text-sidebar-foreground/70 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring ${
              collapsed ? 'w-8 justify-center px-0' : 'flex-1 px-2.5'
            }`}
          >
            <LogOut className="size-4 shrink-0" aria-hidden="true" />
            {!collapsed && 'Sign out'}
          </button>
          {onToggleCollapse && collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              className="grid size-8 shrink-0 place-items-center rounded-md text-sidebar-foreground/50 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            >
              <ChevronsRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(localStorage.getItem('sidebar-collapsed') === '1');
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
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

  return (
    <div className="min-h-dvh bg-background font-sans text-foreground antialiased">
      <div className="flex">
        {/* Desktop sidebar */}
        <aside
          aria-label="Sidebar"
          className={`sticky top-0 hidden h-dvh shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 ease-out motion-reduce:transition-none lg:block ${
            collapsed ? 'w-[68px]' : 'w-64'
          }`}
        >
          <SidebarContent
            collapsed={collapsed}
            onToggleCollapse={toggleCollapse}
          />
        </aside>

        <div className="min-w-0 flex-1">
          {/* Mobile top bar */}
          <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="grid size-9 place-items-center rounded-md outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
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
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="absolute top-3.5 right-3 z-10 grid size-8 place-items-center rounded-md text-sidebar-foreground/70 outline-none transition-colors hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
            <SidebarContent
              collapsed={false}
              onNavigate={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}
    </div>
  );
}
