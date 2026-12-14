import type { ComponentType } from 'react';
import { PanelNav } from './PanelNav';

function ScaleFrame0() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="0"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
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
                    <div className="flex items-center transition-[opacity,translate]">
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
                  <div className="flex h-8 min-w-44 items-center justify-between rounded-md border border-slate-light-alpha-7 bg-white/50 py-1 pr-3 pl-1.5 text-sm text-slate-light-8 shadow-xs transition-[opacity,translate] duration-150 ease-out">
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
                      className="absolute inset-0 object-cover object-center"
                      src="/images/cloud/home/cloud-user-avatar.webp"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2 grid transition-[grid-template-rows] duration-0 ease-out motion-safe:duration-200 grid-rows-[1fr]">
              <div className="overflow-hidden">
                <div className="mx-auto w-fit w-full max-w-[1920px] min-w-auto min-w-full px-9">
                  <PanelNav active="nav-monitoring" indicator="transform" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="flex gap-8 p-6">
                <div className="flex w-[185px] shrink-0 flex-col">
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Overview'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Requests'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 bg-[#f3f4f6] font-medium text-strong">
                    {'Metrics'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Queues'}
                  </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-4">
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'App'}
                          </span>
                        </div>
                      </div>
                      <div
                        className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0"
                        data-demo-id="app-settings-button"
                      >
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'55%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_s_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_s_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.477778px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,50.00 L0.83,53.94 L1.67,53.27 L2.50,57.14 L3.33,52.64 L4.17,53.35 L5.00,57.91 L5.83,60.75 L6.67,64.27 L7.50,58.06 L8.33,55.51 L9.17,58.64 L10.00,58.58 L10.83,59.40 L11.67,58.29 L12.50,54.03 L13.33,52.85 L14.17,57.35 L15.00,60.91 L15.83,61.13 L16.67,62.34 L17.50,60.49 L18.33,58.00 L19.17,52.75 L20.00,51.49 L20.83,55.52 L21.67,54.67 L22.50,56.59 L23.33,52.51 L24.17,57.12 L25.00,59.16 L25.83,59.74 L26.67,62.55 L27.50,56.61 L28.33,55.16 L29.17,51.02 L30.00,48.75 L30.83,48.65 L31.67,44.70 L32.50,49.73 L33.33,53.14 L34.17,53.85 L35.00,57.83 L35.83,56.24 L36.67,58.91 L37.50,58.07 L38.33,60.37 L39.17,62.20 L40.00,58.05 L40.83,54.83 L41.67,57.77 L42.50,60.65 L43.33,62.93 L44.17,56.81 L45.00,60.13 L45.83,58.34 L46.67,54.78 L47.50,59.16 L48.33,55.60 L49.17,59.56 L50.00,57.99 L50.83,61.84 L51.67,59.51 L52.50,56.92 L53.33,51.35 L54.17,48.27 L55.00,47.29 L55.83,48.00 L56.67,49.97 L57.50,54.53 L58.33,51.30 L59.17,53.68 L60.00,53.73 L60.83,49.50 L61.67,51.99 L62.50,55.91 L63.33,59.26 L64.17,62.91 L65.00,66.35 L65.83,64.12 L66.67,64.81 L67.50,61.39 L68.33,59.98 L69.17,54.46 L70.00,54.61 L70.83,55.57 L71.67,51.39 L72.50,53.63 L73.33,48.92 L74.17,45.65 L75.00,47.54 L75.83,49.13 L76.67,46.91 L77.50,50.06 L78.33,50.78 L79.17,54.42 L80.00,52.83 L80.83,52.32 L81.67,52.07 L82.50,51.89 L83.33,49.80 L84.17,50.65 L85.00,54.68 L85.83,55.54 L86.67,58.17 L87.50,61.27 L88.33,65.17 L89.17,65.60 L90.00,65.05 L90.83,64.95 L91.67,61.65 L92.50,57.50 L93.33,59.68 L94.17,56.48 L95.00,51.51 L95.83,54.77 L96.67,57.93 L97.50,58.35 L98.33,55.01 L99.17,53.95 L100.00,51.96 L100.83,53.35"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'67%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_t_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_t_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.477778px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,50.00 L0.83,48.71 L1.67,51.77 L2.50,49.36 L3.33,48.13 L4.17,47.03 L5.00,46.28 L5.83,47.83 L6.67,43.08 L7.50,47.79 L8.33,45.89 L9.17,47.16 L10.00,51.30 L10.83,53.25 L11.67,55.60 L12.50,58.37 L13.33,53.25 L14.17,55.47 L15.00,56.66 L15.83,57.42 L16.67,61.61 L17.50,56.54 L18.33,54.07 L19.17,49.69 L20.00,53.17 L20.83,50.95 L21.67,52.71 L22.50,54.70 L23.33,58.31 L24.17,52.97 L25.00,48.88 L25.83,48.76 L26.67,44.01 L27.50,40.18 L28.33,44.23 L29.17,45.15 L30.00,44.47 L30.83,44.73 L31.67,43.77 L32.50,40.20 L33.33,40.15 L34.17,36.47 L35.00,42.34 L35.83,38.71 L36.67,36.22 L37.50,36.42 L38.33,33.18 L39.17,34.57 L40.00,37.97 L40.83,35.58 L41.67,34.13 L42.50,34.96 L43.33,38.02 L44.17,40.03 L45.00,37.53 L45.83,37.88 L46.67,37.38 L47.50,37.61 L48.33,41.71 L49.17,45.73 L50.00,49.31 L50.83,47.27 L51.67,45.90 L52.50,44.14 L53.33,41.67 L54.17,46.91 L55.00,49.87 L55.83,48.00 L56.67,46.27 L57.50,47.44 L58.33,44.69 L59.17,40.87 L60.00,36.89 L60.83,37.41 L61.67,36.52 L62.50,38.15 L63.33,39.41 L64.17,39.10 L65.00,40.42 L65.83,40.55 L66.67,43.67 L67.50,44.59 L68.33,40.53 L69.17,40.99 L70.00,45.33 L70.83,47.68 L71.67,52.74 L72.50,54.32 L73.33,54.32 L74.17,50.18 L75.00,52.06 L75.83,50.55 L76.67,50.77 L77.50,45.76 L78.33,42.63 L79.17,40.16 L80.00,43.75 L80.83,45.33 L81.67,44.12 L82.50,46.53 L83.33,47.02 L84.17,47.42 L85.00,48.16 L85.83,46.90 L86.67,51.94 L87.50,56.37 L88.33,59.14 L89.17,59.37 L90.00,58.25 L90.83,54.39 L91.67,51.82 L92.50,56.63 L93.33,59.90 L94.17,54.96 L95.00,50.28 L95.83,45.39 L96.67,41.47 L97.50,45.34 L98.33,42.80 L99.17,39.39 L100.00,37.51 L100.83,37.19"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Replicas'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '1ch' } as React.CSSProperties
                                }
                              >
                                {'1'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_u_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_u_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'5'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.477778px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,80.00 L0.83,80.00 L1.67,80.00 L2.50,80.00 L3.33,80.00 L4.17,80.00 L5.00,80.00 L5.83,80.00 L6.67,80.00 L7.50,80.00 L8.33,80.00 L9.17,80.00 L10.00,80.00 L10.83,80.00 L11.67,80.00 L12.50,80.00 L13.33,80.00 L14.17,80.00 L15.00,80.00 L15.83,80.00 L16.67,80.00 L17.50,80.00 L18.33,80.00 L19.17,80.00 L20.00,80.00 L20.83,80.00 L21.67,80.00 L22.50,80.00 L23.33,80.00 L24.17,80.00 L25.00,80.00 L25.83,80.00 L26.67,80.00 L27.50,80.00 L28.33,80.00 L29.17,80.00 L30.00,80.00 L30.83,80.00 L31.67,80.00 L32.50,80.00 L33.33,80.00 L34.17,80.00 L35.00,80.00 L35.83,80.00 L36.67,80.00 L37.50,80.00 L38.33,80.00 L39.17,80.00 L40.00,80.00 L40.83,80.00 L41.67,80.00 L42.50,80.00 L43.33,80.00 L44.17,80.00 L45.00,80.00 L45.83,80.00 L46.67,80.00 L47.50,80.00 L48.33,80.00 L49.17,80.00 L50.00,80.00 L50.83,80.00 L51.67,80.00 L52.50,80.00 L53.33,80.00 L54.17,80.00 L55.00,80.00 L55.83,80.00 L56.67,80.00 L57.50,80.00 L58.33,80.00 L59.17,80.00 L60.00,80.00 L60.83,80.00 L61.67,80.00 L62.50,80.00 L63.33,80.00 L64.17,80.00 L65.00,80.00 L65.83,80.00 L66.67,80.00 L67.50,80.00 L68.33,80.00 L69.17,80.00 L70.00,80.00 L70.83,80.00 L71.67,80.00 L72.50,80.00 L73.33,80.00 L74.17,80.00 L75.00,80.00 L75.83,80.00 L76.67,80.00 L77.50,80.00 L78.33,80.00 L79.17,80.00 L80.00,80.00 L80.83,80.00 L81.67,80.00 L82.50,80.00 L83.33,80.00 L84.17,80.00 L85.00,80.00 L85.83,80.00 L86.67,80.00 L87.50,80.00 L88.33,80.00 L89.17,80.00 L90.00,80.00 L90.83,80.00 L91.67,80.00 L92.50,80.00 L93.33,80.00 L94.17,80.00 L95.00,80.00 L95.83,80.00 L96.67,80.00 L97.50,80.00 L98.33,80.00 L99.17,80.00 L100.00,80.00 L100.83,80.00"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M8.5 4.5V15.5M4.5 8.5H15.5M4.5 6.63333C4.5 5.88659 4.5 5.51323 4.64533 5.22801C4.77315 4.97713 4.97713 4.77315 5.22801 4.64533C5.51323 4.5 5.88659 4.5 6.63333 4.5H13.3667C14.1134 4.5 14.4868 4.5 14.772 4.64533C15.0229 4.77315 15.2269 4.97713 15.3547 5.22801C15.5 5.51323 15.5 5.88659 15.5 6.63333V13.3667C15.5 14.1134 15.5 14.4868 15.3547 14.772C15.2269 15.0229 15.0229 15.2269 14.772 15.3547C14.4868 15.5 14.1134 15.5 13.3667 15.5H6.63333C5.88659 15.5 5.51323 15.5 5.22801 15.3547C4.97713 15.2269 4.77315 15.0229 4.64533 14.772C4.5 14.4868 4.5 14.1134 4.5 13.3667V6.63333Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'Database'}
                          </span>
                        </div>
                        <span className="text-sm/5 whitespace-nowrap text-default">
                          {'Stealth MySQL'}
                        </span>
                      </div>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'49%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_v_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_v_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.477778px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,60.00 L0.83,59.83 L1.67,58.81 L2.50,58.95 L3.33,59.50 L4.17,60.18 L5.00,59.57 L5.83,61.58 L6.67,59.66 L7.50,58.33 L8.33,58.85 L9.17,60.01 L10.00,57.85 L10.83,56.99 L11.67,57.85 L12.50,56.27 L13.33,56.92 L14.17,59.27 L15.00,59.82 L15.83,57.57 L16.67,57.86 L17.50,57.34 L18.33,57.07 L19.17,56.81 L20.00,56.51 L20.83,56.16 L21.67,58.09 L22.50,57.88 L23.33,56.77 L24.17,55.51 L25.00,55.11 L25.83,54.99 L26.67,57.33 L27.50,56.29 L28.33,58.85 L29.17,60.73 L30.00,60.18 L30.83,61.90 L31.67,61.51 L32.50,63.39 L33.33,64.27 L34.17,64.00 L35.00,61.83 L35.83,63.20 L36.67,64.31 L37.50,66.15 L38.33,67.39 L39.17,64.71 L40.00,63.01 L40.83,63.45 L41.67,62.51 L42.50,63.26 L43.33,61.65 L44.17,59.70 L45.00,60.30 L45.83,57.84 L46.67,60.43 L47.50,61.29 L48.33,59.14 L49.17,58.11 L50.00,58.51 L50.83,57.27 L51.67,56.50 L52.50,57.86 L53.33,59.30 L54.17,61.13 L55.00,58.55 L55.83,58.70 L56.67,58.23 L57.50,57.88 L58.33,55.85 L59.17,55.09 L60.00,56.03 L60.83,58.04 L61.67,57.09 L62.50,57.06 L63.33,58.70 L64.17,56.42 L65.00,55.53 L65.83,56.64 L66.67,57.66 L67.50,57.50 L68.33,56.72 L69.17,58.54 L70.00,57.29 L70.83,59.28 L71.67,57.56 L72.50,58.88 L73.33,56.85 L74.17,54.83 L75.00,53.18 L75.83,55.91 L76.67,54.11 L77.50,56.82 L78.33,56.68 L79.17,58.15 L80.00,57.22 L80.83,56.59 L81.67,56.43 L82.50,54.51 L83.33,52.75 L84.17,53.11 L85.00,51.29 L85.83,54.38 L86.67,53.23 L87.50,53.33 L88.33,55.91 L89.17,56.57 L90.00,56.54 L90.83,54.55 L91.67,53.86 L92.50,54.16 L93.33,52.66 L94.17,51.30 L95.00,52.64 L95.83,54.20 L96.67,54.13 L97.50,52.44 L98.33,52.62 L99.17,53.19 L100.00,51.58 L100.83,51.25"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'60%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_10_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_10_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.477778px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,50.00 L0.83,52.92 L1.67,55.04 L2.50,54.24 L3.33,52.62 L4.17,54.03 L5.00,49.18 L5.83,50.66 L6.67,48.61 L7.50,49.26 L8.33,52.84 L9.17,56.23 L10.00,55.34 L10.83,51.59 L11.67,50.29 L12.50,53.27 L13.33,55.04 L14.17,54.03 L15.00,58.08 L15.83,58.93 L16.67,56.65 L17.50,58.25 L18.33,55.83 L19.17,59.41 L20.00,60.98 L20.83,57.72 L21.67,60.45 L22.50,59.79 L23.33,59.36 L24.17,62.71 L25.00,60.59 L25.83,56.52 L26.67,55.50 L27.50,55.01 L28.33,54.75 L29.17,52.19 L30.00,47.60 L30.83,50.74 L31.67,50.58 L32.50,47.54 L33.33,51.30 L34.17,47.42 L35.00,51.82 L35.83,53.17 L36.67,55.53 L37.50,53.12 L38.33,51.30 L39.17,50.52 L40.00,48.46 L40.83,49.22 L41.67,52.88 L42.50,51.11 L43.33,54.21 L44.17,49.75 L45.00,54.20 L45.83,53.37 L46.67,54.32 L47.50,52.59 L48.33,51.08 L49.17,49.89 L50.00,50.40 L50.83,49.95 L51.67,50.92 L52.50,51.16 L53.33,52.01 L54.17,51.21 L55.00,46.98 L55.83,45.29 L56.67,46.61 L57.50,42.70 L58.33,46.24 L59.17,50.37 L60.00,51.85 L60.83,47.44 L61.67,49.64 L62.50,53.37 L63.33,57.16 L64.17,60.40 L65.00,55.58 L65.83,51.77 L66.67,47.52 L67.50,44.41 L68.33,46.04 L69.17,47.80 L70.00,46.00 L70.83,44.56 L71.67,45.27 L72.50,43.58 L73.33,45.43 L74.17,46.75 L75.00,43.84 L75.83,48.14 L76.67,52.59 L77.50,50.79 L78.33,49.75 L79.17,46.92 L80.00,43.90 L80.83,40.04 L81.67,42.02 L82.50,44.99 L83.33,46.95 L84.17,44.07 L85.00,40.39 L85.83,44.89 L86.67,49.01 L87.50,48.93 L88.33,52.70 L89.17,52.99 L90.00,51.14 L90.83,48.58 L91.67,44.58 L92.50,41.00 L93.33,43.47 L94.17,45.17 L95.00,41.83 L95.83,44.08 L96.67,40.68 L97.50,42.90 L98.33,45.10 L99.17,41.75 L100.00,41.85 L100.83,42.93"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Storage'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Total'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '7ch' } as React.CSSProperties
                                }
                              >
                                {'5.05 GB'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_11_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_11_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'10 GB'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0 GB'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.477778px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,47.00 L0.83,47.00 L1.67,47.00 L2.50,47.00 L3.33,47.00 L4.17,47.00 L5.00,47.00 L5.83,47.00 L6.67,47.00 L7.50,47.00 L8.33,47.00 L9.17,47.00 L10.00,47.00 L10.83,47.00 L11.67,47.00 L12.50,47.00 L13.33,47.00 L14.17,47.00 L15.00,47.00 L15.83,47.00 L16.67,47.00 L17.50,47.00 L18.33,47.00 L19.17,47.00 L20.00,44.59 L20.83,44.59 L21.67,44.59 L22.50,44.59 L23.33,44.59 L24.17,44.59 L25.00,44.59 L25.83,44.59 L26.67,44.59 L27.50,44.59 L28.33,44.59 L29.17,44.59 L30.00,44.59 L30.83,44.59 L31.67,44.59 L32.50,44.59 L33.33,44.59 L34.17,44.59 L35.00,44.59 L35.83,44.59 L36.67,44.59 L37.50,44.59 L38.33,44.59 L39.17,44.59 L40.00,45.91 L40.83,45.91 L41.67,45.91 L42.50,45.91 L43.33,45.91 L44.17,45.91 L45.00,45.91 L45.83,45.91 L46.67,45.91 L47.50,45.91 L48.33,45.91 L49.17,45.91 L50.00,45.91 L50.83,45.91 L51.67,45.91 L52.50,45.91 L53.33,45.91 L54.17,45.91 L55.00,45.91 L55.83,45.91 L56.67,45.91 L57.50,45.91 L58.33,45.91 L59.17,45.91 L60.00,46.86 L60.83,46.86 L61.67,46.86 L62.50,46.86 L63.33,46.86 L64.17,46.86 L65.00,46.86 L65.83,46.86 L66.67,46.86 L67.50,46.86 L68.33,46.86 L69.17,46.86 L70.00,46.86 L70.83,46.86 L71.67,46.86 L72.50,46.86 L73.33,46.86 L74.17,46.86 L75.00,46.86 L75.83,46.86 L76.67,46.86 L77.50,46.86 L78.33,46.86 L79.17,46.86 L80.00,47.20 L80.83,47.20 L81.67,47.20 L82.50,47.20 L83.33,47.20 L84.17,47.20 L85.00,47.20 L85.83,47.20 L86.67,47.20 L87.50,47.20 L88.33,47.20 L89.17,47.20 L90.00,47.20 L90.83,47.20 L91.67,47.20 L92.50,47.20 L93.33,47.20 L94.17,47.20 L95.00,47.20 L95.83,47.20 L96.67,47.20 L97.50,47.20 L98.33,47.20 L99.17,47.20 L100.00,49.46 L100.83,49.46"
                                fill="none"
                                stroke="#9ca3af"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute top-0 left-0 z-50 origin-top-left"
          style={{ opacity: '0' } as React.CSSProperties}
          data-frame-cursor=""
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-sm"
          >
            <path
              d="M5.5 3.21V20.79c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.14h6.87a.5.5 0 0 0 .35-.86L6.35 2.85a.5.5 0 0 0-.85.36Z"
              fill="#0F172A"
              stroke="white"
              strokeWidth="1.5"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
}
function ScaleFrame1() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="1"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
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
                    <div className="flex items-center transition-[opacity,translate]">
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
                  <div className="flex h-8 min-w-44 items-center justify-between rounded-md border border-slate-light-alpha-7 bg-white/50 py-1 pr-3 pl-1.5 text-sm text-slate-light-8 shadow-xs transition-[opacity,translate] duration-150 ease-out">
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
                      className="absolute inset-0 object-cover object-center"
                      src="/images/cloud/home/cloud-user-avatar.webp"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2 grid transition-[grid-template-rows] duration-0 ease-out motion-safe:duration-200 grid-rows-[1fr]">
              <div className="overflow-hidden">
                <div className="mx-auto w-fit w-full max-w-[1920px] min-w-auto min-w-full px-9">
                  <PanelNav active="nav-monitoring" indicator="transform" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="flex gap-8 p-6">
                <div className="flex w-[185px] shrink-0 flex-col">
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Overview'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Requests'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 bg-[#f3f4f6] font-medium text-strong">
                    {'Metrics'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Queues'}
                  </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-4">
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'App'}
                          </span>
                        </div>
                      </div>
                      <div
                        className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0"
                        data-demo-id="app-settings-button"
                        data-demo-hover=""
                      >
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'87%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_s_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_s_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.833333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,54.67 L0.83,56.59 L1.67,52.51 L2.50,57.12 L3.33,59.16 L4.17,59.74 L5.00,62.55 L5.83,56.61 L6.67,55.16 L7.50,51.02 L8.33,48.75 L9.17,48.65 L10.00,44.70 L10.83,49.73 L11.67,53.14 L12.50,53.85 L13.33,57.83 L14.17,56.24 L15.00,58.91 L15.83,58.07 L16.67,60.37 L17.50,62.20 L18.33,58.05 L19.17,54.83 L20.00,57.77 L20.83,60.65 L21.67,62.93 L22.50,56.81 L23.33,60.13 L24.17,58.34 L25.00,54.78 L25.83,59.16 L26.67,55.60 L27.50,59.56 L28.33,57.99 L29.17,61.84 L30.00,59.51 L30.83,56.92 L31.67,51.35 L32.50,48.27 L33.33,47.29 L34.17,48.00 L35.00,49.97 L35.83,54.53 L36.67,51.30 L37.50,53.68 L38.33,53.73 L39.17,49.50 L40.00,51.99 L40.83,55.91 L41.67,59.26 L42.50,62.91 L43.33,66.35 L44.17,64.12 L45.00,64.81 L45.83,61.39 L46.67,59.98 L47.50,54.46 L48.33,54.61 L49.17,55.57 L50.00,51.39 L50.83,53.63 L51.67,48.92 L52.50,45.65 L53.33,47.54 L54.17,49.13 L55.00,46.91 L55.83,50.06 L56.67,50.78 L57.50,54.42 L58.33,52.83 L59.17,52.32 L60.00,52.07 L60.83,51.89 L61.67,49.80 L62.50,50.65 L63.33,54.68 L64.17,55.54 L65.00,58.17 L65.83,61.27 L66.67,65.17 L67.50,65.60 L68.33,65.05 L69.17,64.95 L70.00,61.65 L70.83,57.50 L71.67,59.68 L72.50,56.48 L73.33,51.51 L74.17,54.77 L75.00,57.93 L75.83,58.35 L76.67,55.01 L77.50,53.95 L78.33,51.96 L79.17,53.35 L80.00,50.54 L80.83,49.89 L81.67,41.92 L82.50,39.59 L83.33,35.97 L84.17,34.08 L85.00,28.98 L85.83,24.64 L86.67,21.64 L87.50,18.81 L88.33,22.21 L89.17,16.92 L90.00,13.34 L90.83,15.71 L91.67,15.65 L92.50,17.90 L93.33,18.39 L94.17,21.66 L95.00,16.07 L95.83,17.97 L96.67,22.48 L97.50,18.30 L98.33,18.94 L99.17,18.44 L100.00,13.14 L100.83,17.63"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'84%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_t_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_t_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.833333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,52.71 L0.83,54.70 L1.67,58.31 L2.50,52.97 L3.33,48.88 L4.17,48.76 L5.00,44.01 L5.83,40.18 L6.67,44.23 L7.50,45.15 L8.33,44.47 L9.17,44.73 L10.00,43.77 L10.83,40.20 L11.67,40.15 L12.50,36.47 L13.33,42.34 L14.17,38.71 L15.00,36.22 L15.83,36.42 L16.67,33.18 L17.50,34.57 L18.33,37.97 L19.17,35.58 L20.00,34.13 L20.83,34.96 L21.67,38.02 L22.50,40.03 L23.33,37.53 L24.17,37.88 L25.00,37.38 L25.83,37.61 L26.67,41.71 L27.50,45.73 L28.33,49.31 L29.17,47.27 L30.00,45.90 L30.83,44.14 L31.67,41.67 L32.50,46.91 L33.33,49.87 L34.17,48.00 L35.00,46.27 L35.83,47.44 L36.67,44.69 L37.50,40.87 L38.33,36.89 L39.17,37.41 L40.00,36.52 L40.83,38.15 L41.67,39.41 L42.50,39.10 L43.33,40.42 L44.17,40.55 L45.00,43.67 L45.83,44.59 L46.67,40.53 L47.50,40.99 L48.33,45.33 L49.17,47.68 L50.00,52.74 L50.83,54.32 L51.67,54.32 L52.50,50.18 L53.33,52.06 L54.17,50.55 L55.00,50.77 L55.83,45.76 L56.67,42.63 L57.50,40.16 L58.33,43.75 L59.17,45.33 L60.00,44.12 L60.83,46.53 L61.67,47.02 L62.50,47.42 L63.33,48.16 L64.17,46.90 L65.00,51.94 L65.83,56.37 L66.67,59.14 L67.50,59.37 L68.33,58.25 L69.17,54.39 L70.00,51.82 L70.83,56.63 L71.67,59.90 L72.50,54.96 L73.33,50.28 L74.17,45.39 L75.00,41.47 L75.83,45.34 L76.67,42.80 L77.50,39.39 L78.33,37.51 L79.17,37.19 L80.00,38.89 L80.83,34.54 L81.67,27.79 L82.50,30.74 L83.33,30.57 L84.17,30.68 L85.00,24.63 L85.83,24.02 L86.67,25.51 L87.50,29.36 L88.33,29.98 L89.17,28.55 L90.00,29.66 L90.83,30.72 L91.67,24.38 L92.50,27.69 L93.33,21.66 L94.17,21.07 L95.00,16.24 L95.83,20.03 L96.67,22.69 L97.50,26.67 L98.33,23.04 L99.17,22.65 L100.00,20.63 L100.83,21.39"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Replicas'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '1ch' } as React.CSSProperties
                                }
                              >
                                {'1'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_u_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_u_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'5'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.833333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,80.00 L0.83,80.00 L1.67,80.00 L2.50,80.00 L3.33,80.00 L4.17,80.00 L5.00,80.00 L5.83,80.00 L6.67,80.00 L7.50,80.00 L8.33,80.00 L9.17,80.00 L10.00,80.00 L10.83,80.00 L11.67,80.00 L12.50,80.00 L13.33,80.00 L14.17,80.00 L15.00,80.00 L15.83,80.00 L16.67,80.00 L17.50,80.00 L18.33,80.00 L19.17,80.00 L20.00,80.00 L20.83,80.00 L21.67,80.00 L22.50,80.00 L23.33,80.00 L24.17,80.00 L25.00,80.00 L25.83,80.00 L26.67,80.00 L27.50,80.00 L28.33,80.00 L29.17,80.00 L30.00,80.00 L30.83,80.00 L31.67,80.00 L32.50,80.00 L33.33,80.00 L34.17,80.00 L35.00,80.00 L35.83,80.00 L36.67,80.00 L37.50,80.00 L38.33,80.00 L39.17,80.00 L40.00,80.00 L40.83,80.00 L41.67,80.00 L42.50,80.00 L43.33,80.00 L44.17,80.00 L45.00,80.00 L45.83,80.00 L46.67,80.00 L47.50,80.00 L48.33,80.00 L49.17,80.00 L50.00,80.00 L50.83,80.00 L51.67,80.00 L52.50,80.00 L53.33,80.00 L54.17,80.00 L55.00,80.00 L55.83,80.00 L56.67,80.00 L57.50,80.00 L58.33,80.00 L59.17,80.00 L60.00,80.00 L60.83,80.00 L61.67,80.00 L62.50,80.00 L63.33,80.00 L64.17,80.00 L65.00,80.00 L65.83,80.00 L66.67,80.00 L67.50,80.00 L68.33,80.00 L69.17,80.00 L70.00,80.00 L70.83,80.00 L71.67,80.00 L72.50,80.00 L73.33,80.00 L74.17,80.00 L75.00,80.00 L75.83,80.00 L76.67,80.00 L77.50,80.00 L78.33,80.00 L79.17,80.00 L80.00,80.00 L80.83,80.00 L81.67,80.00 L82.50,80.00 L83.33,80.00 L84.17,80.00 L85.00,80.00 L85.83,80.00 L86.67,80.00 L87.50,80.00 L88.33,80.00 L89.17,80.00 L90.00,80.00 L90.83,80.00 L91.67,80.00 L92.50,80.00 L93.33,80.00 L94.17,80.00 L95.00,80.00 L95.83,80.00 L96.67,80.00 L97.50,80.00 L98.33,80.00 L99.17,80.00 L100.00,80.00 L100.83,80.00"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M8.5 4.5V15.5M4.5 8.5H15.5M4.5 6.63333C4.5 5.88659 4.5 5.51323 4.64533 5.22801C4.77315 4.97713 4.97713 4.77315 5.22801 4.64533C5.51323 4.5 5.88659 4.5 6.63333 4.5H13.3667C14.1134 4.5 14.4868 4.5 14.772 4.64533C15.0229 4.77315 15.2269 4.97713 15.3547 5.22801C15.5 5.51323 15.5 5.88659 15.5 6.63333V13.3667C15.5 14.1134 15.5 14.4868 15.3547 14.772C15.2269 15.0229 15.0229 15.2269 14.772 15.3547C14.4868 15.5 14.1134 15.5 13.3667 15.5H6.63333C5.88659 15.5 5.51323 15.5 5.22801 15.3547C4.97713 15.2269 4.77315 15.0229 4.64533 14.772C4.5 14.4868 4.5 14.1134 4.5 13.3667V6.63333Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'Database'}
                          </span>
                        </div>
                        <span className="text-sm/5 whitespace-nowrap text-default">
                          {'Stealth MySQL'}
                        </span>
                      </div>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'49%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_v_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_v_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.833333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,58.09 L0.83,57.88 L1.67,56.77 L2.50,55.51 L3.33,55.11 L4.17,54.99 L5.00,57.33 L5.83,56.29 L6.67,58.85 L7.50,60.73 L8.33,60.18 L9.17,61.90 L10.00,61.51 L10.83,63.39 L11.67,64.27 L12.50,64.00 L13.33,61.83 L14.17,63.20 L15.00,64.31 L15.83,66.15 L16.67,67.39 L17.50,64.71 L18.33,63.01 L19.17,63.45 L20.00,62.51 L20.83,63.26 L21.67,61.65 L22.50,59.70 L23.33,60.30 L24.17,57.84 L25.00,60.43 L25.83,61.29 L26.67,59.14 L27.50,58.11 L28.33,58.51 L29.17,57.27 L30.00,56.50 L30.83,57.86 L31.67,59.30 L32.50,61.13 L33.33,58.55 L34.17,58.70 L35.00,58.23 L35.83,57.88 L36.67,55.85 L37.50,55.09 L38.33,56.03 L39.17,58.04 L40.00,57.09 L40.83,57.06 L41.67,58.70 L42.50,56.42 L43.33,55.53 L44.17,56.64 L45.00,57.66 L45.83,57.50 L46.67,56.72 L47.50,58.54 L48.33,57.29 L49.17,59.28 L50.00,57.56 L50.83,58.88 L51.67,56.85 L52.50,54.83 L53.33,53.18 L54.17,55.91 L55.00,54.11 L55.83,56.82 L56.67,56.68 L57.50,58.15 L58.33,57.22 L59.17,56.59 L60.00,56.43 L60.83,54.51 L61.67,52.75 L62.50,53.11 L63.33,51.29 L64.17,54.38 L65.00,53.23 L65.83,53.33 L66.67,55.91 L67.50,56.57 L68.33,56.54 L69.17,54.55 L70.00,53.86 L70.83,54.16 L71.67,52.66 L72.50,51.30 L73.33,52.64 L74.17,54.20 L75.00,54.13 L75.83,52.44 L76.67,52.62 L77.50,53.19 L78.33,51.58 L79.17,51.25 L80.00,50.81 L80.83,53.96 L81.67,56.15 L82.50,58.79 L83.33,58.78 L84.17,57.08 L85.00,57.86 L85.83,57.53 L86.67,57.34 L87.50,55.29 L88.33,57.79 L89.17,57.26 L90.00,55.37 L90.83,54.84 L91.67,54.77 L92.50,56.44 L93.33,57.37 L94.17,57.11 L95.00,57.94 L95.83,59.89 L96.67,58.75 L97.50,58.18 L98.33,60.08 L99.17,60.24 L100.00,60.02 L100.83,61.19"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'66%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_10_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_10_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.833333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,60.45 L0.83,59.79 L1.67,59.36 L2.50,62.71 L3.33,60.59 L4.17,56.52 L5.00,55.50 L5.83,55.01 L6.67,54.75 L7.50,52.19 L8.33,47.60 L9.17,50.74 L10.00,50.58 L10.83,47.54 L11.67,51.30 L12.50,47.42 L13.33,51.82 L14.17,53.17 L15.00,55.53 L15.83,53.12 L16.67,51.30 L17.50,50.52 L18.33,48.46 L19.17,49.22 L20.00,52.88 L20.83,51.11 L21.67,54.21 L22.50,49.75 L23.33,54.20 L24.17,53.37 L25.00,54.32 L25.83,52.59 L26.67,51.08 L27.50,49.89 L28.33,50.40 L29.17,49.95 L30.00,50.92 L30.83,51.16 L31.67,52.01 L32.50,51.21 L33.33,46.98 L34.17,45.29 L35.00,46.61 L35.83,42.70 L36.67,46.24 L37.50,50.37 L38.33,51.85 L39.17,47.44 L40.00,49.64 L40.83,53.37 L41.67,57.16 L42.50,60.40 L43.33,55.58 L44.17,51.77 L45.00,47.52 L45.83,44.41 L46.67,46.04 L47.50,47.80 L48.33,46.00 L49.17,44.56 L50.00,45.27 L50.83,43.58 L51.67,45.43 L52.50,46.75 L53.33,43.84 L54.17,48.14 L55.00,52.59 L55.83,50.79 L56.67,49.75 L57.50,46.92 L58.33,43.90 L59.17,40.04 L60.00,42.02 L60.83,44.99 L61.67,46.95 L62.50,44.07 L63.33,40.39 L64.17,44.89 L65.00,49.01 L65.83,48.93 L66.67,52.70 L67.50,52.99 L68.33,51.14 L69.17,48.58 L70.00,44.58 L70.83,41.00 L71.67,43.47 L72.50,45.17 L73.33,41.83 L74.17,44.08 L75.00,40.68 L75.83,42.90 L76.67,45.10 L77.50,41.75 L78.33,41.85 L79.17,42.93 L80.00,43.57 L80.83,41.42 L81.67,40.28 L82.50,45.10 L83.33,47.87 L84.17,45.80 L85.00,42.28 L85.83,39.54 L86.67,39.37 L87.50,38.66 L88.33,37.11 L89.17,33.82 L90.00,38.16 L90.83,38.16 L91.67,37.23 L92.50,39.17 L93.33,39.41 L94.17,38.50 L95.00,39.91 L95.83,45.30 L96.67,41.54 L97.50,42.43 L98.33,43.35 L99.17,43.80 L100.00,44.05 L100.83,42.68"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Storage'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Total'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '7ch' } as React.CSSProperties
                                }
                              >
                                {'5.29 GB'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_11_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_11_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'10 GB'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0 GB'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.833333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,44.59 L0.83,44.59 L1.67,44.59 L2.50,44.59 L3.33,44.59 L4.17,44.59 L5.00,44.59 L5.83,44.59 L6.67,44.59 L7.50,44.59 L8.33,44.59 L9.17,44.59 L10.00,44.59 L10.83,44.59 L11.67,44.59 L12.50,44.59 L13.33,44.59 L14.17,44.59 L15.00,44.59 L15.83,44.59 L16.67,44.59 L17.50,44.59 L18.33,45.91 L19.17,45.91 L20.00,45.91 L20.83,45.91 L21.67,45.91 L22.50,45.91 L23.33,45.91 L24.17,45.91 L25.00,45.91 L25.83,45.91 L26.67,45.91 L27.50,45.91 L28.33,45.91 L29.17,45.91 L30.00,45.91 L30.83,45.91 L31.67,45.91 L32.50,45.91 L33.33,45.91 L34.17,45.91 L35.00,45.91 L35.83,45.91 L36.67,45.91 L37.50,45.91 L38.33,46.86 L39.17,46.86 L40.00,46.86 L40.83,46.86 L41.67,46.86 L42.50,46.86 L43.33,46.86 L44.17,46.86 L45.00,46.86 L45.83,46.86 L46.67,46.86 L47.50,46.86 L48.33,46.86 L49.17,46.86 L50.00,46.86 L50.83,46.86 L51.67,46.86 L52.50,46.86 L53.33,46.86 L54.17,46.86 L55.00,46.86 L55.83,46.86 L56.67,46.86 L57.50,46.86 L58.33,47.20 L59.17,47.20 L60.00,47.20 L60.83,47.20 L61.67,47.20 L62.50,47.20 L63.33,47.20 L64.17,47.20 L65.00,47.20 L65.83,47.20 L66.67,47.20 L67.50,47.20 L68.33,47.20 L69.17,47.20 L70.00,47.20 L70.83,47.20 L71.67,47.20 L72.50,47.20 L73.33,47.20 L74.17,47.20 L75.00,47.20 L75.83,47.20 L76.67,47.20 L77.50,47.20 L78.33,49.46 L79.17,49.46 L80.00,49.46 L80.83,49.46 L81.67,49.46 L82.50,49.46 L83.33,49.46 L84.17,49.46 L85.00,49.46 L85.83,49.46 L86.67,49.46 L87.50,49.46 L88.33,49.46 L89.17,49.46 L90.00,49.46 L90.83,49.46 L91.67,49.46 L92.50,49.46 L93.33,49.46 L94.17,49.46 L95.00,49.46 L95.83,49.46 L96.67,49.46 L97.50,49.46 L98.33,47.15 L99.17,47.15 L100.00,47.15 L100.83,47.15"
                                fill="none"
                                stroke="#9ca3af"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-0 z-40 bg-white/50 mask-b-from-80%"
          style={{ opacity: '0' } as React.CSSProperties}
        ></div>
        <div
          className="absolute z-40"
          style={
            {
              top: '16px',
              right: '16px',
              bottom: '0px',
              width: '598px',
              transform: 'translateX(614px)',
            } as React.CSSProperties
          }
        >
          <div className="relative size-full">
            <div className="relative flex size-full flex-col overflow-hidden rounded-t-xl bg-white pb-20">
              <div className="pointer-events-none absolute inset-0 rounded-xl border border-slate-light-alpha-6 mask-b-from-80%"></div>
              <div className="flex flex-col gap-1.5 px-8 pt-8 pb-5">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-base/6 font-medium text-strong">
                    {'App cluster settings'}
                  </span>
                </div>
                <p className="text-sm/5 text-default">
                  {
                    'Your app cluster is responsible for serving incoming web traffic.'
                  }
                </p>
              </div>
              <div className="min-h-0 flex-1 overflow-hidden mask-b-from-90% px-8">
                <div className="grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[1fr]">
                  <div className="-mx-2 overflow-hidden px-2 transition-opacity duration-200 ease-out">
                    <div className="flex flex-col gap-6 pb-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-strong">
                            {'Compute'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'The amount of compute power to assign to each replica of your application.'
                            }
                          </p>
                        </div>
                        <div className="flex h-[38px] items-center gap-2 rounded-md bg-white px-3 shadow-xs-with-border">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 text-strong">
                            {'Flex 256 MB RAM'}
                          </span>
                          <span className="text-sm/5 text-weak">
                            {'· 1 vCPU'}
                          </span>
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="ml-auto size-5 shrink-0 text-default"
                          >
                            <path
                              d="M5.33333 6.66667L8 9.33333L10.6667 6.66667"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-8">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-strong">
                            {'Scale to zero'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'Scale this resource to zero when no activity is detected after the configured number of minutes.'
                            }
                          </p>
                        </div>
                        <div className="mt-0.5">
                          <div className="group relative h-5 w-[32px] shrink-0">
                            <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                            <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-8">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm/5 font-medium text-strong">
                      {'Autoscaling'}
                    </span>
                    <p className="text-[13px]/5 text-weak">
                      {
                        'Autoscale on HTTP demand. Configure CPU and RAM thresholds.'
                      }
                    </p>
                  </div>
                  <div className="mt-0.5">
                    <div
                      className="group relative h-5 w-[32px] shrink-0"
                      data-demo-id="autoscaling-toggle"
                    >
                      <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                      <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out">
                  <div className="-mx-2 overflow-hidden px-2 transition-opacity duration-200 ease-out opacity-0">
                    <div className="pt-4">
                      <div className="flex flex-col gap-5 rounded-lg border border-weaker bg-slate-light-1 p-6">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-default">
                            {'Replicas range'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'Set the minimum and maximum amount of replicas for your application.'
                            }
                          </p>
                        </div>
                        <div className="flex flex-col gap-4">
                          <div className="relative h-1.5 rounded-full border border-slate-light-7 bg-slate-light-5">
                            <div
                              className="absolute inset-y-0 left-0 rounded-full bg-cloud"
                              style={{ width: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replica-tick-1"
                              className="absolute top-1/2 size-0"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replica-tick-2"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '11.1111%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-3"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '22.2222%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-4"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '33.3333%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-5"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '44.4444%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-6"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '55.5556%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-7"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '66.6667%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-8"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '77.7778%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-9"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '88.8889%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-10"
                              className="absolute top-1/2 size-0"
                              style={{ left: '100%' } as React.CSSProperties}
                            ></div>
                            <div
                              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-xs-with-border"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replicas-thumb"
                              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-xs-with-border"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                          </div>
                          <div className="flex items-center justify-between text-[13px]/5">
                            <span className="tabular-nums transition-colors duration-150 ease-out text-strong">
                              {'1'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'2'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'3'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'4'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'5'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'6'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'7'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'8'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'9'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'10'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm/5 font-medium text-default">
                              {'CPU threshold'}
                            </span>
                            <p className="text-[13px]/5 text-weak">
                              {'Must be between 50% and 95%'}
                            </p>
                          </div>
                          <div className="relative flex h-8 w-[152px] shrink-0 items-center rounded-md bg-white px-3 shadow-xs-with-border">
                            <span className="text-sm/5 text-strong tabular-nums">
                              {'60'}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-sm/5 text-default">
                              {'%'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm/5 font-medium text-default">
                              {'RAM threshold'}
                            </span>
                            <p className="text-[13px]/5 text-weak">
                              {'Must be between 50% and 95%'}
                            </p>
                          </div>
                          <div className="relative flex h-8 w-[152px] shrink-0 items-center rounded-md bg-white px-3 shadow-xs-with-border">
                            <span className="text-sm/5 text-strong tabular-nums">
                              {'60'}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-sm/5 text-default">
                              {'%'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <div className="flex items-center justify-between gap-8">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm/5 font-medium text-strong">
                        {'Scheduler'}
                      </span>
                      <p className="text-[13px]/5 text-weak">
                        {
                          'Enable the Stealth scheduler to execute tasks when scheduled.'
                        }
                      </p>
                    </div>
                    <div className="mt-0.5">
                      <div className="group relative h-5 w-[32px] shrink-0">
                        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                        <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm/5 font-medium text-strong">
                        {'Background processes'}
                      </span>
                      <p className="text-[13px]/5 text-weak">
                        {
                          'Create background processes that run continuously on your application, handling queued jobs or providing services without direct user interaction.'
                        }
                      </p>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-lg border border-weaker bg-slate-light-1 px-6 py-10">
                      <span className="text-sm/5 font-medium text-strong">
                        {'No background processes'}
                      </span>
                      <span className="text-sm/5 text-default">
                        {"You don't have any background processes yet"}
                      </span>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-slate-light-alpha-6 bg-white text-strong shadow-xs mt-5">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-slate-light-2"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M10 4.5V15.5M4.5 10H15.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                        <span className="relative">
                          {'New background process'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-20 items-center justify-end gap-2.5 px-8">
              <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 border border-slate-light-alpha-6 bg-white text-strong shadow-xs">
                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-slate-light-2"></div>
                <span className="relative">{'Cancel'}</span>
              </div>
              <div
                className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 bg-[#151718] text-white"
                data-demo-id="update-cluster-button"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                <span className="relative">{'Update cluster'}</span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute top-0 left-0 z-50 origin-top-left"
          style={{ opacity: '0' } as React.CSSProperties}
          data-frame-cursor=""
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-sm"
          >
            <path
              d="M5.5 3.21V20.79c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.14h6.87a.5.5 0 0 0 .35-.86L6.35 2.85a.5.5 0 0 0-.85.36Z"
              fill="#0F172A"
              stroke="white"
              strokeWidth="1.5"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
}
function ScaleFrame2() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="2"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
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
                    <div className="flex items-center transition-[opacity,translate]">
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
                  <div className="flex h-8 min-w-44 items-center justify-between rounded-md border border-slate-light-alpha-7 bg-white/50 py-1 pr-3 pl-1.5 text-sm text-slate-light-8 shadow-xs transition-[opacity,translate] duration-150 ease-out">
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
                      className="absolute inset-0 object-cover object-center"
                      src="/images/cloud/home/cloud-user-avatar.webp"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2 grid transition-[grid-template-rows] duration-0 ease-out motion-safe:duration-200 grid-rows-[1fr]">
              <div className="overflow-hidden">
                <div className="mx-auto w-fit w-full max-w-[1920px] min-w-auto min-w-full px-9">
                  <PanelNav active="nav-monitoring" indicator="transform" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="flex gap-8 p-6">
                <div className="flex w-[185px] shrink-0 flex-col">
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Overview'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Requests'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 bg-[#f3f4f6] font-medium text-strong">
                    {'Metrics'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Queues'}
                  </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-4">
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'App'}
                          </span>
                        </div>
                      </div>
                      <div
                        className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0"
                        data-demo-id="app-settings-button"
                      >
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'88%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_s_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_s_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.186111px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,62.55 L0.83,56.61 L1.67,55.16 L2.50,51.02 L3.33,48.75 L4.17,48.65 L5.00,44.70 L5.83,49.73 L6.67,53.14 L7.50,53.85 L8.33,57.83 L9.17,56.24 L10.00,58.91 L10.83,58.07 L11.67,60.37 L12.50,62.20 L13.33,58.05 L14.17,54.83 L15.00,57.77 L15.83,60.65 L16.67,62.93 L17.50,56.81 L18.33,60.13 L19.17,58.34 L20.00,54.78 L20.83,59.16 L21.67,55.60 L22.50,59.56 L23.33,57.99 L24.17,61.84 L25.00,59.51 L25.83,56.92 L26.67,51.35 L27.50,48.27 L28.33,47.29 L29.17,48.00 L30.00,49.97 L30.83,54.53 L31.67,51.30 L32.50,53.68 L33.33,53.73 L34.17,49.50 L35.00,51.99 L35.83,55.91 L36.67,59.26 L37.50,62.91 L38.33,66.35 L39.17,64.12 L40.00,64.81 L40.83,61.39 L41.67,59.98 L42.50,54.46 L43.33,54.61 L44.17,55.57 L45.00,51.39 L45.83,53.63 L46.67,48.92 L47.50,45.65 L48.33,47.54 L49.17,49.13 L50.00,46.91 L50.83,50.06 L51.67,50.78 L52.50,54.42 L53.33,52.83 L54.17,52.32 L55.00,52.07 L55.83,51.89 L56.67,49.80 L57.50,50.65 L58.33,54.68 L59.17,55.54 L60.00,58.17 L60.83,61.27 L61.67,65.17 L62.50,65.60 L63.33,65.05 L64.17,64.95 L65.00,61.65 L65.83,57.50 L66.67,59.68 L67.50,56.48 L68.33,51.51 L69.17,54.77 L70.00,57.93 L70.83,58.35 L71.67,55.01 L72.50,53.95 L73.33,51.96 L74.17,53.35 L75.00,50.54 L75.83,49.89 L76.67,41.92 L77.50,39.59 L78.33,35.97 L79.17,34.08 L80.00,28.98 L80.83,24.64 L81.67,21.64 L82.50,18.81 L83.33,22.21 L84.17,16.92 L85.00,13.34 L85.83,15.71 L86.67,15.65 L87.50,17.90 L88.33,18.39 L89.17,21.66 L90.00,16.07 L90.83,17.97 L91.67,22.48 L92.50,18.30 L93.33,18.94 L94.17,18.44 L95.00,13.14 L95.83,17.63 L96.67,17.78 L97.50,12.38 L98.33,15.86 L99.17,11.60 L100.00,13.44 L100.83,14.07"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'92%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_t_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_t_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.158333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,44.01 L0.83,40.18 L1.67,44.23 L2.50,45.15 L3.33,44.47 L4.17,44.73 L5.00,43.77 L5.83,40.20 L6.67,40.15 L7.50,36.47 L8.33,42.34 L9.17,38.71 L10.00,36.22 L10.83,36.42 L11.67,33.18 L12.50,34.57 L13.33,37.97 L14.17,35.58 L15.00,34.13 L15.83,34.96 L16.67,38.02 L17.50,40.03 L18.33,37.53 L19.17,37.88 L20.00,37.38 L20.83,37.61 L21.67,41.71 L22.50,45.73 L23.33,49.31 L24.17,47.27 L25.00,45.90 L25.83,44.14 L26.67,41.67 L27.50,46.91 L28.33,49.87 L29.17,48.00 L30.00,46.27 L30.83,47.44 L31.67,44.69 L32.50,40.87 L33.33,36.89 L34.17,37.41 L35.00,36.52 L35.83,38.15 L36.67,39.41 L37.50,39.10 L38.33,40.42 L39.17,40.55 L40.00,43.67 L40.83,44.59 L41.67,40.53 L42.50,40.99 L43.33,45.33 L44.17,47.68 L45.00,52.74 L45.83,54.32 L46.67,54.32 L47.50,50.18 L48.33,52.06 L49.17,50.55 L50.00,50.77 L50.83,45.76 L51.67,42.63 L52.50,40.16 L53.33,43.75 L54.17,45.33 L55.00,44.12 L55.83,46.53 L56.67,47.02 L57.50,47.42 L58.33,48.16 L59.17,46.90 L60.00,51.94 L60.83,56.37 L61.67,59.14 L62.50,59.37 L63.33,58.25 L64.17,54.39 L65.00,51.82 L65.83,56.63 L66.67,59.90 L67.50,54.96 L68.33,50.28 L69.17,45.39 L70.00,41.47 L70.83,45.34 L71.67,42.80 L72.50,39.39 L73.33,37.51 L74.17,37.19 L75.00,38.89 L75.83,34.54 L76.67,27.79 L77.50,30.74 L78.33,30.57 L79.17,30.68 L80.00,24.63 L80.83,24.02 L81.67,25.51 L82.50,29.36 L83.33,29.98 L84.17,28.55 L85.00,29.66 L85.83,30.72 L86.67,24.38 L87.50,27.69 L88.33,21.66 L89.17,21.07 L90.00,16.24 L90.83,20.03 L91.67,22.69 L92.50,26.67 L93.33,23.04 L94.17,22.65 L95.00,20.63 L95.83,21.39 L96.67,19.19 L97.50,17.10 L98.33,13.21 L99.17,12.44 L100.00,10.38 L100.83,7.82"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Replicas'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '1ch' } as React.CSSProperties
                                }
                              >
                                {'1'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_u_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_u_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'5'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.158333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,80.00 L0.83,80.00 L1.67,80.00 L2.50,80.00 L3.33,80.00 L4.17,80.00 L5.00,80.00 L5.83,80.00 L6.67,80.00 L7.50,80.00 L8.33,80.00 L9.17,80.00 L10.00,80.00 L10.83,80.00 L11.67,80.00 L12.50,80.00 L13.33,80.00 L14.17,80.00 L15.00,80.00 L15.83,80.00 L16.67,80.00 L17.50,80.00 L18.33,80.00 L19.17,80.00 L20.00,80.00 L20.83,80.00 L21.67,80.00 L22.50,80.00 L23.33,80.00 L24.17,80.00 L25.00,80.00 L25.83,80.00 L26.67,80.00 L27.50,80.00 L28.33,80.00 L29.17,80.00 L30.00,80.00 L30.83,80.00 L31.67,80.00 L32.50,80.00 L33.33,80.00 L34.17,80.00 L35.00,80.00 L35.83,80.00 L36.67,80.00 L37.50,80.00 L38.33,80.00 L39.17,80.00 L40.00,80.00 L40.83,80.00 L41.67,80.00 L42.50,80.00 L43.33,80.00 L44.17,80.00 L45.00,80.00 L45.83,80.00 L46.67,80.00 L47.50,80.00 L48.33,80.00 L49.17,80.00 L50.00,80.00 L50.83,80.00 L51.67,80.00 L52.50,80.00 L53.33,80.00 L54.17,80.00 L55.00,80.00 L55.83,80.00 L56.67,80.00 L57.50,80.00 L58.33,80.00 L59.17,80.00 L60.00,80.00 L60.83,80.00 L61.67,80.00 L62.50,80.00 L63.33,80.00 L64.17,80.00 L65.00,80.00 L65.83,80.00 L66.67,80.00 L67.50,80.00 L68.33,80.00 L69.17,80.00 L70.00,80.00 L70.83,80.00 L71.67,80.00 L72.50,80.00 L73.33,80.00 L74.17,80.00 L75.00,80.00 L75.83,80.00 L76.67,80.00 L77.50,80.00 L78.33,80.00 L79.17,80.00 L80.00,80.00 L80.83,80.00 L81.67,80.00 L82.50,80.00 L83.33,80.00 L84.17,80.00 L85.00,80.00 L85.83,80.00 L86.67,80.00 L87.50,80.00 L88.33,80.00 L89.17,80.00 L90.00,80.00 L90.83,80.00 L91.67,80.00 L92.50,80.00 L93.33,80.00 L94.17,80.00 L95.00,80.00 L95.83,80.00 L96.67,80.00 L97.50,80.00 L98.33,80.00 L99.17,80.00 L100.00,80.00 L100.83,80.00"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M8.5 4.5V15.5M4.5 8.5H15.5M4.5 6.63333C4.5 5.88659 4.5 5.51323 4.64533 5.22801C4.77315 4.97713 4.97713 4.77315 5.22801 4.64533C5.51323 4.5 5.88659 4.5 6.63333 4.5H13.3667C14.1134 4.5 14.4868 4.5 14.772 4.64533C15.0229 4.77315 15.2269 4.97713 15.3547 5.22801C15.5 5.51323 15.5 5.88659 15.5 6.63333V13.3667C15.5 14.1134 15.5 14.4868 15.3547 14.772C15.2269 15.0229 15.0229 15.2269 14.772 15.3547C14.4868 15.5 14.1134 15.5 13.3667 15.5H6.63333C5.88659 15.5 5.51323 15.5 5.22801 15.3547C4.97713 15.2269 4.77315 15.0229 4.64533 14.772C4.5 14.4868 4.5 14.1134 4.5 13.3667V6.63333Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'Database'}
                          </span>
                        </div>
                        <span className="text-sm/5 whitespace-nowrap text-default">
                          {'Stealth MySQL'}
                        </span>
                      </div>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'49%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_v_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_v_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.158333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,57.33 L0.83,56.29 L1.67,58.85 L2.50,60.73 L3.33,60.18 L4.17,61.90 L5.00,61.51 L5.83,63.39 L6.67,64.27 L7.50,64.00 L8.33,61.83 L9.17,63.20 L10.00,64.31 L10.83,66.15 L11.67,67.39 L12.50,64.71 L13.33,63.01 L14.17,63.45 L15.00,62.51 L15.83,63.26 L16.67,61.65 L17.50,59.70 L18.33,60.30 L19.17,57.84 L20.00,60.43 L20.83,61.29 L21.67,59.14 L22.50,58.11 L23.33,58.51 L24.17,57.27 L25.00,56.50 L25.83,57.86 L26.67,59.30 L27.50,61.13 L28.33,58.55 L29.17,58.70 L30.00,58.23 L30.83,57.88 L31.67,55.85 L32.50,55.09 L33.33,56.03 L34.17,58.04 L35.00,57.09 L35.83,57.06 L36.67,58.70 L37.50,56.42 L38.33,55.53 L39.17,56.64 L40.00,57.66 L40.83,57.50 L41.67,56.72 L42.50,58.54 L43.33,57.29 L44.17,59.28 L45.00,57.56 L45.83,58.88 L46.67,56.85 L47.50,54.83 L48.33,53.18 L49.17,55.91 L50.00,54.11 L50.83,56.82 L51.67,56.68 L52.50,58.15 L53.33,57.22 L54.17,56.59 L55.00,56.43 L55.83,54.51 L56.67,52.75 L57.50,53.11 L58.33,51.29 L59.17,54.38 L60.00,53.23 L60.83,53.33 L61.67,55.91 L62.50,56.57 L63.33,56.54 L64.17,54.55 L65.00,53.86 L65.83,54.16 L66.67,52.66 L67.50,51.30 L68.33,52.64 L69.17,54.20 L70.00,54.13 L70.83,52.44 L71.67,52.62 L72.50,53.19 L73.33,51.58 L74.17,51.25 L75.00,50.81 L75.83,53.96 L76.67,56.15 L77.50,58.79 L78.33,58.78 L79.17,57.08 L80.00,57.86 L80.83,57.53 L81.67,57.34 L82.50,55.29 L83.33,57.79 L84.17,57.26 L85.00,55.37 L85.83,54.84 L86.67,54.77 L87.50,56.44 L88.33,57.37 L89.17,57.11 L90.00,57.94 L90.83,59.89 L91.67,58.75 L92.50,58.18 L93.33,60.08 L94.17,60.24 L95.00,60.02 L95.83,61.19 L96.67,61.55 L97.50,60.65 L98.33,62.08 L99.17,59.76 L100.00,62.13 L100.83,61.58"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'66%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_10_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_10_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.147222px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,55.50 L0.83,55.01 L1.67,54.75 L2.50,52.19 L3.33,47.60 L4.17,50.74 L5.00,50.58 L5.83,47.54 L6.67,51.30 L7.50,47.42 L8.33,51.82 L9.17,53.17 L10.00,55.53 L10.83,53.12 L11.67,51.30 L12.50,50.52 L13.33,48.46 L14.17,49.22 L15.00,52.88 L15.83,51.11 L16.67,54.21 L17.50,49.75 L18.33,54.20 L19.17,53.37 L20.00,54.32 L20.83,52.59 L21.67,51.08 L22.50,49.89 L23.33,50.40 L24.17,49.95 L25.00,50.92 L25.83,51.16 L26.67,52.01 L27.50,51.21 L28.33,46.98 L29.17,45.29 L30.00,46.61 L30.83,42.70 L31.67,46.24 L32.50,50.37 L33.33,51.85 L34.17,47.44 L35.00,49.64 L35.83,53.37 L36.67,57.16 L37.50,60.40 L38.33,55.58 L39.17,51.77 L40.00,47.52 L40.83,44.41 L41.67,46.04 L42.50,47.80 L43.33,46.00 L44.17,44.56 L45.00,45.27 L45.83,43.58 L46.67,45.43 L47.50,46.75 L48.33,43.84 L49.17,48.14 L50.00,52.59 L50.83,50.79 L51.67,49.75 L52.50,46.92 L53.33,43.90 L54.17,40.04 L55.00,42.02 L55.83,44.99 L56.67,46.95 L57.50,44.07 L58.33,40.39 L59.17,44.89 L60.00,49.01 L60.83,48.93 L61.67,52.70 L62.50,52.99 L63.33,51.14 L64.17,48.58 L65.00,44.58 L65.83,41.00 L66.67,43.47 L67.50,45.17 L68.33,41.83 L69.17,44.08 L70.00,40.68 L70.83,42.90 L71.67,45.10 L72.50,41.75 L73.33,41.85 L74.17,42.93 L75.00,43.57 L75.83,41.42 L76.67,40.28 L77.50,45.10 L78.33,47.87 L79.17,45.80 L80.00,42.28 L80.83,39.54 L81.67,39.37 L82.50,38.66 L83.33,37.11 L84.17,33.82 L85.00,38.16 L85.83,38.16 L86.67,37.23 L87.50,39.17 L88.33,39.41 L89.17,38.50 L90.00,39.91 L90.83,45.30 L91.67,41.54 L92.50,42.43 L93.33,43.35 L94.17,43.80 L95.00,44.05 L95.83,42.68 L96.67,43.24 L97.50,41.81 L98.33,45.67 L99.17,44.95 L100.00,46.02 L100.83,46.61"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Storage'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Total'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '7ch' } as React.CSSProperties
                                }
                              >
                                {'5.29 GB'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_11_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_11_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'10 GB'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0 GB'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.147222px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,44.59 L0.83,44.59 L1.67,44.59 L2.50,44.59 L3.33,44.59 L4.17,44.59 L5.00,44.59 L5.83,44.59 L6.67,44.59 L7.50,44.59 L8.33,44.59 L9.17,44.59 L10.00,44.59 L10.83,44.59 L11.67,44.59 L12.50,44.59 L13.33,45.91 L14.17,45.91 L15.00,45.91 L15.83,45.91 L16.67,45.91 L17.50,45.91 L18.33,45.91 L19.17,45.91 L20.00,45.91 L20.83,45.91 L21.67,45.91 L22.50,45.91 L23.33,45.91 L24.17,45.91 L25.00,45.91 L25.83,45.91 L26.67,45.91 L27.50,45.91 L28.33,45.91 L29.17,45.91 L30.00,45.91 L30.83,45.91 L31.67,45.91 L32.50,45.91 L33.33,46.86 L34.17,46.86 L35.00,46.86 L35.83,46.86 L36.67,46.86 L37.50,46.86 L38.33,46.86 L39.17,46.86 L40.00,46.86 L40.83,46.86 L41.67,46.86 L42.50,46.86 L43.33,46.86 L44.17,46.86 L45.00,46.86 L45.83,46.86 L46.67,46.86 L47.50,46.86 L48.33,46.86 L49.17,46.86 L50.00,46.86 L50.83,46.86 L51.67,46.86 L52.50,46.86 L53.33,47.20 L54.17,47.20 L55.00,47.20 L55.83,47.20 L56.67,47.20 L57.50,47.20 L58.33,47.20 L59.17,47.20 L60.00,47.20 L60.83,47.20 L61.67,47.20 L62.50,47.20 L63.33,47.20 L64.17,47.20 L65.00,47.20 L65.83,47.20 L66.67,47.20 L67.50,47.20 L68.33,47.20 L69.17,47.20 L70.00,47.20 L70.83,47.20 L71.67,47.20 L72.50,47.20 L73.33,49.46 L74.17,49.46 L75.00,49.46 L75.83,49.46 L76.67,49.46 L77.50,49.46 L78.33,49.46 L79.17,49.46 L80.00,49.46 L80.83,49.46 L81.67,49.46 L82.50,49.46 L83.33,49.46 L84.17,49.46 L85.00,49.46 L85.83,49.46 L86.67,49.46 L87.50,49.46 L88.33,49.46 L89.17,49.46 L90.00,49.46 L90.83,49.46 L91.67,49.46 L92.50,49.46 L93.33,47.15 L94.17,47.15 L95.00,47.15 L95.83,47.15 L96.67,47.15 L97.50,47.15 L98.33,47.15 L99.17,47.15 L100.00,47.15 L100.83,47.15"
                                fill="none"
                                stroke="#9ca3af"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-0 z-40 bg-white/50 mask-b-from-80%"
          style={{ opacity: '1' } as React.CSSProperties}
        ></div>
        <div
          className="absolute z-40"
          style={
            {
              top: '16px',
              right: '16px',
              bottom: '0px',
              width: '598px',
              transform: 'none',
            } as React.CSSProperties
          }
        >
          <div className="relative size-full">
            <div className="relative flex size-full flex-col overflow-hidden rounded-t-xl bg-white pb-20">
              <div className="pointer-events-none absolute inset-0 rounded-xl border border-slate-light-alpha-6 mask-b-from-80%"></div>
              <div className="flex flex-col gap-1.5 px-8 pt-8 pb-5">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-base/6 font-medium text-strong">
                    {'App cluster settings'}
                  </span>
                </div>
                <p className="text-sm/5 text-default">
                  {
                    'Your app cluster is responsible for serving incoming web traffic.'
                  }
                </p>
              </div>
              <div className="min-h-0 flex-1 overflow-hidden mask-b-from-90% px-8">
                <div className="grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[1fr]">
                  <div className="-mx-2 overflow-hidden px-2 transition-opacity duration-200 ease-out">
                    <div className="flex flex-col gap-6 pb-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-strong">
                            {'Compute'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'The amount of compute power to assign to each replica of your application.'
                            }
                          </p>
                        </div>
                        <div className="flex h-[38px] items-center gap-2 rounded-md bg-white px-3 shadow-xs-with-border">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 text-strong">
                            {'Flex 256 MB RAM'}
                          </span>
                          <span className="text-sm/5 text-weak">
                            {'· 1 vCPU'}
                          </span>
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="ml-auto size-5 shrink-0 text-default"
                          >
                            <path
                              d="M5.33333 6.66667L8 9.33333L10.6667 6.66667"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-8">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-strong">
                            {'Scale to zero'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'Scale this resource to zero when no activity is detected after the configured number of minutes.'
                            }
                          </p>
                        </div>
                        <div className="mt-0.5">
                          <div className="group relative h-5 w-[32px] shrink-0">
                            <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                            <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-8">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm/5 font-medium text-strong">
                      {'Autoscaling'}
                    </span>
                    <p className="text-[13px]/5 text-weak">
                      {
                        'Autoscale on HTTP demand. Configure CPU and RAM thresholds.'
                      }
                    </p>
                  </div>
                  <div className="mt-0.5">
                    <div
                      className="group relative h-5 w-[32px] shrink-0"
                      data-demo-id="autoscaling-toggle"
                      data-demo-hover=""
                      data-demo-active=""
                    >
                      <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                      <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out">
                  <div className="-mx-2 overflow-hidden px-2 transition-opacity duration-200 ease-out opacity-0">
                    <div className="pt-4">
                      <div className="flex flex-col gap-5 rounded-lg border border-weaker bg-slate-light-1 p-6">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-default">
                            {'Replicas range'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'Set the minimum and maximum amount of replicas for your application.'
                            }
                          </p>
                        </div>
                        <div className="flex flex-col gap-4">
                          <div className="relative h-1.5 rounded-full border border-slate-light-7 bg-slate-light-5">
                            <div
                              className="absolute inset-y-0 left-0 rounded-full bg-cloud"
                              style={{ width: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replica-tick-1"
                              className="absolute top-1/2 size-0"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replica-tick-2"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '11.1111%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-3"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '22.2222%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-4"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '33.3333%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-5"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '44.4444%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-6"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '55.5556%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-7"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '66.6667%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-8"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '77.7778%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-9"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '88.8889%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-10"
                              className="absolute top-1/2 size-0"
                              style={{ left: '100%' } as React.CSSProperties}
                            ></div>
                            <div
                              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-xs-with-border"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replicas-thumb"
                              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-xs-with-border"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                          </div>
                          <div className="flex items-center justify-between text-[13px]/5">
                            <span className="tabular-nums transition-colors duration-150 ease-out text-strong">
                              {'1'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'2'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'3'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'4'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'5'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'6'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'7'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'8'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'9'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'10'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm/5 font-medium text-default">
                              {'CPU threshold'}
                            </span>
                            <p className="text-[13px]/5 text-weak">
                              {'Must be between 50% and 95%'}
                            </p>
                          </div>
                          <div className="relative flex h-8 w-[152px] shrink-0 items-center rounded-md bg-white px-3 shadow-xs-with-border">
                            <span className="text-sm/5 text-strong tabular-nums">
                              {'60'}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-sm/5 text-default">
                              {'%'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm/5 font-medium text-default">
                              {'RAM threshold'}
                            </span>
                            <p className="text-[13px]/5 text-weak">
                              {'Must be between 50% and 95%'}
                            </p>
                          </div>
                          <div className="relative flex h-8 w-[152px] shrink-0 items-center rounded-md bg-white px-3 shadow-xs-with-border">
                            <span className="text-sm/5 text-strong tabular-nums">
                              {'60'}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-sm/5 text-default">
                              {'%'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <div className="flex items-center justify-between gap-8">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm/5 font-medium text-strong">
                        {'Scheduler'}
                      </span>
                      <p className="text-[13px]/5 text-weak">
                        {
                          'Enable the Stealth scheduler to execute tasks when scheduled.'
                        }
                      </p>
                    </div>
                    <div className="mt-0.5">
                      <div className="group relative h-5 w-[32px] shrink-0">
                        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                        <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm/5 font-medium text-strong">
                        {'Background processes'}
                      </span>
                      <p className="text-[13px]/5 text-weak">
                        {
                          'Create background processes that run continuously on your application, handling queued jobs or providing services without direct user interaction.'
                        }
                      </p>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-lg border border-weaker bg-slate-light-1 px-6 py-10">
                      <span className="text-sm/5 font-medium text-strong">
                        {'No background processes'}
                      </span>
                      <span className="text-sm/5 text-default">
                        {"You don't have any background processes yet"}
                      </span>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-slate-light-alpha-6 bg-white text-strong shadow-xs mt-5">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-slate-light-2"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M10 4.5V15.5M4.5 10H15.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                        <span className="relative">
                          {'New background process'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-20 items-center justify-end gap-2.5 px-8">
              <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 border border-slate-light-alpha-6 bg-white text-strong shadow-xs">
                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-slate-light-2"></div>
                <span className="relative">{'Cancel'}</span>
              </div>
              <div
                className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 bg-[#151718] text-white"
                data-demo-id="update-cluster-button"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                <span className="relative">{'Update cluster'}</span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute top-0 left-0 z-50 origin-top-left"
          style={{ opacity: '0' } as React.CSSProperties}
          data-frame-cursor=""
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-sm"
          >
            <path
              d="M5.5 3.21V20.79c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.14h6.87a.5.5 0 0 0 .35-.86L6.35 2.85a.5.5 0 0 0-.85.36Z"
              fill="#0F172A"
              stroke="white"
              strokeWidth="1.5"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
}
function ScaleFrame3() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="3"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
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
                    <div className="flex items-center transition-[opacity,translate]">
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
                  <div className="flex h-8 min-w-44 items-center justify-between rounded-md border border-slate-light-alpha-7 bg-white/50 py-1 pr-3 pl-1.5 text-sm text-slate-light-8 shadow-xs transition-[opacity,translate] duration-150 ease-out">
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
                      className="absolute inset-0 object-cover object-center"
                      src="/images/cloud/home/cloud-user-avatar.webp"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2 grid transition-[grid-template-rows] duration-0 ease-out motion-safe:duration-200 grid-rows-[1fr]">
              <div className="overflow-hidden">
                <div className="mx-auto w-fit w-full max-w-[1920px] min-w-auto min-w-full px-9">
                  <PanelNav active="nav-monitoring" indicator="transform" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="flex gap-8 p-6">
                <div className="flex w-[185px] shrink-0 flex-col">
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Overview'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Requests'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 bg-[#f3f4f6] font-medium text-strong">
                    {'Metrics'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Queues'}
                  </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-4">
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'App'}
                          </span>
                        </div>
                      </div>
                      <div
                        className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0"
                        data-demo-id="app-settings-button"
                      >
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'92%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_s_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_s_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'none',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,51.02 L0.83,48.75 L1.67,48.65 L2.50,44.70 L3.33,49.73 L4.17,53.14 L5.00,53.85 L5.83,57.83 L6.67,56.24 L7.50,58.91 L8.33,58.07 L9.17,60.37 L10.00,62.20 L10.83,58.05 L11.67,54.83 L12.50,57.77 L13.33,60.65 L14.17,62.93 L15.00,56.81 L15.83,60.13 L16.67,58.34 L17.50,54.78 L18.33,59.16 L19.17,55.60 L20.00,59.56 L20.83,57.99 L21.67,61.84 L22.50,59.51 L23.33,56.92 L24.17,51.35 L25.00,48.27 L25.83,47.29 L26.67,48.00 L27.50,49.97 L28.33,54.53 L29.17,51.30 L30.00,53.68 L30.83,53.73 L31.67,49.50 L32.50,51.99 L33.33,55.91 L34.17,59.26 L35.00,62.91 L35.83,66.35 L36.67,64.12 L37.50,64.81 L38.33,61.39 L39.17,59.98 L40.00,54.46 L40.83,54.61 L41.67,55.57 L42.50,51.39 L43.33,53.63 L44.17,48.92 L45.00,45.65 L45.83,47.54 L46.67,49.13 L47.50,46.91 L48.33,50.06 L49.17,50.78 L50.00,54.42 L50.83,52.83 L51.67,52.32 L52.50,52.07 L53.33,51.89 L54.17,49.80 L55.00,50.65 L55.83,54.68 L56.67,55.54 L57.50,58.17 L58.33,61.27 L59.17,65.17 L60.00,65.60 L60.83,65.05 L61.67,64.95 L62.50,61.65 L63.33,57.50 L64.17,59.68 L65.00,56.48 L65.83,51.51 L66.67,54.77 L67.50,57.93 L68.33,58.35 L69.17,55.01 L70.00,53.95 L70.83,51.96 L71.67,53.35 L72.50,50.54 L73.33,49.89 L74.17,41.92 L75.00,39.59 L75.83,35.97 L76.67,34.08 L77.50,28.98 L78.33,24.64 L79.17,21.64 L80.00,18.81 L80.83,22.21 L81.67,16.92 L82.50,13.34 L83.33,15.71 L84.17,15.65 L85.00,17.90 L85.83,18.39 L86.67,21.66 L87.50,16.07 L88.33,17.97 L89.17,22.48 L90.00,18.30 L90.83,18.94 L91.67,18.44 L92.50,13.14 L93.33,17.63 L94.17,17.78 L95.00,12.38 L95.83,15.86 L96.67,11.60 L97.50,13.44 L98.33,14.07 L99.17,9.92 L100.00,7.56 L100.83,8.86"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'96%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_t_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_t_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'none',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,45.15 L0.83,44.47 L1.67,44.73 L2.50,43.77 L3.33,40.20 L4.17,40.15 L5.00,36.47 L5.83,42.34 L6.67,38.71 L7.50,36.22 L8.33,36.42 L9.17,33.18 L10.00,34.57 L10.83,37.97 L11.67,35.58 L12.50,34.13 L13.33,34.96 L14.17,38.02 L15.00,40.03 L15.83,37.53 L16.67,37.88 L17.50,37.38 L18.33,37.61 L19.17,41.71 L20.00,45.73 L20.83,49.31 L21.67,47.27 L22.50,45.90 L23.33,44.14 L24.17,41.67 L25.00,46.91 L25.83,49.87 L26.67,48.00 L27.50,46.27 L28.33,47.44 L29.17,44.69 L30.00,40.87 L30.83,36.89 L31.67,37.41 L32.50,36.52 L33.33,38.15 L34.17,39.41 L35.00,39.10 L35.83,40.42 L36.67,40.55 L37.50,43.67 L38.33,44.59 L39.17,40.53 L40.00,40.99 L40.83,45.33 L41.67,47.68 L42.50,52.74 L43.33,54.32 L44.17,54.32 L45.00,50.18 L45.83,52.06 L46.67,50.55 L47.50,50.77 L48.33,45.76 L49.17,42.63 L50.00,40.16 L50.83,43.75 L51.67,45.33 L52.50,44.12 L53.33,46.53 L54.17,47.02 L55.00,47.42 L55.83,48.16 L56.67,46.90 L57.50,51.94 L58.33,56.37 L59.17,59.14 L60.00,59.37 L60.83,58.25 L61.67,54.39 L62.50,51.82 L63.33,56.63 L64.17,59.90 L65.00,54.96 L65.83,50.28 L66.67,45.39 L67.50,41.47 L68.33,45.34 L69.17,42.80 L70.00,39.39 L70.83,37.51 L71.67,37.19 L72.50,38.89 L73.33,34.54 L74.17,27.79 L75.00,30.74 L75.83,30.57 L76.67,30.68 L77.50,24.63 L78.33,24.02 L79.17,25.51 L80.00,29.36 L80.83,29.98 L81.67,28.55 L82.50,29.66 L83.33,30.72 L84.17,24.38 L85.00,27.69 L85.83,21.66 L86.67,21.07 L87.50,16.24 L88.33,20.03 L89.17,22.69 L90.00,26.67 L90.83,23.04 L91.67,22.65 L92.50,20.63 L93.33,21.39 L94.17,19.19 L95.00,17.10 L95.83,13.21 L96.67,12.44 L97.50,10.38 L98.33,7.82 L99.17,4.00 L100.00,4.67 L100.83,7.33"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Replicas'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '1ch' } as React.CSSProperties
                                }
                              >
                                {'1'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_u_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_u_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'5'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'none',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,80.00 L0.83,80.00 L1.67,80.00 L2.50,80.00 L3.33,80.00 L4.17,80.00 L5.00,80.00 L5.83,80.00 L6.67,80.00 L7.50,80.00 L8.33,80.00 L9.17,80.00 L10.00,80.00 L10.83,80.00 L11.67,80.00 L12.50,80.00 L13.33,80.00 L14.17,80.00 L15.00,80.00 L15.83,80.00 L16.67,80.00 L17.50,80.00 L18.33,80.00 L19.17,80.00 L20.00,80.00 L20.83,80.00 L21.67,80.00 L22.50,80.00 L23.33,80.00 L24.17,80.00 L25.00,80.00 L25.83,80.00 L26.67,80.00 L27.50,80.00 L28.33,80.00 L29.17,80.00 L30.00,80.00 L30.83,80.00 L31.67,80.00 L32.50,80.00 L33.33,80.00 L34.17,80.00 L35.00,80.00 L35.83,80.00 L36.67,80.00 L37.50,80.00 L38.33,80.00 L39.17,80.00 L40.00,80.00 L40.83,80.00 L41.67,80.00 L42.50,80.00 L43.33,80.00 L44.17,80.00 L45.00,80.00 L45.83,80.00 L46.67,80.00 L47.50,80.00 L48.33,80.00 L49.17,80.00 L50.00,80.00 L50.83,80.00 L51.67,80.00 L52.50,80.00 L53.33,80.00 L54.17,80.00 L55.00,80.00 L55.83,80.00 L56.67,80.00 L57.50,80.00 L58.33,80.00 L59.17,80.00 L60.00,80.00 L60.83,80.00 L61.67,80.00 L62.50,80.00 L63.33,80.00 L64.17,80.00 L65.00,80.00 L65.83,80.00 L66.67,80.00 L67.50,80.00 L68.33,80.00 L69.17,80.00 L70.00,80.00 L70.83,80.00 L71.67,80.00 L72.50,80.00 L73.33,80.00 L74.17,80.00 L75.00,80.00 L75.83,80.00 L76.67,80.00 L77.50,80.00 L78.33,80.00 L79.17,80.00 L80.00,80.00 L80.83,80.00 L81.67,80.00 L82.50,80.00 L83.33,80.00 L84.17,80.00 L85.00,80.00 L85.83,80.00 L86.67,80.00 L87.50,80.00 L88.33,80.00 L89.17,80.00 L90.00,80.00 L90.83,80.00 L91.67,80.00 L92.50,80.00 L93.33,80.00 L94.17,80.00 L95.00,80.00 L95.83,80.00 L96.67,80.00 L97.50,80.00 L98.33,80.00 L99.17,80.00 L100.00,80.00 L100.83,80.00"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M8.5 4.5V15.5M4.5 8.5H15.5M4.5 6.63333C4.5 5.88659 4.5 5.51323 4.64533 5.22801C4.77315 4.97713 4.97713 4.77315 5.22801 4.64533C5.51323 4.5 5.88659 4.5 6.63333 4.5H13.3667C14.1134 4.5 14.4868 4.5 14.772 4.64533C15.0229 4.77315 15.2269 4.97713 15.3547 5.22801C15.5 5.51323 15.5 5.88659 15.5 6.63333V13.3667C15.5 14.1134 15.5 14.4868 15.3547 14.772C15.2269 15.0229 15.0229 15.2269 14.772 15.3547C14.4868 15.5 14.1134 15.5 13.3667 15.5H6.63333C5.88659 15.5 5.51323 15.5 5.22801 15.3547C4.97713 15.2269 4.77315 15.0229 4.64533 14.772C4.5 14.4868 4.5 14.1134 4.5 13.3667V6.63333Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'Database'}
                          </span>
                        </div>
                        <span className="text-sm/5 whitespace-nowrap text-default">
                          {'Stealth MySQL'}
                        </span>
                      </div>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'49%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_v_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_v_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'none',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,60.73 L0.83,60.18 L1.67,61.90 L2.50,61.51 L3.33,63.39 L4.17,64.27 L5.00,64.00 L5.83,61.83 L6.67,63.20 L7.50,64.31 L8.33,66.15 L9.17,67.39 L10.00,64.71 L10.83,63.01 L11.67,63.45 L12.50,62.51 L13.33,63.26 L14.17,61.65 L15.00,59.70 L15.83,60.30 L16.67,57.84 L17.50,60.43 L18.33,61.29 L19.17,59.14 L20.00,58.11 L20.83,58.51 L21.67,57.27 L22.50,56.50 L23.33,57.86 L24.17,59.30 L25.00,61.13 L25.83,58.55 L26.67,58.70 L27.50,58.23 L28.33,57.88 L29.17,55.85 L30.00,55.09 L30.83,56.03 L31.67,58.04 L32.50,57.09 L33.33,57.06 L34.17,58.70 L35.00,56.42 L35.83,55.53 L36.67,56.64 L37.50,57.66 L38.33,57.50 L39.17,56.72 L40.00,58.54 L40.83,57.29 L41.67,59.28 L42.50,57.56 L43.33,58.88 L44.17,56.85 L45.00,54.83 L45.83,53.18 L46.67,55.91 L47.50,54.11 L48.33,56.82 L49.17,56.68 L50.00,58.15 L50.83,57.22 L51.67,56.59 L52.50,56.43 L53.33,54.51 L54.17,52.75 L55.00,53.11 L55.83,51.29 L56.67,54.38 L57.50,53.23 L58.33,53.33 L59.17,55.91 L60.00,56.57 L60.83,56.54 L61.67,54.55 L62.50,53.86 L63.33,54.16 L64.17,52.66 L65.00,51.30 L65.83,52.64 L66.67,54.20 L67.50,54.13 L68.33,52.44 L69.17,52.62 L70.00,53.19 L70.83,51.58 L71.67,51.25 L72.50,50.81 L73.33,53.96 L74.17,56.15 L75.00,58.79 L75.83,58.78 L76.67,57.08 L77.50,57.86 L78.33,57.53 L79.17,57.34 L80.00,55.29 L80.83,57.79 L81.67,57.26 L82.50,55.37 L83.33,54.84 L84.17,54.77 L85.00,56.44 L85.83,57.37 L86.67,57.11 L87.50,57.94 L88.33,59.89 L89.17,58.75 L90.00,58.18 L90.83,60.08 L91.67,60.24 L92.50,60.02 L93.33,61.19 L94.17,61.55 L95.00,60.65 L95.83,62.08 L96.67,59.76 L97.50,62.13 L98.33,61.58 L99.17,60.50 L100.00,62.61 L100.83,64.82"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'66%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_10_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_10_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'none',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,52.19 L0.83,47.60 L1.67,50.74 L2.50,50.58 L3.33,47.54 L4.17,51.30 L5.00,47.42 L5.83,51.82 L6.67,53.17 L7.50,55.53 L8.33,53.12 L9.17,51.30 L10.00,50.52 L10.83,48.46 L11.67,49.22 L12.50,52.88 L13.33,51.11 L14.17,54.21 L15.00,49.75 L15.83,54.20 L16.67,53.37 L17.50,54.32 L18.33,52.59 L19.17,51.08 L20.00,49.89 L20.83,50.40 L21.67,49.95 L22.50,50.92 L23.33,51.16 L24.17,52.01 L25.00,51.21 L25.83,46.98 L26.67,45.29 L27.50,46.61 L28.33,42.70 L29.17,46.24 L30.00,50.37 L30.83,51.85 L31.67,47.44 L32.50,49.64 L33.33,53.37 L34.17,57.16 L35.00,60.40 L35.83,55.58 L36.67,51.77 L37.50,47.52 L38.33,44.41 L39.17,46.04 L40.00,47.80 L40.83,46.00 L41.67,44.56 L42.50,45.27 L43.33,43.58 L44.17,45.43 L45.00,46.75 L45.83,43.84 L46.67,48.14 L47.50,52.59 L48.33,50.79 L49.17,49.75 L50.00,46.92 L50.83,43.90 L51.67,40.04 L52.50,42.02 L53.33,44.99 L54.17,46.95 L55.00,44.07 L55.83,40.39 L56.67,44.89 L57.50,49.01 L58.33,48.93 L59.17,52.70 L60.00,52.99 L60.83,51.14 L61.67,48.58 L62.50,44.58 L63.33,41.00 L64.17,43.47 L65.00,45.17 L65.83,41.83 L66.67,44.08 L67.50,40.68 L68.33,42.90 L69.17,45.10 L70.00,41.75 L70.83,41.85 L71.67,42.93 L72.50,43.57 L73.33,41.42 L74.17,40.28 L75.00,45.10 L75.83,47.87 L76.67,45.80 L77.50,42.28 L78.33,39.54 L79.17,39.37 L80.00,38.66 L80.83,37.11 L81.67,33.82 L82.50,38.16 L83.33,38.16 L84.17,37.23 L85.00,39.17 L85.83,39.41 L86.67,38.50 L87.50,39.91 L88.33,45.30 L89.17,41.54 L90.00,42.43 L90.83,43.35 L91.67,43.80 L92.50,44.05 L93.33,42.68 L94.17,43.24 L95.00,41.81 L95.83,45.67 L96.67,44.95 L97.50,46.02 L98.33,46.61 L99.17,45.75 L100.00,42.94 L100.83,44.01"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Storage'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Total'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '7ch' } as React.CSSProperties
                                }
                              >
                                {'5.29 GB'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_11_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_11_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'10 GB'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0 GB'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'none',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,44.59 L0.83,44.59 L1.67,44.59 L2.50,44.59 L3.33,44.59 L4.17,44.59 L5.00,44.59 L5.83,44.59 L6.67,44.59 L7.50,44.59 L8.33,44.59 L9.17,44.59 L10.00,44.59 L10.83,45.91 L11.67,45.91 L12.50,45.91 L13.33,45.91 L14.17,45.91 L15.00,45.91 L15.83,45.91 L16.67,45.91 L17.50,45.91 L18.33,45.91 L19.17,45.91 L20.00,45.91 L20.83,45.91 L21.67,45.91 L22.50,45.91 L23.33,45.91 L24.17,45.91 L25.00,45.91 L25.83,45.91 L26.67,45.91 L27.50,45.91 L28.33,45.91 L29.17,45.91 L30.00,45.91 L30.83,46.86 L31.67,46.86 L32.50,46.86 L33.33,46.86 L34.17,46.86 L35.00,46.86 L35.83,46.86 L36.67,46.86 L37.50,46.86 L38.33,46.86 L39.17,46.86 L40.00,46.86 L40.83,46.86 L41.67,46.86 L42.50,46.86 L43.33,46.86 L44.17,46.86 L45.00,46.86 L45.83,46.86 L46.67,46.86 L47.50,46.86 L48.33,46.86 L49.17,46.86 L50.00,46.86 L50.83,47.20 L51.67,47.20 L52.50,47.20 L53.33,47.20 L54.17,47.20 L55.00,47.20 L55.83,47.20 L56.67,47.20 L57.50,47.20 L58.33,47.20 L59.17,47.20 L60.00,47.20 L60.83,47.20 L61.67,47.20 L62.50,47.20 L63.33,47.20 L64.17,47.20 L65.00,47.20 L65.83,47.20 L66.67,47.20 L67.50,47.20 L68.33,47.20 L69.17,47.20 L70.00,47.20 L70.83,49.46 L71.67,49.46 L72.50,49.46 L73.33,49.46 L74.17,49.46 L75.00,49.46 L75.83,49.46 L76.67,49.46 L77.50,49.46 L78.33,49.46 L79.17,49.46 L80.00,49.46 L80.83,49.46 L81.67,49.46 L82.50,49.46 L83.33,49.46 L84.17,49.46 L85.00,49.46 L85.83,49.46 L86.67,49.46 L87.50,49.46 L88.33,49.46 L89.17,49.46 L90.00,49.46 L90.83,47.15 L91.67,47.15 L92.50,47.15 L93.33,47.15 L94.17,47.15 L95.00,47.15 L95.83,47.15 L96.67,47.15 L97.50,47.15 L98.33,47.15 L99.17,47.15 L100.00,47.15 L100.83,47.15"
                                fill="none"
                                stroke="#9ca3af"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-0 z-40 bg-white/50 mask-b-from-80%"
          style={{ opacity: '1' } as React.CSSProperties}
        ></div>
        <div
          className="absolute z-40"
          style={
            {
              top: '16px',
              right: '16px',
              bottom: '0px',
              width: '598px',
              transform: 'none',
            } as React.CSSProperties
          }
        >
          <div className="relative size-full">
            <div className="relative flex size-full flex-col overflow-hidden rounded-t-xl bg-white pb-20">
              <div className="pointer-events-none absolute inset-0 rounded-xl border border-slate-light-alpha-6 mask-b-from-80%"></div>
              <div className="flex flex-col gap-1.5 px-8 pt-8 pb-5">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-base/6 font-medium text-strong">
                    {'App cluster settings'}
                  </span>
                </div>
                <p className="text-sm/5 text-default">
                  {
                    'Your app cluster is responsible for serving incoming web traffic.'
                  }
                </p>
              </div>
              <div className="min-h-0 flex-1 overflow-hidden mask-b-from-90% px-8">
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out">
                  <div className="-mx-2 overflow-hidden px-2 transition-opacity duration-200 ease-out opacity-0">
                    <div className="flex flex-col gap-6 pb-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-strong">
                            {'Compute'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'The amount of compute power to assign to each replica of your application.'
                            }
                          </p>
                        </div>
                        <div className="flex h-[38px] items-center gap-2 rounded-md bg-white px-3 shadow-xs-with-border">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 text-strong">
                            {'Flex 256 MB RAM'}
                          </span>
                          <span className="text-sm/5 text-weak">
                            {'· 1 vCPU'}
                          </span>
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="ml-auto size-5 shrink-0 text-default"
                          >
                            <path
                              d="M5.33333 6.66667L8 9.33333L10.6667 6.66667"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-8">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-strong">
                            {'Scale to zero'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'Scale this resource to zero when no activity is detected after the configured number of minutes.'
                            }
                          </p>
                        </div>
                        <div className="mt-0.5">
                          <div className="group relative h-5 w-[32px] shrink-0">
                            <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                            <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-8">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm/5 font-medium text-strong">
                      {'Autoscaling'}
                    </span>
                    <p className="text-[13px]/5 text-weak">
                      {
                        'Autoscale on HTTP demand. Configure CPU and RAM thresholds.'
                      }
                    </p>
                  </div>
                  <div className="mt-0.5">
                    <div
                      className="group relative h-5 w-[32px] shrink-0"
                      data-demo-id="autoscaling-toggle"
                    >
                      <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-cloud"></div>
                      <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out translate-x-[13px]"></div>
                    </div>
                  </div>
                </div>
                <div className="grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[1fr]">
                  <div className="-mx-2 overflow-hidden px-2 transition-opacity duration-200 ease-out">
                    <div className="pt-4">
                      <div className="flex flex-col gap-5 rounded-lg border border-weaker bg-slate-light-1 p-6">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-default">
                            {'Replicas range'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'Set the minimum and maximum amount of replicas for your application.'
                            }
                          </p>
                        </div>
                        <div className="flex flex-col gap-4">
                          <div className="relative h-1.5 rounded-full border border-slate-light-7 bg-slate-light-5">
                            <div
                              className="absolute inset-y-0 left-0 rounded-full bg-cloud"
                              style={{ width: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replica-tick-1"
                              className="absolute top-1/2 size-0"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replica-tick-2"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '11.1111%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-3"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '22.2222%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-4"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '33.3333%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-5"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '44.4444%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-6"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '55.5556%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-7"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '66.6667%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-8"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '77.7778%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-9"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '88.8889%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-10"
                              className="absolute top-1/2 size-0"
                              style={{ left: '100%' } as React.CSSProperties}
                            ></div>
                            <div
                              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-xs-with-border"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replicas-thumb"
                              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-xs-with-border"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                          </div>
                          <div className="flex items-center justify-between text-[13px]/5">
                            <span className="tabular-nums transition-colors duration-150 ease-out text-strong">
                              {'1'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'2'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'3'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'4'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'5'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'6'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'7'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'8'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'9'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'10'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm/5 font-medium text-default">
                              {'CPU threshold'}
                            </span>
                            <p className="text-[13px]/5 text-weak">
                              {'Must be between 50% and 95%'}
                            </p>
                          </div>
                          <div className="relative flex h-8 w-[152px] shrink-0 items-center rounded-md bg-white px-3 shadow-xs-with-border">
                            <span className="text-sm/5 text-strong tabular-nums">
                              {'60'}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-sm/5 text-default">
                              {'%'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm/5 font-medium text-default">
                              {'RAM threshold'}
                            </span>
                            <p className="text-[13px]/5 text-weak">
                              {'Must be between 50% and 95%'}
                            </p>
                          </div>
                          <div className="relative flex h-8 w-[152px] shrink-0 items-center rounded-md bg-white px-3 shadow-xs-with-border">
                            <span className="text-sm/5 text-strong tabular-nums">
                              {'60'}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-sm/5 text-default">
                              {'%'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <div className="flex items-center justify-between gap-8">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm/5 font-medium text-strong">
                        {'Scheduler'}
                      </span>
                      <p className="text-[13px]/5 text-weak">
                        {
                          'Enable the Stealth scheduler to execute tasks when scheduled.'
                        }
                      </p>
                    </div>
                    <div className="mt-0.5">
                      <div className="group relative h-5 w-[32px] shrink-0">
                        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                        <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm/5 font-medium text-strong">
                        {'Background processes'}
                      </span>
                      <p className="text-[13px]/5 text-weak">
                        {
                          'Create background processes that run continuously on your application, handling queued jobs or providing services without direct user interaction.'
                        }
                      </p>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-lg border border-weaker bg-slate-light-1 px-6 py-10">
                      <span className="text-sm/5 font-medium text-strong">
                        {'No background processes'}
                      </span>
                      <span className="text-sm/5 text-default">
                        {"You don't have any background processes yet"}
                      </span>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-slate-light-alpha-6 bg-white text-strong shadow-xs mt-5">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-slate-light-2"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M10 4.5V15.5M4.5 10H15.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                        <span className="relative">
                          {'New background process'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-20 items-center justify-end gap-2.5 px-8">
              <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 border border-slate-light-alpha-6 bg-white text-strong shadow-xs">
                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-slate-light-2"></div>
                <span className="relative">{'Cancel'}</span>
              </div>
              <div
                className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 bg-[#151718] text-white"
                data-demo-id="update-cluster-button"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                <span className="relative">{'Update cluster'}</span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute top-0 left-0 z-50 origin-top-left"
          style={{ opacity: '0' } as React.CSSProperties}
          data-frame-cursor=""
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-sm"
          >
            <path
              d="M5.5 3.21V20.79c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.14h6.87a.5.5 0 0 0 .35-.86L6.35 2.85a.5.5 0 0 0-.85.36Z"
              fill="#0F172A"
              stroke="white"
              strokeWidth="1.5"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
}
function ScaleFrame4() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="4"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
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
                    <div className="flex items-center transition-[opacity,translate]">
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
                  <div className="flex h-8 min-w-44 items-center justify-between rounded-md border border-slate-light-alpha-7 bg-white/50 py-1 pr-3 pl-1.5 text-sm text-slate-light-8 shadow-xs transition-[opacity,translate] duration-150 ease-out">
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
                      className="absolute inset-0 object-cover object-center"
                      src="/images/cloud/home/cloud-user-avatar.webp"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2 grid transition-[grid-template-rows] duration-0 ease-out motion-safe:duration-200 grid-rows-[1fr]">
              <div className="overflow-hidden">
                <div className="mx-auto w-fit w-full max-w-[1920px] min-w-auto min-w-full px-9">
                  <PanelNav active="nav-monitoring" indicator="transform" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="flex gap-8 p-6">
                <div className="flex w-[185px] shrink-0 flex-col">
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Overview'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Requests'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 bg-[#f3f4f6] font-medium text-strong">
                    {'Metrics'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Queues'}
                  </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-4">
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'App'}
                          </span>
                        </div>
                      </div>
                      <div
                        className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0"
                        data-demo-id="app-settings-button"
                      >
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'93%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_s_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_s_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.422222px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,49.73 L0.83,53.14 L1.67,53.85 L2.50,57.83 L3.33,56.24 L4.17,58.91 L5.00,58.07 L5.83,60.37 L6.67,62.20 L7.50,58.05 L8.33,54.83 L9.17,57.77 L10.00,60.65 L10.83,62.93 L11.67,56.81 L12.50,60.13 L13.33,58.34 L14.17,54.78 L15.00,59.16 L15.83,55.60 L16.67,59.56 L17.50,57.99 L18.33,61.84 L19.17,59.51 L20.00,56.92 L20.83,51.35 L21.67,48.27 L22.50,47.29 L23.33,48.00 L24.17,49.97 L25.00,54.53 L25.83,51.30 L26.67,53.68 L27.50,53.73 L28.33,49.50 L29.17,51.99 L30.00,55.91 L30.83,59.26 L31.67,62.91 L32.50,66.35 L33.33,64.12 L34.17,64.81 L35.00,61.39 L35.83,59.98 L36.67,54.46 L37.50,54.61 L38.33,55.57 L39.17,51.39 L40.00,53.63 L40.83,48.92 L41.67,45.65 L42.50,47.54 L43.33,49.13 L44.17,46.91 L45.00,50.06 L45.83,50.78 L46.67,54.42 L47.50,52.83 L48.33,52.32 L49.17,52.07 L50.00,51.89 L50.83,49.80 L51.67,50.65 L52.50,54.68 L53.33,55.54 L54.17,58.17 L55.00,61.27 L55.83,65.17 L56.67,65.60 L57.50,65.05 L58.33,64.95 L59.17,61.65 L60.00,57.50 L60.83,59.68 L61.67,56.48 L62.50,51.51 L63.33,54.77 L64.17,57.93 L65.00,58.35 L65.83,55.01 L66.67,53.95 L67.50,51.96 L68.33,53.35 L69.17,50.54 L70.00,49.89 L70.83,41.92 L71.67,39.59 L72.50,35.97 L73.33,34.08 L74.17,28.98 L75.00,24.64 L75.83,21.64 L76.67,18.81 L77.50,22.21 L78.33,16.92 L79.17,13.34 L80.00,15.71 L80.83,15.65 L81.67,17.90 L82.50,18.39 L83.33,21.66 L84.17,16.07 L85.00,17.97 L85.83,22.48 L86.67,18.30 L87.50,18.94 L88.33,18.44 L89.17,13.14 L90.00,17.63 L90.83,17.78 L91.67,12.38 L92.50,15.86 L93.33,11.60 L94.17,13.44 L95.00,14.07 L95.83,9.92 L96.67,7.56 L97.50,8.86 L98.33,6.87 L99.17,7.33 L100.00,12.36 L100.83,12.25"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'96%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_t_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_t_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.408333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,40.20 L0.83,40.15 L1.67,36.47 L2.50,42.34 L3.33,38.71 L4.17,36.22 L5.00,36.42 L5.83,33.18 L6.67,34.57 L7.50,37.97 L8.33,35.58 L9.17,34.13 L10.00,34.96 L10.83,38.02 L11.67,40.03 L12.50,37.53 L13.33,37.88 L14.17,37.38 L15.00,37.61 L15.83,41.71 L16.67,45.73 L17.50,49.31 L18.33,47.27 L19.17,45.90 L20.00,44.14 L20.83,41.67 L21.67,46.91 L22.50,49.87 L23.33,48.00 L24.17,46.27 L25.00,47.44 L25.83,44.69 L26.67,40.87 L27.50,36.89 L28.33,37.41 L29.17,36.52 L30.00,38.15 L30.83,39.41 L31.67,39.10 L32.50,40.42 L33.33,40.55 L34.17,43.67 L35.00,44.59 L35.83,40.53 L36.67,40.99 L37.50,45.33 L38.33,47.68 L39.17,52.74 L40.00,54.32 L40.83,54.32 L41.67,50.18 L42.50,52.06 L43.33,50.55 L44.17,50.77 L45.00,45.76 L45.83,42.63 L46.67,40.16 L47.50,43.75 L48.33,45.33 L49.17,44.12 L50.00,46.53 L50.83,47.02 L51.67,47.42 L52.50,48.16 L53.33,46.90 L54.17,51.94 L55.00,56.37 L55.83,59.14 L56.67,59.37 L57.50,58.25 L58.33,54.39 L59.17,51.82 L60.00,56.63 L60.83,59.90 L61.67,54.96 L62.50,50.28 L63.33,45.39 L64.17,41.47 L65.00,45.34 L65.83,42.80 L66.67,39.39 L67.50,37.51 L68.33,37.19 L69.17,38.89 L70.00,34.54 L70.83,27.79 L71.67,30.74 L72.50,30.57 L73.33,30.68 L74.17,24.63 L75.00,24.02 L75.83,25.51 L76.67,29.36 L77.50,29.98 L78.33,28.55 L79.17,29.66 L80.00,30.72 L80.83,24.38 L81.67,27.69 L82.50,21.66 L83.33,21.07 L84.17,16.24 L85.00,20.03 L85.83,22.69 L86.67,26.67 L87.50,23.04 L88.33,22.65 L89.17,20.63 L90.00,21.39 L90.83,19.19 L91.67,17.10 L92.50,13.21 L93.33,12.44 L94.17,10.38 L95.00,7.82 L95.83,4.00 L96.67,4.67 L97.50,7.33 L98.33,5.09 L99.17,8.03 L100.00,9.36 L100.83,13.50"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Replicas'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '1ch' } as React.CSSProperties
                                }
                              >
                                {'1'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_u_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_u_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'5'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.408333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,80.00 L0.83,80.00 L1.67,80.00 L2.50,80.00 L3.33,80.00 L4.17,80.00 L5.00,80.00 L5.83,80.00 L6.67,80.00 L7.50,80.00 L8.33,80.00 L9.17,80.00 L10.00,80.00 L10.83,80.00 L11.67,80.00 L12.50,80.00 L13.33,80.00 L14.17,80.00 L15.00,80.00 L15.83,80.00 L16.67,80.00 L17.50,80.00 L18.33,80.00 L19.17,80.00 L20.00,80.00 L20.83,80.00 L21.67,80.00 L22.50,80.00 L23.33,80.00 L24.17,80.00 L25.00,80.00 L25.83,80.00 L26.67,80.00 L27.50,80.00 L28.33,80.00 L29.17,80.00 L30.00,80.00 L30.83,80.00 L31.67,80.00 L32.50,80.00 L33.33,80.00 L34.17,80.00 L35.00,80.00 L35.83,80.00 L36.67,80.00 L37.50,80.00 L38.33,80.00 L39.17,80.00 L40.00,80.00 L40.83,80.00 L41.67,80.00 L42.50,80.00 L43.33,80.00 L44.17,80.00 L45.00,80.00 L45.83,80.00 L46.67,80.00 L47.50,80.00 L48.33,80.00 L49.17,80.00 L50.00,80.00 L50.83,80.00 L51.67,80.00 L52.50,80.00 L53.33,80.00 L54.17,80.00 L55.00,80.00 L55.83,80.00 L56.67,80.00 L57.50,80.00 L58.33,80.00 L59.17,80.00 L60.00,80.00 L60.83,80.00 L61.67,80.00 L62.50,80.00 L63.33,80.00 L64.17,80.00 L65.00,80.00 L65.83,80.00 L66.67,80.00 L67.50,80.00 L68.33,80.00 L69.17,80.00 L70.00,80.00 L70.83,80.00 L71.67,80.00 L72.50,80.00 L73.33,80.00 L74.17,80.00 L75.00,80.00 L75.83,80.00 L76.67,80.00 L77.50,80.00 L78.33,80.00 L79.17,80.00 L80.00,80.00 L80.83,80.00 L81.67,80.00 L82.50,80.00 L83.33,80.00 L84.17,80.00 L85.00,80.00 L85.83,80.00 L86.67,80.00 L87.50,80.00 L88.33,80.00 L89.17,80.00 L90.00,80.00 L90.83,80.00 L91.67,80.00 L92.50,80.00 L93.33,80.00 L94.17,80.00 L95.00,80.00 L95.83,80.00 L96.67,80.00 L97.50,80.00 L98.33,80.00 L99.17,80.00 L100.00,80.00 L100.83,80.00"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M8.5 4.5V15.5M4.5 8.5H15.5M4.5 6.63333C4.5 5.88659 4.5 5.51323 4.64533 5.22801C4.77315 4.97713 4.97713 4.77315 5.22801 4.64533C5.51323 4.5 5.88659 4.5 6.63333 4.5H13.3667C14.1134 4.5 14.4868 4.5 14.772 4.64533C15.0229 4.77315 15.2269 4.97713 15.3547 5.22801C15.5 5.51323 15.5 5.88659 15.5 6.63333V13.3667C15.5 14.1134 15.5 14.4868 15.3547 14.772C15.2269 15.0229 15.0229 15.2269 14.772 15.3547C14.4868 15.5 14.1134 15.5 13.3667 15.5H6.63333C5.88659 15.5 5.51323 15.5 5.22801 15.3547C4.97713 15.2269 4.77315 15.0229 4.64533 14.772C4.5 14.4868 4.5 14.1134 4.5 13.3667V6.63333Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'Database'}
                          </span>
                        </div>
                        <span className="text-sm/5 whitespace-nowrap text-default">
                          {'Stealth MySQL'}
                        </span>
                      </div>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'49%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_v_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_v_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.408333px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,63.39 L0.83,64.27 L1.67,64.00 L2.50,61.83 L3.33,63.20 L4.17,64.31 L5.00,66.15 L5.83,67.39 L6.67,64.71 L7.50,63.01 L8.33,63.45 L9.17,62.51 L10.00,63.26 L10.83,61.65 L11.67,59.70 L12.50,60.30 L13.33,57.84 L14.17,60.43 L15.00,61.29 L15.83,59.14 L16.67,58.11 L17.50,58.51 L18.33,57.27 L19.17,56.50 L20.00,57.86 L20.83,59.30 L21.67,61.13 L22.50,58.55 L23.33,58.70 L24.17,58.23 L25.00,57.88 L25.83,55.85 L26.67,55.09 L27.50,56.03 L28.33,58.04 L29.17,57.09 L30.00,57.06 L30.83,58.70 L31.67,56.42 L32.50,55.53 L33.33,56.64 L34.17,57.66 L35.00,57.50 L35.83,56.72 L36.67,58.54 L37.50,57.29 L38.33,59.28 L39.17,57.56 L40.00,58.88 L40.83,56.85 L41.67,54.83 L42.50,53.18 L43.33,55.91 L44.17,54.11 L45.00,56.82 L45.83,56.68 L46.67,58.15 L47.50,57.22 L48.33,56.59 L49.17,56.43 L50.00,54.51 L50.83,52.75 L51.67,53.11 L52.50,51.29 L53.33,54.38 L54.17,53.23 L55.00,53.33 L55.83,55.91 L56.67,56.57 L57.50,56.54 L58.33,54.55 L59.17,53.86 L60.00,54.16 L60.83,52.66 L61.67,51.30 L62.50,52.64 L63.33,54.20 L64.17,54.13 L65.00,52.44 L65.83,52.62 L66.67,53.19 L67.50,51.58 L68.33,51.25 L69.17,50.81 L70.00,53.96 L70.83,56.15 L71.67,58.79 L72.50,58.78 L73.33,57.08 L74.17,57.86 L75.00,57.53 L75.83,57.34 L76.67,55.29 L77.50,57.79 L78.33,57.26 L79.17,55.37 L80.00,54.84 L80.83,54.77 L81.67,56.44 L82.50,57.37 L83.33,57.11 L84.17,57.94 L85.00,59.89 L85.83,58.75 L86.67,58.18 L87.50,60.08 L88.33,60.24 L89.17,60.02 L90.00,61.19 L90.83,61.55 L91.67,60.65 L92.50,62.08 L93.33,59.76 L94.17,62.13 L95.00,61.58 L95.83,60.50 L96.67,62.61 L97.50,64.82 L98.33,65.20 L99.17,62.73 L100.00,62.71 L100.83,62.98"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'66%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_10_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_10_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.361111px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,47.54 L0.83,51.30 L1.67,47.42 L2.50,51.82 L3.33,53.17 L4.17,55.53 L5.00,53.12 L5.83,51.30 L6.67,50.52 L7.50,48.46 L8.33,49.22 L9.17,52.88 L10.00,51.11 L10.83,54.21 L11.67,49.75 L12.50,54.20 L13.33,53.37 L14.17,54.32 L15.00,52.59 L15.83,51.08 L16.67,49.89 L17.50,50.40 L18.33,49.95 L19.17,50.92 L20.00,51.16 L20.83,52.01 L21.67,51.21 L22.50,46.98 L23.33,45.29 L24.17,46.61 L25.00,42.70 L25.83,46.24 L26.67,50.37 L27.50,51.85 L28.33,47.44 L29.17,49.64 L30.00,53.37 L30.83,57.16 L31.67,60.40 L32.50,55.58 L33.33,51.77 L34.17,47.52 L35.00,44.41 L35.83,46.04 L36.67,47.80 L37.50,46.00 L38.33,44.56 L39.17,45.27 L40.00,43.58 L40.83,45.43 L41.67,46.75 L42.50,43.84 L43.33,48.14 L44.17,52.59 L45.00,50.79 L45.83,49.75 L46.67,46.92 L47.50,43.90 L48.33,40.04 L49.17,42.02 L50.00,44.99 L50.83,46.95 L51.67,44.07 L52.50,40.39 L53.33,44.89 L54.17,49.01 L55.00,48.93 L55.83,52.70 L56.67,52.99 L57.50,51.14 L58.33,48.58 L59.17,44.58 L60.00,41.00 L60.83,43.47 L61.67,45.17 L62.50,41.83 L63.33,44.08 L64.17,40.68 L65.00,42.90 L65.83,45.10 L66.67,41.75 L67.50,41.85 L68.33,42.93 L69.17,43.57 L70.00,41.42 L70.83,40.28 L71.67,45.10 L72.50,47.87 L73.33,45.80 L74.17,42.28 L75.00,39.54 L75.83,39.37 L76.67,38.66 L77.50,37.11 L78.33,33.82 L79.17,38.16 L80.00,38.16 L80.83,37.23 L81.67,39.17 L82.50,39.41 L83.33,38.50 L84.17,39.91 L85.00,45.30 L85.83,41.54 L86.67,42.43 L87.50,43.35 L88.33,43.80 L89.17,44.05 L90.00,42.68 L90.83,43.24 L91.67,41.81 L92.50,45.67 L93.33,44.95 L94.17,46.02 L95.00,46.61 L95.83,45.75 L96.67,42.94 L97.50,44.01 L98.33,45.04 L99.17,46.18 L100.00,47.45 L100.83,46.23"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Storage'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Total'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '7ch' } as React.CSSProperties
                                }
                              >
                                {'5.29 GB'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_11_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_11_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'10 GB'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0 GB'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.361111px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,44.59 L0.83,44.59 L1.67,44.59 L2.50,44.59 L3.33,44.59 L4.17,44.59 L5.00,44.59 L5.83,44.59 L6.67,44.59 L7.50,45.91 L8.33,45.91 L9.17,45.91 L10.00,45.91 L10.83,45.91 L11.67,45.91 L12.50,45.91 L13.33,45.91 L14.17,45.91 L15.00,45.91 L15.83,45.91 L16.67,45.91 L17.50,45.91 L18.33,45.91 L19.17,45.91 L20.00,45.91 L20.83,45.91 L21.67,45.91 L22.50,45.91 L23.33,45.91 L24.17,45.91 L25.00,45.91 L25.83,45.91 L26.67,45.91 L27.50,46.86 L28.33,46.86 L29.17,46.86 L30.00,46.86 L30.83,46.86 L31.67,46.86 L32.50,46.86 L33.33,46.86 L34.17,46.86 L35.00,46.86 L35.83,46.86 L36.67,46.86 L37.50,46.86 L38.33,46.86 L39.17,46.86 L40.00,46.86 L40.83,46.86 L41.67,46.86 L42.50,46.86 L43.33,46.86 L44.17,46.86 L45.00,46.86 L45.83,46.86 L46.67,46.86 L47.50,47.20 L48.33,47.20 L49.17,47.20 L50.00,47.20 L50.83,47.20 L51.67,47.20 L52.50,47.20 L53.33,47.20 L54.17,47.20 L55.00,47.20 L55.83,47.20 L56.67,47.20 L57.50,47.20 L58.33,47.20 L59.17,47.20 L60.00,47.20 L60.83,47.20 L61.67,47.20 L62.50,47.20 L63.33,47.20 L64.17,47.20 L65.00,47.20 L65.83,47.20 L66.67,47.20 L67.50,49.46 L68.33,49.46 L69.17,49.46 L70.00,49.46 L70.83,49.46 L71.67,49.46 L72.50,49.46 L73.33,49.46 L74.17,49.46 L75.00,49.46 L75.83,49.46 L76.67,49.46 L77.50,49.46 L78.33,49.46 L79.17,49.46 L80.00,49.46 L80.83,49.46 L81.67,49.46 L82.50,49.46 L83.33,49.46 L84.17,49.46 L85.00,49.46 L85.83,49.46 L86.67,49.46 L87.50,47.15 L88.33,47.15 L89.17,47.15 L90.00,47.15 L90.83,47.15 L91.67,47.15 L92.50,47.15 L93.33,47.15 L94.17,47.15 L95.00,47.15 L95.83,47.15 L96.67,47.15 L97.50,47.15 L98.33,47.15 L99.17,47.15 L100.00,47.15 L100.83,47.15"
                                fill="none"
                                stroke="#9ca3af"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute inset-0 z-40 bg-white/50 mask-b-from-80%"
          style={{ opacity: '1' } as React.CSSProperties}
        ></div>
        <div
          className="absolute z-40"
          style={
            {
              top: '16px',
              right: '16px',
              bottom: '0px',
              width: '598px',
              transform: 'none',
            } as React.CSSProperties
          }
        >
          <div className="relative size-full">
            <div className="relative flex size-full flex-col overflow-hidden rounded-t-xl bg-white pb-20">
              <div className="pointer-events-none absolute inset-0 rounded-xl border border-slate-light-alpha-6 mask-b-from-80%"></div>
              <div className="flex flex-col gap-1.5 px-8 pt-8 pb-5">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-base/6 font-medium text-strong">
                    {'App cluster settings'}
                  </span>
                </div>
                <p className="text-sm/5 text-default">
                  {
                    'Your app cluster is responsible for serving incoming web traffic.'
                  }
                </p>
              </div>
              <div className="min-h-0 flex-1 overflow-hidden mask-b-from-90% px-8">
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out">
                  <div className="-mx-2 overflow-hidden px-2 transition-opacity duration-200 ease-out opacity-0">
                    <div className="flex flex-col gap-6 pb-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-strong">
                            {'Compute'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'The amount of compute power to assign to each replica of your application.'
                            }
                          </p>
                        </div>
                        <div className="flex h-[38px] items-center gap-2 rounded-md bg-white px-3 shadow-xs-with-border">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 text-strong">
                            {'Flex 256 MB RAM'}
                          </span>
                          <span className="text-sm/5 text-weak">
                            {'· 1 vCPU'}
                          </span>
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="ml-auto size-5 shrink-0 text-default"
                          >
                            <path
                              d="M5.33333 6.66667L8 9.33333L10.6667 6.66667"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-8">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-strong">
                            {'Scale to zero'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'Scale this resource to zero when no activity is detected after the configured number of minutes.'
                            }
                          </p>
                        </div>
                        <div className="mt-0.5">
                          <div className="group relative h-5 w-[32px] shrink-0">
                            <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                            <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-8">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm/5 font-medium text-strong">
                      {'Autoscaling'}
                    </span>
                    <p className="text-[13px]/5 text-weak">
                      {
                        'Autoscale on HTTP demand. Configure CPU and RAM thresholds.'
                      }
                    </p>
                  </div>
                  <div className="mt-0.5">
                    <div
                      className="group relative h-5 w-[32px] shrink-0"
                      data-demo-id="autoscaling-toggle"
                    >
                      <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-cloud"></div>
                      <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out translate-x-[13px]"></div>
                    </div>
                  </div>
                </div>
                <div className="grid transition-[grid-template-rows] duration-300 ease-out grid-rows-[1fr]">
                  <div className="-mx-2 overflow-hidden px-2 transition-opacity duration-200 ease-out">
                    <div className="pt-4">
                      <div className="flex flex-col gap-5 rounded-lg border border-weaker bg-slate-light-1 p-6">
                        <div className="flex flex-col gap-1">
                          <span className="text-sm/5 font-medium text-default">
                            {'Replicas range'}
                          </span>
                          <p className="text-[13px]/5 text-weak">
                            {
                              'Set the minimum and maximum amount of replicas for your application.'
                            }
                          </p>
                        </div>
                        <div className="flex flex-col gap-4">
                          <div className="relative h-1.5 rounded-full border border-slate-light-7 bg-slate-light-5">
                            <div
                              className="absolute inset-y-0 left-0 rounded-full bg-cloud"
                              style={
                                { width: '33.3333%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-1"
                              className="absolute top-1/2 size-0"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replica-tick-2"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '11.1111%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-3"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '22.2222%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-4"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '33.3333%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-5"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '44.4444%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-6"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '55.5556%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-7"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '66.6667%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-8"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '77.7778%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-9"
                              className="absolute top-1/2 size-0"
                              style={
                                { left: '88.8889%' } as React.CSSProperties
                              }
                            ></div>
                            <div
                              data-demo-id="replica-tick-10"
                              className="absolute top-1/2 size-0"
                              style={{ left: '100%' } as React.CSSProperties}
                            ></div>
                            <div
                              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-xs-with-border"
                              style={{ left: '0%' } as React.CSSProperties}
                            ></div>
                            <div
                              data-demo-id="replicas-thumb"
                              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-xs-with-border"
                              style={
                                { left: '33.3333%' } as React.CSSProperties
                              }
                            ></div>
                          </div>
                          <div className="flex items-center justify-between text-[13px]/5">
                            <span className="tabular-nums transition-colors duration-150 ease-out text-strong">
                              {'1'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'2'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'3'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-strong">
                              {'4'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'5'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'6'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'7'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'8'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'9'}
                            </span>
                            <span className="tabular-nums transition-colors duration-150 ease-out text-weak">
                              {'10'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm/5 font-medium text-default">
                              {'CPU threshold'}
                            </span>
                            <p className="text-[13px]/5 text-weak">
                              {'Must be between 50% and 95%'}
                            </p>
                          </div>
                          <div className="relative flex h-8 w-[152px] shrink-0 items-center rounded-md bg-white px-3 shadow-xs-with-border">
                            <span className="text-sm/5 text-strong tabular-nums">
                              {'60'}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-sm/5 text-default">
                              {'%'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-col gap-1">
                            <span className="text-sm/5 font-medium text-default">
                              {'RAM threshold'}
                            </span>
                            <p className="text-[13px]/5 text-weak">
                              {'Must be between 50% and 95%'}
                            </p>
                          </div>
                          <div className="relative flex h-8 w-[152px] shrink-0 items-center rounded-md bg-white px-3 shadow-xs-with-border">
                            <span className="text-sm/5 text-strong tabular-nums">
                              {'60'}
                            </span>
                            <span className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-sm/5 text-default">
                              {'%'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <div className="flex items-center justify-between gap-8">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm/5 font-medium text-strong">
                        {'Scheduler'}
                      </span>
                      <p className="text-[13px]/5 text-weak">
                        {
                          'Enable the Stealth scheduler to execute tasks when scheduled.'
                        }
                      </p>
                    </div>
                    <div className="mt-0.5">
                      <div className="group relative h-5 w-[32px] shrink-0">
                        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full border border-black/10 transition-colors duration-150 ease-out bg-slate-light-1"></div>
                        <div className="relative size-5 rounded-full border border-black/10 bg-white shadow-xs transition-transform duration-200 ease-out"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm/5 font-medium text-strong">
                        {'Background processes'}
                      </span>
                      <p className="text-[13px]/5 text-weak">
                        {
                          'Create background processes that run continuously on your application, handling queued jobs or providing services without direct user interaction.'
                        }
                      </p>
                    </div>
                    <div className="flex flex-col items-center gap-1 rounded-lg border border-weaker bg-slate-light-1 px-6 py-10">
                      <span className="text-sm/5 font-medium text-strong">
                        {'No background processes'}
                      </span>
                      <span className="text-sm/5 text-default">
                        {"You don't have any background processes yet"}
                      </span>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-slate-light-alpha-6 bg-white text-strong shadow-xs mt-5">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-slate-light-2"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M10 4.5V15.5M4.5 10H15.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                        <span className="relative">
                          {'New background process'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-20 items-center justify-end gap-2.5 px-8">
              <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 border border-slate-light-alpha-6 bg-white text-strong shadow-xs">
                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-slate-light-2"></div>
                <span className="relative">{'Cancel'}</span>
              </div>
              <div
                className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 bg-[#151718] text-white"
                data-demo-id="update-cluster-button"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                <span className="relative">{'Update cluster'}</span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute top-0 left-0 z-50 origin-top-left"
          style={{ opacity: '0' } as React.CSSProperties}
          data-frame-cursor=""
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-sm"
          >
            <path
              d="M5.5 3.21V20.79c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.14h6.87a.5.5 0 0 0 .35-.86L6.35 2.85a.5.5 0 0 0-.85.36Z"
              fill="#0F172A"
              stroke="white"
              strokeWidth="1.5"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
}
function ScaleFrame5() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="5"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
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
                    <div className="flex items-center transition-[opacity,translate]">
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
                  <div className="flex h-8 min-w-44 items-center justify-between rounded-md border border-slate-light-alpha-7 bg-white/50 py-1 pr-3 pl-1.5 text-sm text-slate-light-8 shadow-xs transition-[opacity,translate] duration-150 ease-out">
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
                      className="absolute inset-0 object-cover object-center"
                      src="/images/cloud/home/cloud-user-avatar.webp"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2 grid transition-[grid-template-rows] duration-0 ease-out motion-safe:duration-200 grid-rows-[1fr]">
              <div className="overflow-hidden">
                <div className="mx-auto w-fit w-full max-w-[1920px] min-w-auto min-w-full px-9">
                  <PanelNav active="nav-monitoring" indicator="transform" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="flex gap-8 p-6">
                <div className="flex w-[185px] shrink-0 flex-col">
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Overview'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Requests'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 bg-[#f3f4f6] font-medium text-strong">
                    {'Metrics'}
                  </div>
                  <div className="flex h-9 items-center rounded-md pr-2 pl-3 text-sm/5 text-default">
                    {'Queues'}
                  </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-4">
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'App'}
                          </span>
                        </div>
                      </div>
                      <div
                        className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0"
                        data-demo-id="app-settings-button"
                      >
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'93%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_s_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_s_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.155556px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,60.37 L0.83,62.20 L1.67,58.05 L2.50,54.83 L3.33,57.77 L4.17,60.65 L5.00,62.93 L5.83,56.81 L6.67,60.13 L7.50,58.34 L8.33,54.78 L9.17,59.16 L10.00,55.60 L10.83,59.56 L11.67,57.99 L12.50,61.84 L13.33,59.51 L14.17,56.92 L15.00,51.35 L15.83,48.27 L16.67,47.29 L17.50,48.00 L18.33,49.97 L19.17,54.53 L20.00,51.30 L20.83,53.68 L21.67,53.73 L22.50,49.50 L23.33,51.99 L24.17,55.91 L25.00,59.26 L25.83,62.91 L26.67,66.35 L27.50,64.12 L28.33,64.81 L29.17,61.39 L30.00,59.98 L30.83,54.46 L31.67,54.61 L32.50,55.57 L33.33,51.39 L34.17,53.63 L35.00,48.92 L35.83,45.65 L36.67,47.54 L37.50,49.13 L38.33,46.91 L39.17,50.06 L40.00,50.78 L40.83,54.42 L41.67,52.83 L42.50,52.32 L43.33,52.07 L44.17,51.89 L45.00,49.80 L45.83,50.65 L46.67,54.68 L47.50,55.54 L48.33,58.17 L49.17,61.27 L50.00,65.17 L50.83,65.60 L51.67,65.05 L52.50,64.95 L53.33,61.65 L54.17,57.50 L55.00,59.68 L55.83,56.48 L56.67,51.51 L57.50,54.77 L58.33,57.93 L59.17,58.35 L60.00,55.01 L60.83,53.95 L61.67,51.96 L62.50,53.35 L63.33,50.54 L64.17,49.89 L65.00,41.92 L65.83,39.59 L66.67,35.97 L67.50,34.08 L68.33,28.98 L69.17,24.64 L70.00,21.64 L70.83,18.81 L71.67,22.21 L72.50,16.92 L73.33,13.34 L74.17,15.71 L75.00,15.65 L75.83,17.90 L76.67,18.39 L77.50,21.66 L78.33,16.07 L79.17,17.97 L80.00,22.48 L80.83,18.30 L81.67,18.94 L82.50,18.44 L83.33,13.14 L84.17,17.63 L85.00,17.78 L85.83,12.38 L86.67,15.86 L87.50,11.60 L88.33,13.44 L89.17,14.07 L90.00,9.92 L90.83,7.56 L91.67,8.86 L92.50,6.87 L93.33,7.33 L94.17,12.36 L95.00,12.25 L95.83,17.08 L96.67,20.33 L97.50,19.90 L98.33,23.07 L99.17,23.52 L100.00,26.62 L100.83,23.08"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'96%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_t_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_t_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.155556px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,33.18 L0.83,34.57 L1.67,37.97 L2.50,35.58 L3.33,34.13 L4.17,34.96 L5.00,38.02 L5.83,40.03 L6.67,37.53 L7.50,37.88 L8.33,37.38 L9.17,37.61 L10.00,41.71 L10.83,45.73 L11.67,49.31 L12.50,47.27 L13.33,45.90 L14.17,44.14 L15.00,41.67 L15.83,46.91 L16.67,49.87 L17.50,48.00 L18.33,46.27 L19.17,47.44 L20.00,44.69 L20.83,40.87 L21.67,36.89 L22.50,37.41 L23.33,36.52 L24.17,38.15 L25.00,39.41 L25.83,39.10 L26.67,40.42 L27.50,40.55 L28.33,43.67 L29.17,44.59 L30.00,40.53 L30.83,40.99 L31.67,45.33 L32.50,47.68 L33.33,52.74 L34.17,54.32 L35.00,54.32 L35.83,50.18 L36.67,52.06 L37.50,50.55 L38.33,50.77 L39.17,45.76 L40.00,42.63 L40.83,40.16 L41.67,43.75 L42.50,45.33 L43.33,44.12 L44.17,46.53 L45.00,47.02 L45.83,47.42 L46.67,48.16 L47.50,46.90 L48.33,51.94 L49.17,56.37 L50.00,59.14 L50.83,59.37 L51.67,58.25 L52.50,54.39 L53.33,51.82 L54.17,56.63 L55.00,59.90 L55.83,54.96 L56.67,50.28 L57.50,45.39 L58.33,41.47 L59.17,45.34 L60.00,42.80 L60.83,39.39 L61.67,37.51 L62.50,37.19 L63.33,38.89 L64.17,34.54 L65.00,27.79 L65.83,30.74 L66.67,30.57 L67.50,30.68 L68.33,24.63 L69.17,24.02 L70.00,25.51 L70.83,29.36 L71.67,29.98 L72.50,28.55 L73.33,29.66 L74.17,30.72 L75.00,24.38 L75.83,27.69 L76.67,21.66 L77.50,21.07 L78.33,16.24 L79.17,20.03 L80.00,22.69 L80.83,26.67 L81.67,23.04 L82.50,22.65 L83.33,20.63 L84.17,21.39 L85.00,19.19 L85.83,17.10 L86.67,13.21 L87.50,12.44 L88.33,10.38 L89.17,7.82 L90.00,4.00 L90.83,4.67 L91.67,7.33 L92.50,5.09 L93.33,8.03 L94.17,9.36 L95.00,13.50 L95.83,17.83 L96.67,18.12 L97.50,14.02 L98.33,15.13 L99.17,14.79 L100.00,17.47 L100.83,12.40"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Replicas'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '1ch' } as React.CSSProperties
                                }
                              >
                                {'1'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_u_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_u_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'5'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.155556px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,80.00 L0.83,80.00 L1.67,80.00 L2.50,80.00 L3.33,80.00 L4.17,80.00 L5.00,80.00 L5.83,80.00 L6.67,80.00 L7.50,80.00 L8.33,80.00 L9.17,80.00 L10.00,80.00 L10.83,80.00 L11.67,80.00 L12.50,80.00 L13.33,80.00 L14.17,80.00 L15.00,80.00 L15.83,80.00 L16.67,80.00 L17.50,80.00 L18.33,80.00 L19.17,80.00 L20.00,80.00 L20.83,80.00 L21.67,80.00 L22.50,80.00 L23.33,80.00 L24.17,80.00 L25.00,80.00 L25.83,80.00 L26.67,80.00 L27.50,80.00 L28.33,80.00 L29.17,80.00 L30.00,80.00 L30.83,80.00 L31.67,80.00 L32.50,80.00 L33.33,80.00 L34.17,80.00 L35.00,80.00 L35.83,80.00 L36.67,80.00 L37.50,80.00 L38.33,80.00 L39.17,80.00 L40.00,80.00 L40.83,80.00 L41.67,80.00 L42.50,80.00 L43.33,80.00 L44.17,80.00 L45.00,80.00 L45.83,80.00 L46.67,80.00 L47.50,80.00 L48.33,80.00 L49.17,80.00 L50.00,80.00 L50.83,80.00 L51.67,80.00 L52.50,80.00 L53.33,80.00 L54.17,80.00 L55.00,80.00 L55.83,80.00 L56.67,80.00 L57.50,80.00 L58.33,80.00 L59.17,80.00 L60.00,80.00 L60.83,80.00 L61.67,80.00 L62.50,80.00 L63.33,80.00 L64.17,80.00 L65.00,80.00 L65.83,80.00 L66.67,80.00 L67.50,80.00 L68.33,80.00 L69.17,80.00 L70.00,80.00 L70.83,80.00 L71.67,80.00 L72.50,80.00 L73.33,80.00 L74.17,80.00 L75.00,80.00 L75.83,80.00 L76.67,80.00 L77.50,80.00 L78.33,80.00 L79.17,80.00 L80.00,80.00 L80.83,80.00 L81.67,80.00 L82.50,80.00 L83.33,80.00 L84.17,80.00 L85.00,80.00 L85.83,80.00 L86.67,80.00 L87.50,80.00 L88.33,80.00 L89.17,80.00 L90.00,80.00 L90.83,80.00 L91.67,80.00 L92.50,80.00 L93.33,80.00 L94.17,80.00 L95.00,80.00 L95.83,80.00 L96.67,80.00 L97.50,80.00 L98.33,80.00 L99.17,80.00 L100.00,80.00 L100.83,80.00"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                    <div className="flex h-10 items-center justify-between pr-1 pl-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex items-center gap-2">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="size-5 shrink-0 text-weak"
                          >
                            <path d="M8.5 4.5V15.5M4.5 8.5H15.5M4.5 6.63333C4.5 5.88659 4.5 5.51323 4.64533 5.22801C4.77315 4.97713 4.97713 4.77315 5.22801 4.64533C5.51323 4.5 5.88659 4.5 6.63333 4.5H13.3667C14.1134 4.5 14.4868 4.5 14.772 4.64533C15.0229 4.77315 15.2269 4.97713 15.3547 5.22801C15.5 5.51323 15.5 5.88659 15.5 6.63333V13.3667C15.5 14.1134 15.5 14.4868 15.3547 14.772C15.2269 15.0229 15.0229 15.2269 14.772 15.3547C14.4868 15.5 14.1134 15.5 13.3667 15.5H6.63333C5.88659 15.5 5.51323 15.5 5.22801 15.3547C4.97713 15.2269 4.77315 15.0229 4.64533 14.772C4.5 14.4868 4.5 14.1134 4.5 13.3667V6.63333Z"></path>
                          </svg>
                          <span className="text-sm/5 font-medium whitespace-nowrap text-strong">
                            {'Database'}
                          </span>
                        </div>
                        <span className="text-sm/5 whitespace-nowrap text-default">
                          {'Stealth MySQL'}
                        </span>
                      </div>
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 text-default aspect-square px-0">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-black/5"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-5"
                          >
                            <path
                              d="M5 10H5.00833M10 10H10.0083M15 10H15.0083"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="flex divide-x divide-slate-light-alpha-6 border-t border-slate-light-alpha-6">
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'CPU'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'49%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_v_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_v_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.122222px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,67.39 L0.83,64.71 L1.67,63.01 L2.50,63.45 L3.33,62.51 L4.17,63.26 L5.00,61.65 L5.83,59.70 L6.67,60.30 L7.50,57.84 L8.33,60.43 L9.17,61.29 L10.00,59.14 L10.83,58.11 L11.67,58.51 L12.50,57.27 L13.33,56.50 L14.17,57.86 L15.00,59.30 L15.83,61.13 L16.67,58.55 L17.50,58.70 L18.33,58.23 L19.17,57.88 L20.00,55.85 L20.83,55.09 L21.67,56.03 L22.50,58.04 L23.33,57.09 L24.17,57.06 L25.00,58.70 L25.83,56.42 L26.67,55.53 L27.50,56.64 L28.33,57.66 L29.17,57.50 L30.00,56.72 L30.83,58.54 L31.67,57.29 L32.50,59.28 L33.33,57.56 L34.17,58.88 L35.00,56.85 L35.83,54.83 L36.67,53.18 L37.50,55.91 L38.33,54.11 L39.17,56.82 L40.00,56.68 L40.83,58.15 L41.67,57.22 L42.50,56.59 L43.33,56.43 L44.17,54.51 L45.00,52.75 L45.83,53.11 L46.67,51.29 L47.50,54.38 L48.33,53.23 L49.17,53.33 L50.00,55.91 L50.83,56.57 L51.67,56.54 L52.50,54.55 L53.33,53.86 L54.17,54.16 L55.00,52.66 L55.83,51.30 L56.67,52.64 L57.50,54.20 L58.33,54.13 L59.17,52.44 L60.00,52.62 L60.83,53.19 L61.67,51.58 L62.50,51.25 L63.33,50.81 L64.17,53.96 L65.00,56.15 L65.83,58.79 L66.67,58.78 L67.50,57.08 L68.33,57.86 L69.17,57.53 L70.00,57.34 L70.83,55.29 L71.67,57.79 L72.50,57.26 L73.33,55.37 L74.17,54.84 L75.00,54.77 L75.83,56.44 L76.67,57.37 L77.50,57.11 L78.33,57.94 L79.17,59.89 L80.00,58.75 L80.83,58.18 L81.67,60.08 L82.50,60.24 L83.33,60.02 L84.17,61.19 L85.00,61.55 L85.83,60.65 L86.67,62.08 L87.50,59.76 L88.33,62.13 L89.17,61.58 L90.00,60.50 L90.83,62.61 L91.67,64.82 L92.50,65.20 L93.33,62.73 L94.17,62.71 L95.00,62.98 L95.83,63.42 L96.67,61.83 L97.50,63.63 L98.33,63.82 L99.17,64.94 L100.00,64.10 L100.83,63.71"
                                fill="none"
                                stroke="#006cff"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Memory'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Max'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '3ch' } as React.CSSProperties
                                }
                              >
                                {'66%'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_10_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_10_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'100%'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0%'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.122222px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,51.30 L0.83,50.52 L1.67,48.46 L2.50,49.22 L3.33,52.88 L4.17,51.11 L5.00,54.21 L5.83,49.75 L6.67,54.20 L7.50,53.37 L8.33,54.32 L9.17,52.59 L10.00,51.08 L10.83,49.89 L11.67,50.40 L12.50,49.95 L13.33,50.92 L14.17,51.16 L15.00,52.01 L15.83,51.21 L16.67,46.98 L17.50,45.29 L18.33,46.61 L19.17,42.70 L20.00,46.24 L20.83,50.37 L21.67,51.85 L22.50,47.44 L23.33,49.64 L24.17,53.37 L25.00,57.16 L25.83,60.40 L26.67,55.58 L27.50,51.77 L28.33,47.52 L29.17,44.41 L30.00,46.04 L30.83,47.80 L31.67,46.00 L32.50,44.56 L33.33,45.27 L34.17,43.58 L35.00,45.43 L35.83,46.75 L36.67,43.84 L37.50,48.14 L38.33,52.59 L39.17,50.79 L40.00,49.75 L40.83,46.92 L41.67,43.90 L42.50,40.04 L43.33,42.02 L44.17,44.99 L45.00,46.95 L45.83,44.07 L46.67,40.39 L47.50,44.89 L48.33,49.01 L49.17,48.93 L50.00,52.70 L50.83,52.99 L51.67,51.14 L52.50,48.58 L53.33,44.58 L54.17,41.00 L55.00,43.47 L55.83,45.17 L56.67,41.83 L57.50,44.08 L58.33,40.68 L59.17,42.90 L60.00,45.10 L60.83,41.75 L61.67,41.85 L62.50,42.93 L63.33,43.57 L64.17,41.42 L65.00,40.28 L65.83,45.10 L66.67,47.87 L67.50,45.80 L68.33,42.28 L69.17,39.54 L70.00,39.37 L70.83,38.66 L71.67,37.11 L72.50,33.82 L73.33,38.16 L74.17,38.16 L75.00,37.23 L75.83,39.17 L76.67,39.41 L77.50,38.50 L78.33,39.91 L79.17,45.30 L80.00,41.54 L80.83,42.43 L81.67,43.35 L82.50,43.80 L83.33,44.05 L84.17,42.68 L85.00,43.24 L85.83,41.81 L86.67,45.67 L87.50,44.95 L88.33,46.02 L89.17,46.61 L90.00,45.75 L90.83,42.94 L91.67,44.01 L92.50,45.04 L93.33,46.18 L94.17,47.45 L95.00,46.23 L95.83,42.44 L96.67,42.95 L97.50,45.18 L98.33,46.87 L99.17,42.72 L100.00,43.80 L100.83,41.77"
                                fill="none"
                                stroke="#009869"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="flex h-[184px] min-w-0 flex-1 flex-col gap-[18px] px-4 py-3">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                            {'Storage'}
                          </span>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-default">
                                  {'Total'}
                                </span>
                              </div>
                              <span
                                className="text-right font-semibold text-strong tabular-nums"
                                style={
                                  { minWidth: '7ch' } as React.CSSProperties
                                }
                              >
                                {'5.29 GB'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div
                          className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                          aria-hidden="true"
                        >
                          <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                            <defs>
                              <pattern
                                id="_r_11_"
                                width="8"
                                height="8"
                                patternUnits="userSpaceOnUse"
                              >
                                <line
                                  x1="0.5"
                                  y1="0"
                                  x2="0.5"
                                  y2="8"
                                  stroke="currentColor"
                                  strokeWidth="1"
                                ></line>
                              </pattern>
                            </defs>
                            <rect
                              width="100%"
                              height="100%"
                              fill="url(#_r_11_)"
                            ></rect>
                          </svg>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                            {'10 GB'}
                          </span>
                          <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                            {'0 GB'}
                          </span>
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 size-full"
                          >
                            <g
                              style={
                                {
                                  transform: 'translateX(-0.122222px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,44.59 L0.83,44.59 L1.67,45.91 L2.50,45.91 L3.33,45.91 L4.17,45.91 L5.00,45.91 L5.83,45.91 L6.67,45.91 L7.50,45.91 L8.33,45.91 L9.17,45.91 L10.00,45.91 L10.83,45.91 L11.67,45.91 L12.50,45.91 L13.33,45.91 L14.17,45.91 L15.00,45.91 L15.83,45.91 L16.67,45.91 L17.50,45.91 L18.33,45.91 L19.17,45.91 L20.00,45.91 L20.83,45.91 L21.67,46.86 L22.50,46.86 L23.33,46.86 L24.17,46.86 L25.00,46.86 L25.83,46.86 L26.67,46.86 L27.50,46.86 L28.33,46.86 L29.17,46.86 L30.00,46.86 L30.83,46.86 L31.67,46.86 L32.50,46.86 L33.33,46.86 L34.17,46.86 L35.00,46.86 L35.83,46.86 L36.67,46.86 L37.50,46.86 L38.33,46.86 L39.17,46.86 L40.00,46.86 L40.83,46.86 L41.67,47.20 L42.50,47.20 L43.33,47.20 L44.17,47.20 L45.00,47.20 L45.83,47.20 L46.67,47.20 L47.50,47.20 L48.33,47.20 L49.17,47.20 L50.00,47.20 L50.83,47.20 L51.67,47.20 L52.50,47.20 L53.33,47.20 L54.17,47.20 L55.00,47.20 L55.83,47.20 L56.67,47.20 L57.50,47.20 L58.33,47.20 L59.17,47.20 L60.00,47.20 L60.83,47.20 L61.67,49.46 L62.50,49.46 L63.33,49.46 L64.17,49.46 L65.00,49.46 L65.83,49.46 L66.67,49.46 L67.50,49.46 L68.33,49.46 L69.17,49.46 L70.00,49.46 L70.83,49.46 L71.67,49.46 L72.50,49.46 L73.33,49.46 L74.17,49.46 L75.00,49.46 L75.83,49.46 L76.67,49.46 L77.50,49.46 L78.33,49.46 L79.17,49.46 L80.00,49.46 L80.83,49.46 L81.67,47.15 L82.50,47.15 L83.33,47.15 L84.17,47.15 L85.00,47.15 L85.83,47.15 L86.67,47.15 L87.50,47.15 L88.33,47.15 L89.17,47.15 L90.00,47.15 L90.83,47.15 L91.67,47.15 L92.50,47.15 L93.33,47.15 L94.17,47.15 L95.00,47.15 L95.83,47.15 L96.67,47.15 L97.50,47.15 L98.33,47.15 L99.17,47.15 L100.00,47.15 L100.83,47.15"
                                fill="none"
                                stroke="#9ca3af"
                                strokeWidth="2.25"
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute top-0 left-0 z-50 origin-top-left"
          style={{ opacity: '0' } as React.CSSProperties}
          data-frame-cursor=""
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-sm"
          >
            <path
              d="M5.5 3.21V20.79c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.14h6.87a.5.5 0 0 0 .35-.86L6.35 2.85a.5.5 0 0 0-.85.36Z"
              fill="#0F172A"
              stroke="white"
              strokeWidth="1.5"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
}
export const SCALE_FRAMES: Array<ComponentType> = [
  ScaleFrame0,
  ScaleFrame1,
  ScaleFrame2,
  ScaleFrame3,
  ScaleFrame4,
  ScaleFrame5,
];
export const SCALE_TIMES = [0, 7750, 9400, 10400, 11600, 13600];

export default SCALE_FRAMES;
