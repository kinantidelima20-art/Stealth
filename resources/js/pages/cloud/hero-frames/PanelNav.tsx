import type { CSSProperties } from 'react';

const NAV_TABS = [
  { id: 'nav-environment', label: 'Environment' },
  { id: 'nav-deployments', label: 'Deployments' },
  { id: 'nav-commands', label: 'Commands' },
  { id: 'nav-monitoring', label: 'Monitoring' },
  { id: 'nav-logs', label: 'Logs' },
  { id: 'nav-settings', label: 'Settings' },
] as const;

type NavTabId = (typeof NAV_TABS)[number]['id'];

export function PanelNav({
  active,
  indicator,
  hover = false,
}: {
  active?: NavTabId;
  indicator?: 'simple' | 'transform';
  hover?: boolean;
}) {
  return (
    <div className="relative flex gap-6 text-sm">
      {NAV_TABS.map((tab) => {
        const isActive = active === tab.id;
        return (
          <div
            key={tab.id}
            data-demo-id={tab.id}
            className={`group relative pb-3 font-medium whitespace-nowrap ${isActive ? 'text-strong' : 'text-default'}`}
            {...(isActive && hover ? { 'data-demo-hover': '' } : {})}
          >
            <span className="-mx-2.5 flex h-8 items-center rounded-lg px-2.5 transition-colors duration-150 ease-out group-demo-hover:bg-black/5">
              {tab.label}
            </span>
            {isActive && indicator === 'simple' && (
              <div
                className="absolute bottom-0 h-0.5 w-full bg-black"
                style={{ opacity: '1' } as CSSProperties}
              >
                <div className="h-0.5 rounded-t-full bg-current"></div>
              </div>
            )}
            {isActive && indicator === 'transform' && (
              <div
                className="absolute bottom-0 h-0.5 w-full bg-black"
                style={
                  {
                    transform: 'none',
                    transformOrigin: '50% 50% 0px',
                    opacity: '1',
                  } as CSSProperties
                }
              >
                <div className="h-0.5 rounded-t-full bg-current"></div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
