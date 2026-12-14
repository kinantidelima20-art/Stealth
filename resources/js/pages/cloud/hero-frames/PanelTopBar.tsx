import { PanelNav } from './PanelNav';

export function PanelTopBar({ envHidden = false }: { envHidden?: boolean }) {
  return (
    <div>
      <div className="relative overflow-hidden pt-px">
        <div className="mx-auto flex max-w-[1920px] items-center justify-between pt-4 pr-4 pb-2 pl-9">
          <div className="flex w-full flex-1 items-center gap-5">
            <svg
              className="size-6 shrink-0 text-strong"
              viewBox="0 0 98 98"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M97.466 64.97 64.98 97.457H0v-64.97L32.485 0h64.98v64.98-.01Zm-64.98-45.477v6.501h38.986v38.987h6.5V19.493H32.486Zm0-6.5h51.978V64.97h6.5V6.49H32.486v6.501Zm0 19.492v32.486H64.97V32.485H32.485Z"
                fill="currentColor"
              ></path>
            </svg>
            <div className="flex min-w-0 items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="flex size-5 items-center justify-center rounded-md bg-[#F2FCFD] text-[10px]/3 font-medium text-[#0894B3] shadow-[0_0_1.5px_0.5px_#0001_inset]">
                  {'C'}
                </div>
                <span className="text-sm font-medium text-default">
                  {'Cosign'}
                </span>
              </div>
              <div
                className={`flex items-center transition-[opacity,translate]${envHidden ? ' opacity-0' : ''}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="size-4 shrink-0 fill-none stroke-current stroke-[2.25] text-default/80 [stroke-linecap:round] [stroke-linejoin:round]"
                  data-slot="icon"
                  aria-hidden="true"
                >
                  <path d="M8 9L12 5L16 9M16 15L12 19L8 15"></path>
                </svg>
                <svg
                  className="mx-2.5 h-[15px]"
                  viewBox="0 0 6 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4.75 0.750244L0.75 13.7502"
                    stroke="#011E32"
                    strokeOpacity="0.24"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  ></path>
                </svg>
                <div className="flex items-center gap-2 px-1.5">
                  <div className="relative size-5 shrink-0 overflow-hidden rounded border border-black/5 bg-slate-light-3">
                    <img
                      alt=""
                      className="object-cover object-center"
                      src="/images/cloud/home/latterly-logo.png"
                    />
                  </div>
                  <span className="text-sm font-medium text-strong">
                    {'latterly'}
                  </span>
                </div>
                <span className="mx-2 text-slate-light-8">{'·'}</span>
                <div className="flex items-center gap-2 pr-2 pl-1.5">
                  <div className="rounded-md border border-slate-light-7 bg-white p-[3px]">
                    <div className="size-3 rounded-xs bg-cloud"></div>
                  </div>
                  <span className="text-sm font-medium text-strong">
                    {'production'}
                  </span>
                </div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="size-4 shrink-0 fill-none stroke-current stroke-[2.25] text-default/80 [stroke-linecap:round] [stroke-linejoin:round]"
                  data-slot="icon"
                  aria-hidden="true"
                >
                  <path d="M8 9L12 5L16 9M16 15L12 19L8 15"></path>
                </svg>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex h-8 min-w-44 items-center justify-between rounded-md border border-slate-light-alpha-7 bg-white/50 py-1 pr-3 pl-1.5 text-sm text-slate-light-8 shadow-xs transition-[opacity,translate] duration-150 ease-out translate-y-1 opacity-0">
              <div className="flex items-center gap-2">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-5 text-slate-light-alpha-8"
                >
                  <path
                    d="M19 19L15.6629 15.6629M15.6629 15.6629C16.7932 14.5325 17.4923 12.971 17.4923 11.2462C17.4923 7.7965 14.6958 5 11.2462 5C7.7965 5 5 7.7965 5 11.2462C5 14.6958 7.7965 17.4923 11.2462 17.4923C12.971 17.4923 14.5325 16.7932 15.6629 15.6629Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  ></path>
                </svg>
                <span>{'Search'}</span>
              </div>
              <span>{'⌘K'}</span>
            </div>
            <div className="relative flex size-8 items-center justify-center overflow-hidden rounded-full bg-[#F2FCFD] text-[15px]/[19px] font-medium text-info after:absolute after:inset-0 after:rounded-full after:shadow-[0_0_1.5px_0.5px_#0000001E_inset]">
              {'T'}
              <img
                alt=""
                className="absolute inset-0 object-cover object-center opacity-0"
                src="/images/cloud/home/cloud-user-avatar.webp"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-2 grid grid-rows-[0fr] transition-[grid-template-rows] duration-0 ease-out motion-safe:duration-200">
        <div className="overflow-hidden">
          <div className="mx-auto w-fit w-full max-w-[1920px] min-w-auto min-w-full px-9">
            <PanelNav />
          </div>
        </div>
      </div>
    </div>
  );
}
