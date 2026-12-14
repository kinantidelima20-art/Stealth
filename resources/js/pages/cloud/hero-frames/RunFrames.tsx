import type { ComponentType } from 'react';
import { PanelNav } from './PanelNav';

function RunFrame0() {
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
                  <PanelNav active="nav-environment" indicator="simple" />
                </div>
              </div>
            </div>
          </div>
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '0' } as React.CSSProperties}
            >
              <div className="relative h-full">
                <div className="flex flex-col items-center px-6 pt-16 transition-opacity duration-300 starting:opacity-0">
                  <div className="w-full max-w-[580px]">
                    <div className="transition-[opacity,translate] duration-500 -translate-y-16 opacity-0">
                      <span className="text-xl font-medium text-strong">
                        {'Ship your first application'}
                      </span>
                      <p className="mt-2 text-sm text-default">
                        {
                          'Get your application up and running in a few easy steps.'
                        }
                      </p>
                    </div>
                    <div className="mt-6 transition-transform duration-500 -translate-y-16">
                      <div className="relative grid grid-cols-[min-content_minmax(0,1fr)] gap-x-6 text-sm pb-6">
                        <div className="absolute top-6.5 bottom-1 left-[9px] w-0.5 rounded-full bg-slate-light-alpha-6"></div>
                        <svg
                          className="size-5 shrink-0 rounded-full shadow-xs"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 22 22"
                        >
                          <circle cx="11" cy="11" r="10" fill="#fff"></circle>
                          <circle
                            cx="11"
                            cy="11"
                            r="10.5"
                            stroke="#012139"
                            strokeOpacity="0.13"
                          ></circle>
                          <g className="transition-[opacity,scale] duration-150 ease-out">
                            <circle
                              cx="11"
                              cy="11"
                              r="8"
                              fill="#04CDA3"
                            ></circle>
                            <circle
                              cx="11"
                              cy="11"
                              r="7.5"
                              stroke="#008764"
                              strokeOpacity="0.851"
                            ></circle>
                            <path
                              stroke="#fff"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              fill="none"
                              d="M8.5 11.546L10.039 13L13.5 9"
                              pathLength="1"
                              className="transition-[stroke-dasharray] duration-500 ease-in-out"
                              style={
                                {
                                  strokeDasharray: '1, 1',
                                } as React.CSSProperties
                              }
                            ></path>
                          </g>
                        </svg>
                        <div className="flex flex-col gap-1">
                          <p className="text-default">
                            <strong className="font-medium">
                              {'Step 1 of 3'}
                            </strong>
                            {' · '}
                            <span className="">
                              {'Connect your source control provider'}
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="relative grid grid-cols-[min-content_minmax(0,1fr)] gap-x-6 text-sm pb-6">
                        <div className="absolute top-6.5 bottom-1 left-[9px] w-0.5 rounded-full bg-slate-light-alpha-6"></div>
                        <svg
                          className="size-5 shrink-0 rounded-full shadow-xs"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 22 22"
                        >
                          <circle cx="11" cy="11" r="10" fill="#fff"></circle>
                          <circle
                            cx="11"
                            cy="11"
                            r="10.5"
                            stroke="#012139"
                            strokeOpacity="0.13"
                          ></circle>
                          <g className="transition-[opacity,scale] duration-150 ease-out">
                            <circle
                              cx="11"
                              cy="11"
                              r="8"
                              fill="#04CDA3"
                            ></circle>
                            <circle
                              cx="11"
                              cy="11"
                              r="7.5"
                              stroke="#008764"
                              strokeOpacity="0.851"
                            ></circle>
                            <path
                              stroke="#fff"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              fill="none"
                              d="M8.5 11.546L10.039 13L13.5 9"
                              pathLength="1"
                              className="transition-[stroke-dasharray] duration-500 ease-in-out"
                              style={
                                {
                                  strokeDasharray: '1, 1',
                                } as React.CSSProperties
                              }
                            ></path>
                          </g>
                        </svg>
                        <div className="flex flex-col gap-1">
                          <p className="text-default">
                            <strong className="font-medium">
                              {'Step 2 of 3'}
                            </strong>
                            {' · '}
                            <span className="">{'Select a repository'}</span>
                          </p>
                        </div>
                      </div>
                      <div className="relative grid grid-cols-[min-content_minmax(0,1fr)] gap-x-6 text-sm">
                        <div className="absolute top-6.5 bottom-1 left-[9px] w-0.5 rounded-full bg-slate-light-alpha-6 mask-b-from-0%"></div>
                        <svg
                          className="size-5 shrink-0 rounded-full shadow-xs"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 22 22"
                        >
                          <circle cx="11" cy="11" r="10" fill="#fff"></circle>
                          <circle
                            cx="11"
                            cy="11"
                            r="10.5"
                            stroke="#012139"
                            strokeOpacity="0.13"
                          ></circle>
                          <g className="transition-[opacity,scale] duration-150 ease-out">
                            <circle
                              cx="11"
                              cy="11"
                              r="8"
                              fill="#04CDA3"
                            ></circle>
                            <circle
                              cx="11"
                              cy="11"
                              r="7.5"
                              stroke="#008764"
                              strokeOpacity="0.851"
                            ></circle>
                            <path
                              stroke="#fff"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              fill="none"
                              d="M8.5 11.546L10.039 13L13.5 9"
                              pathLength="1"
                              className="transition-[stroke-dasharray] duration-500 ease-in-out"
                              style={
                                {
                                  strokeDasharray: '1, 1',
                                } as React.CSSProperties
                              }
                            ></path>
                          </g>
                        </svg>
                        <div className="flex flex-col gap-1">
                          <p className="text-default">
                            <strong className="font-medium">
                              {'Step 3 of 3'}
                            </strong>
                            {' · '}
                            <span className="">
                              {'Create your application'}
                            </span>
                          </p>
                          <div className="relative">
                            <div className="flex flex-col gap-6 transition-[opacity,translate] duration-300 ease-out -translate-y-2 opacity-0">
                              <p className="text-default">
                                {
                                  'Pick a name for your application and the region closest to your users.'
                                }
                              </p>
                              <div className="flex items-center gap-3">
                                <div className="rounded-md border border-slate-light-alpha-6 bg-white p-2 shadow-xs">
                                  <span
                                    className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-6"
                                    style={
                                      {
                                        backgroundColor: 'rgb(0, 0, 0)',
                                      } as React.CSSProperties
                                    }
                                  >
                                    <svg
                                      viewBox="0 0 24 24"
                                      xmlns="http://www.w3.org/2000/svg"
                                      aria-hidden="true"
                                      className="h-3/5 w-3/5"
                                    >
                                      <path
                                        d="M18.665 21.978A11.94 11.94 0 0 1 12 24C5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251zm-3.332-8.533 1.6 2.061V7.2h-1.6z"
                                        fill="#fff"
                                      ></path>
                                    </svg>
                                  </span>
                                </div>
                                <div className="flex flex-col gap-1">
                                  <span className="font-medium text-strong">
                                    {'latterly'}
                                  </span>
                                  <span className="text-[13px] text-default">
                                    {'Importing '}
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      aria-hidden="true"
                                      className="ml-0.5 inline-block size-3 text-default"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M0 12.305C0 17.74 3.438 22.352 8.207 23.979C8.807 24.092 9.027 23.712 9.027 23.386C9.027 23.094 9.016 22.32 9.01 21.293C5.671 22.037 4.967 19.643 4.967 19.643C4.422 18.223 3.635 17.845 3.635 17.845C2.545 17.081 3.718 17.096 3.718 17.096C4.921 17.183 5.555 18.364 5.555 18.364C6.626 20.244 8.364 19.702 9.048 19.386C9.157 18.591 9.468 18.049 9.81 17.741C7.145 17.431 4.344 16.376 4.344 11.661C4.344 10.318 4.811 9.219 5.579 8.359C5.456 8.048 5.044 6.797 5.696 5.103C5.696 5.103 6.704 4.773 8.996 6.364C9.954 6.091 10.98 5.955 12.001 5.95C13.02 5.955 14.047 6.091 15.005 6.364C17.295 4.772 18.302 5.103 18.302 5.103C18.956 6.797 18.544 8.048 18.421 8.359C19.191 9.219 19.655 10.318 19.655 11.661C19.655 16.387 16.849 17.428 14.175 17.732C14.606 18.112 14.99 18.862 14.99 20.011C14.99 21.656 14.975 22.982 14.975 23.386C14.975 23.715 15.191 24.098 15.8 23.977C20.565 22.347 24 17.738 24 12.305C24 5.508 18.627 0 12 0C5.373 0 0 5.508 0 12.305Z"
                                        fill="currentColor"
                                      ></path>
                                    </svg>{' '}
                                    <span className="underline underline-offset-4">
                                      {'cosign/latterly'}
                                    </span>
                                    <span className="mx-1.5">{'·'}</span>
                                    {'/frontend'}
                                    <span className="mx-1.5">{'·'}</span>
                                    <svg
                                      viewBox="0 0 16 16"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                      aria-hidden="true"
                                      className="inline-block size-3.5 text-default/50"
                                    >
                                      <path
                                        d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8M11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8M11 8H14M5 8H2"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                      ></path>
                                    </svg>
                                    {' 13 days ago'}
                                  </span>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <span className="mb-2 block text-[13px] font-medium text-strong">
                                    {'Application name'}
                                  </span>
                                  <div className="flex h-10 items-center justify-between rounded-md border border-slate-light-alpha-6 pl-3 shadow-xs">
                                    <div className="flex items-center">
                                      {'latterly'}
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <span className="mb-2 block text-[13px] font-medium text-strong">
                                    {'Region'}
                                  </span>
                                  <div className="flex h-10 items-center justify-between rounded-md border border-slate-light-alpha-6 pl-3 shadow-xs">
                                    <div className="flex items-center">
                                      <div className="mr-2 shrink-0">
                                        <svg
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                          className="size-5 text-slate-light-alpha-8"
                                        >
                                          <path
                                            d="M14.4978 10C14.4978 11.3807 13.3785 12.5 11.9978 12.5C10.6171 12.5 9.4978 11.3807 9.4978 10C9.4978 8.61929 10.6171 7.5 11.9978 7.5C13.3785 7.5 14.4978 8.61929 14.4978 10Z"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinejoin="round"
                                          ></path>
                                          <path
                                            d="M19 10C19 13.9981 15.7482 17.6561 13.6773 19.5804C12.7179 20.4718 11.2821 20.4718 10.3227 19.5804C8.25176 17.6561 5 13.9981 5 10C5 6.13401 8.13401 3 12 3C15.866 3 19 6.13401 19 10Z"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinejoin="round"
                                          ></path>
                                        </svg>
                                      </div>
                                      {'US East (Ohio)'}
                                    </div>
                                    <svg
                                      viewBox="0 0 16 16"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                      aria-hidden="true"
                                      className="mr-3 size-5 text-slate-light-alpha-9"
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
                              </div>
                              <div
                                className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform demo-active:scale-[0.97] h-10 gap-2 px-4 border border-blue-700 bg-cloud bg-clip-padding text-white after:absolute after:inset-0 after:rounded-[calc(var(--radius-md)-1px)] after:shadow-[inset_0_1px_rgba(255,255,255,0.15)] transition-scale scale-[0.98] duration-100 ease-out"
                                data-demo-id="create-application-button"
                              >
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                                <span className="relative">
                                  {'Create application'}
                                </span>
                              </div>
                            </div>
                            <div className="absolute inset-0 pt-6 transition-[opacity,translate] duration-300 ease-out">
                              <div className="overflow-hidden rounded-lg border border-slate-light-alpha-6 bg-white p-2">
                                <div className="relative h-56">
                                  <div className="absolute inset-0 transition-[opacity,translate] duration-300 -translate-y-4 opacity-0"></div>
                                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-md border border-slate-light-alpha-6 bg-slate-light-2 transition-[opacity,translate] duration-300">
                                    <img
                                      alt="Deployed site preview"
                                      className="object-cover object-top"
                                      src="/images/cloud/home/latterly-preview.avif"
                                    />
                                  </div>
                                </div>
                                <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_min-content] rounded-md border border-slate-light-alpha-6 bg-slate-light-1 p-3 pr-5">
                                  <div className="flex flex-col gap-2.5">
                                    <span className="text-[13px] font-medium text-default">
                                      <span className="text-strong">
                                        {'latterly'}
                                      </span>
                                      {' · a27346a'}
                                    </span>
                                    <div className="flex items-center gap-2">
                                      <div className="relative">
                                        <svg
                                          className="shrink-0 rotate-90 rounded-full shadow-xs size-5 scale-95 opacity-0"
                                          xmlns="http://www.w3.org/2000/svg"
                                          fill="none"
                                          viewBox="0 0 22 22"
                                        >
                                          <defs>
                                            <clipPath id="_r_5_-clipTopHalf">
                                              <rect x="0" y="22" width="22">
                                                <animate
                                                  attributeName="height"
                                                  values="0;22;22"
                                                  keyTimes="0;0.5;1"
                                                  dur="2.5s"
                                                  repeatCount="indefinite"
                                                ></animate>
                                                <animate
                                                  attributeName="y"
                                                  values="22;0;-22"
                                                  keyTimes="0;0.5;1"
                                                  dur="2.5s"
                                                  repeatCount="indefinite"
                                                ></animate>
                                              </rect>
                                            </clipPath>
                                          </defs>
                                          <path
                                            fill="#fff"
                                            d="M11 19a8 8 0 110-16 8 8 0 110 16z"
                                          ></path>
                                          <circle
                                            cx="11"
                                            cy="11"
                                            r="10"
                                            fill="#fff"
                                          ></circle>
                                          <circle
                                            cx="11"
                                            cy="11"
                                            r="10.5"
                                            stroke="#012139"
                                            strokeOpacity="0.13"
                                          ></circle>
                                          <circle
                                            cx="11"
                                            cy="11"
                                            r="7"
                                            fill="#011E32"
                                            fillOpacity="0.24"
                                            transform="rotate(-90 11 11)"
                                            clipPath="url(#_r_5_-clipTopHalf)"
                                          ></circle>
                                          <circle
                                            cx="11"
                                            cy="11"
                                            r="7.5"
                                            stroke="#012139"
                                            strokeOpacity="0.13"
                                            strokeWidth="1.5"
                                            transform="rotate(-90 11 11)"
                                          ></circle>
                                        </svg>
                                        <div className="absolute inset-0">
                                          <svg
                                            className="size-5 shrink-0 rounded-full shadow-xs"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 22 22"
                                          >
                                            <circle
                                              cx="11"
                                              cy="11"
                                              r="10"
                                              fill="#fff"
                                            ></circle>
                                            <circle
                                              cx="11"
                                              cy="11"
                                              r="10.5"
                                              stroke="#012139"
                                              strokeOpacity="0.13"
                                            ></circle>
                                            <g className="transition-[opacity,scale] duration-150 ease-out">
                                              <circle
                                                cx="11"
                                                cy="11"
                                                r="8"
                                                fill="#04CDA3"
                                              ></circle>
                                              <circle
                                                cx="11"
                                                cy="11"
                                                r="7.5"
                                                stroke="#008764"
                                                strokeOpacity="0.851"
                                              ></circle>
                                              <path
                                                stroke="#fff"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="1.5"
                                                fill="none"
                                                d="M8.5 11.546L10.039 13L13.5 9"
                                                pathLength="1"
                                                className="transition-[stroke-dasharray] duration-500 ease-in-out"
                                                style={
                                                  {
                                                    strokeDasharray: '1, 1',
                                                  } as React.CSSProperties
                                                }
                                              ></path>
                                            </g>
                                          </svg>
                                        </div>
                                      </div>
                                      <div className="relative text-sm font-medium text-default">
                                        <span className="opacity-0">
                                          {'Building'}
                                        </span>
                                        <span className="absolute inset-0 block transition-[opacity,translate] duration-150 ease-out -translate-y-1 opacity-0">
                                          {'Building'}
                                        </span>
                                        <span className="absolute inset-0 block transition-[opacity,translate] duration-150 ease-out">
                                          {'Deployed'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className="relative">
                                      <div className="flex h-8 items-center justify-center px-4 text-sm font-medium whitespace-nowrap text-default transition-[scale,opacity,filter] duration-300 scale-90 opacity-0 blur-sm">
                                        {'Cancel'}
                                      </div>
                                      <div className="absolute inset-0 flex items-center justify-end">
                                        <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap ease-out demo-active:scale-[0.97] h-8 px-3 border border-blue-700 bg-cloud bg-clip-padding text-white after:absolute after:inset-0 after:rounded-[calc(var(--radius-md)-1px)] after:shadow-[inset_0_1px_rgba(255,255,255,0.15)] w-fit gap-1 pr-4 pl-2.5 transition-[scale,opacity,filter] duration-300">
                                          <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                                          <span className="relative flex shrink-0 items-center">
                                            <svg
                                              viewBox="0 0 20 20"
                                              fill="none"
                                              xmlns="http://www.w3.org/2000/svg"
                                              aria-hidden="true"
                                              className="size-5"
                                            >
                                              <path
                                                d="M9.99967 16.1667C13.4054 16.1667 16.1663 13.4058 16.1663 10C16.1663 6.59429 13.4054 3.83337 9.99967 3.83337M9.99967 16.1667C6.59392 16.1667 3.83301 13.4058 3.83301 10C3.83301 6.59429 6.59392 3.83337 9.99967 3.83337M9.99967 16.1667C8.43487 16.1667 7.16634 13.4058 7.16634 10C7.16634 6.59429 8.43487 3.83337 9.99967 3.83337M9.99967 16.1667C11.5645 16.1667 12.833 13.4058 12.833 10C12.833 6.59429 11.5645 3.83337 9.99967 3.83337M15.9997 10H3.99967"
                                                stroke="currentColor"
                                                strokeWidth="1.25"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                              ></path>
                                            </svg>
                                          </span>
                                          <span className="relative">
                                            {'Visit'}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div
                                      className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-slate-light-alpha-6 bg-white text-strong shadow-xs transition-scale scale-[0.98] duration-100 ease-out"
                                      data-demo-id="go-to-app-button"
                                    >
                                      <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-slate-light-2"></div>
                                      <span className="relative">
                                        {'Go to app'}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-start justify-center bg-white/50 pt-28 transition-opacity duration-200 opacity-0">
                  <div className="w-[440px] rounded-xl bg-white p-6 text-sm shadow-[0_0_0_1px_#0121391a,0_12px_32px_-8px_#01213933] transition-[opacity,translate,scale] duration-300 ease-out translate-y-2 scale-[0.98] opacity-0">
                    <div className="flex items-start justify-between">
                      <span className="text-base font-medium text-strong">
                        {'Application directory'}
                      </span>
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="size-4 text-slate-light-alpha-9"
                        aria-hidden="true"
                      >
                        <path
                          d="m4 4 8 8m0-8-8 8"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        ></path>
                      </svg>
                    </div>
                    <p className="mt-2 text-default">
                      {"We couldn't find a "}
                      <span className="underline decoration-slate-light-alpha-7 decoration-dashed underline-offset-4">
                        {'supported framework'}
                      </span>
                      {
                        ' at the root. Select among detected directories with supported frameworks, or choose a custom directory.'
                      }
                    </p>
                    <div className="mt-5 flex flex-col gap-2.5">
                      <div
                        data-demo-id="directory-backend"
                        className="flex h-11 items-center gap-3 rounded-lg border px-3.5 transition-colors duration-150 demo-hover:bg-slate-light-1 border-slate-light-alpha-6"
                      >
                        <span className="flex size-4 items-center justify-center rounded-full border transition-colors duration-150 border-slate-light-alpha-7">
                          <span className="size-1.5 rounded-full bg-white transition-transform duration-150 scale-0"></span>
                        </span>
                        <span className="flex-1 font-medium text-strong">
                          {'/backend'}
                        </span>
                        <span className="text-default">{'Go'}</span>
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(0, 172, 215)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 100 100"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-4/5 w-4/5"
                          >
                            <path
                              d="M7.547 42.313c-.195 0-.244-.098-.146-.244l1.022-1.314c.097-.146.34-.244.536-.244H26.34c.195 0 .244.146.146.293l-.827 1.265c-.098.146-.341.293-.487.293zm-7.352 4.48c-.195 0-.244-.098-.146-.244l1.022-1.315c.098-.146.341-.243.536-.243h22.202c.194 0 .292.146.243.292l-.39 1.168c-.048.195-.243.293-.438.293zm11.782 4.479c-.194 0-.243-.146-.146-.292l.682-1.218c.097-.146.292-.292.487-.292h9.738c.194 0 .292.146.292.34l-.098 1.17c0 .194-.194.34-.34.34zm50.539-9.835c-3.067.779-5.161 1.363-8.18 2.142-.73.195-.779.243-1.412-.487-.73-.828-1.266-1.363-2.288-1.85-3.067-1.51-6.037-1.071-8.813.73-3.31 2.142-5.014 5.307-4.966 9.25.049 3.896 2.727 7.11 6.573 7.645 3.31.438 6.086-.73 8.277-3.213.438-.536.828-1.12 1.315-1.802h-9.397c-1.023 0-1.266-.633-.925-1.46.633-1.51 1.801-4.042 2.483-5.308.146-.292.487-.779 1.217-.779h17.723c-.098 1.315-.098 2.63-.293 3.944-.535 3.506-1.85 6.72-3.992 9.543-3.505 4.626-8.082 7.498-13.876 8.277-4.772.633-9.202-.292-13.097-3.213-3.603-2.727-5.648-6.33-6.184-10.81-.633-5.306.925-10.078 4.139-14.265 3.457-4.528 8.033-7.4 13.633-8.423 4.576-.828 8.958-.292 12.902 2.386 2.58 1.704 4.43 4.04 5.648 6.865.292.438.097.681-.487.828"
                              fill="#fff"
                            ></path>
                            <path
                              d="M78.632 68.361c-4.43-.097-8.472-1.363-11.88-4.284-2.873-2.483-4.674-5.648-5.258-9.397-.877-5.502.632-10.37 3.943-14.704 3.555-4.674 7.84-7.109 13.633-8.131 4.966-.876 9.64-.39 13.876 2.483 3.847 2.63 6.232 6.183 6.865 10.858.828 6.572-1.07 11.928-5.599 16.505-3.213 3.262-7.157 5.307-11.685 6.232-1.315.243-2.63.292-3.895.438m11.588-19.67c-.05-.633-.05-1.12-.146-1.607-.877-4.82-5.308-7.546-9.933-6.475-4.528 1.022-7.45 3.895-8.52 8.472-.877 3.797.973 7.644 4.479 9.202 2.678 1.168 5.356 1.022 7.936-.292 3.847-1.997 5.94-5.113 6.184-9.3"
                              fill="#fff"
                            ></path>
                          </svg>
                        </span>
                      </div>
                      <div
                        data-demo-id="directory-frontend"
                        className="flex h-11 items-center gap-3 rounded-lg border px-3.5 transition-colors duration-150 demo-hover:bg-slate-light-1 border-cloud"
                      >
                        <span className="flex size-4 items-center justify-center rounded-full border transition-colors duration-150 border-cloud bg-cloud">
                          <span className="size-1.5 rounded-full bg-white transition-transform duration-150"></span>
                        </span>
                        <span className="flex-1 font-medium text-strong">
                          {'/frontend'}
                        </span>
                        <span className="text-default">{'Next.js'}</span>
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(0, 0, 0)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-3/5 w-3/5"
                          >
                            <path
                              d="M18.665 21.978A11.94 11.94 0 0 1 12 24C5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251zm-3.332-8.533 1.6 2.061V7.2h-1.6z"
                              fill="#fff"
                            ></path>
                          </svg>
                        </span>
                      </div>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-medium text-[#0057FF]">
                      {'Custom directory'}
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="size-4 -rotate-90"
                      >
                        <path
                          d="M5.33333 6.66667L8 9.33333L10.6667 6.66667"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </span>
                    <div
                      className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 bg-[#151718] text-white mt-8"
                      data-demo-id="directory-continue-button"
                    >
                      <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                      <span className="relative">{'Continue'}</span>
                    </div>
                    <p className="mt-3 text-center text-default">
                      {'Select another repository or template'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="absolute inset-0"
              style={{ opacity: '0' } as React.CSSProperties}
            >
              <div className="flex flex-col items-center px-6 pt-5 pb-20">
                <div className="flex w-full flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-black/5 bg-slate-light-3">
                        <img
                          alt=""
                          className="object-cover object-center"
                          src="/images/cloud/home/latterly-logo.png"
                        />
                      </div>
                      <div className="flex items-center gap-2 text-xl/6 font-medium whitespace-nowrap">
                        <span className="text-strong">{'latterly'}</span>
                        <span className="text-weak">{'·'}</span>
                        <span className="text-default">{'production'}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-blue-700 bg-cloud bg-clip-padding text-white after:absolute after:inset-0 after:rounded-[calc(var(--radius-md)-1px)] after:shadow-[inset_0_1px_rgba(255,255,255,0.15)]">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-[18px]"
                          >
                            <path
                              d="M6.66667 15.4167H5.625C3.55393 15.4167 1.875 13.7377 1.875 11.6667C1.875 9.7002 3.38799 8.08706 5.31379 7.92892C5.75902 5.66582 7.75362 3.95833 10.1477 3.95833C12.8688 3.95833 15.0748 6.16437 15.0748 8.88542C15.0748 9.00546 15.0705 9.12449 15.0621 9.24232C16.5426 9.5586 17.6529 10.8734 17.6529 12.4475C17.6529 14.0879 16.4472 15.4467 14.8763 15.4167"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                            <path
                              d="M10 17.5V10.4167M10 10.4167L7.91667 12.5M10 10.4167L12.0833 12.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                        <span className="relative">{'Deploy'}</span>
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
                  </div>
                  <div className="flex flex-wrap items-start gap-6 text-[13px]/5 text-default">
                    <div className="flex items-center gap-2.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="size-4 shrink-0 text-slate-light-alpha-9"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M0 12.305C0 17.74 3.438 22.352 8.207 23.979C8.807 24.092 9.027 23.712 9.027 23.386C9.027 23.094 9.016 22.32 9.01 21.293C5.671 22.037 4.967 19.643 4.967 19.643C4.422 18.223 3.635 17.845 3.635 17.845C2.545 17.081 3.718 17.096 3.718 17.096C4.921 17.183 5.555 18.364 5.555 18.364C6.626 20.244 8.364 19.702 9.048 19.386C9.157 18.591 9.468 18.049 9.81 17.741C7.145 17.431 4.344 16.376 4.344 11.661C4.344 10.318 4.811 9.219 5.579 8.359C5.456 8.048 5.044 6.797 5.696 5.103C5.696 5.103 6.704 4.773 8.996 6.364C9.954 6.091 10.98 5.955 12.001 5.95C13.02 5.955 14.047 6.091 15.005 6.364C17.295 4.772 18.302 5.103 18.302 5.103C18.956 6.797 18.544 8.048 18.421 8.359C19.191 9.219 19.655 10.318 19.655 11.661C19.655 16.387 16.849 17.428 14.175 17.732C14.606 18.112 14.99 18.862 14.99 20.011C14.99 21.656 14.975 22.982 14.975 23.386C14.975 23.715 15.191 24.098 15.8 23.977C20.565 22.347 24 17.738 24 12.305C24 5.508 18.627 0 12 0C5.373 0 0 5.508 0 12.305Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      {'cosign/latterly'}
                    </div>
                    <div className="flex items-center gap-2">
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="size-5 shrink-0 text-slate-light-alpha-9"
                      >
                        <path
                          d="M9.99967 16.1667C13.4054 16.1667 16.1663 13.4058 16.1663 10C16.1663 6.59429 13.4054 3.83337 9.99967 3.83337M9.99967 16.1667C6.59392 16.1667 3.83301 13.4058 3.83301 10C3.83301 6.59429 6.59392 3.83337 9.99967 3.83337M9.99967 16.1667C8.43487 16.1667 7.16634 13.4058 7.16634 10C7.16634 6.59429 8.43487 3.83337 9.99967 3.83337M9.99967 16.1667C11.5645 16.1667 12.833 13.4058 12.833 10C12.833 6.59429 11.5645 3.83337 9.99967 3.83337M15.9997 10H3.99967"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      {'latterly.laravel.cloud'}
                    </div>
                  </div>
                  <div className="flex flex-col gap-8">
                    <div className="relative h-[354px] overflow-hidden rounded-lg bg-slate-light-2 shadow-xs-with-border">
                      <div className="absolute inset-0">
                        <svg
                          className="pointer-events-none absolute inset-0 text-black/10"
                          width="100%"
                          height="100%"
                        >
                          <defs>
                            <pattern
                              id="dots-_r_b_"
                              x="-3"
                              y="-3"
                              width="16"
                              height="16"
                              patternUnits="userSpaceOnUse"
                            >
                              <rect
                                x="1"
                                y="1"
                                width="2"
                                height="2"
                                fill="currentColor"
                                rx="1"
                              ></rect>
                            </pattern>
                          </defs>
                          <rect
                            fill="url(#dots-_r_b_)"
                            width="100%"
                            height="100%"
                          ></rect>
                        </svg>
                      </div>
                      <div className="relative flex items-start gap-[34px] p-6">
                        <div className="relative flex flex-1 flex-col gap-2 rounded-xl bg-[#d0d1d2]/20 p-4">
                          <div className="flex h-4 items-center justify-between">
                            <span className="text-[13px]/5 text-default">
                              {'Network'}
                            </span>
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              aria-hidden="true"
                              className="size-5 shrink-0 text-[#011E32]/24"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M10.0013 1.66797C5.39893 1.66797 1.66797 5.39893 1.66797 10.0013C1.66797 14.6037 5.39893 18.3346 10.0013 18.3346C14.6037 18.3346 18.3346 14.6037 18.3346 10.0013C18.3346 5.39893 14.6037 1.66797 10.0013 1.66797ZM8.33464 9.16797C8.33464 8.70773 8.70773 8.33464 9.16797 8.33464H10.0013C10.4615 8.33464 10.8346 8.70773 10.8346 9.16797V13.3346C10.8346 13.7949 10.4615 14.168 10.0013 14.168C9.54106 14.168 9.16797 13.7949 9.16797 13.3346V10.0013C8.70773 10.0013 8.33464 9.62821 8.33464 9.16797ZM10.0013 5.83464C9.54106 5.83464 9.16797 6.20773 9.16797 6.66797C9.16797 7.12821 9.54106 7.5013 10.0013 7.5013C10.4615 7.5013 10.8346 7.12821 10.8346 6.66797C10.8346 6.20773 10.4615 5.83464 10.0013 5.83464Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </div>
                          <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                            <div className="flex items-center gap-2 px-3 py-2">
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
                                <path d="M8.0301 5.08108C6.68891 5.61868 5.61868 6.68891 5.08108 8.0301M11.9699 5.08108C13.3111 5.61868 14.3813 6.68891 14.9189 8.0301M14.9189 11.9699C14.3813 13.3111 13.3111 14.3813 11.9699 14.9189M5.08108 11.9699C5.61868 13.3111 6.68891 14.3813 8.0301 14.9189M3 9.05405V10.9459C3 11.3639 3.33881 11.7027 3.75676 11.7027H5.64865C6.06659 11.7027 6.40541 11.3639 6.40541 10.9459V9.05405C6.40541 8.63611 6.06659 8.2973 5.64865 8.2973H3.75676C3.33881 8.2973 3 8.63611 3 9.05405ZM13.5946 9.05405V10.9459C13.5946 11.3639 13.9334 11.7027 14.3514 11.7027H16.2432C16.6612 11.7027 17 11.3639 17 10.9459V9.05405C17 8.63611 16.6612 8.2973 16.2432 8.2973H14.3514C13.9334 8.2973 13.5946 8.63611 13.5946 9.05405ZM9.05405 6.40541H10.9459C11.3639 6.40541 11.7027 6.06659 11.7027 5.64865V3.75676C11.7027 3.33881 11.3639 3 10.9459 3H9.05405C8.63611 3 8.2973 3.33881 8.2973 3.75676V5.64865C8.2973 6.06659 8.63611 6.40541 9.05405 6.40541ZM9.05405 17H10.9459C11.3639 17 11.7027 16.6612 11.7027 16.2432V14.3514C11.7027 13.9334 11.3639 13.5946 10.9459 13.5946H9.05405C8.63611 13.5946 8.2973 13.9334 8.2973 14.3514V16.2432C8.2973 16.6612 8.63611 17 9.05405 17Z"></path>
                              </svg>
                              <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                                {'Edge network'}
                              </span>
                            </div>
                            <div className="flex flex-col gap-2 border-t border-weaker p-3">
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M8.16667 9.61403L9.33333 10.7807L11.8333 8.2807M10 3.7807L15.5 5.61403V9.8889C15.5 13.2039 12.6667 14.7807 10 16.2193C7.33333 14.7807 4.5 13.2039 4.5 9.8889V5.61403L10 3.7807Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'DDoS protection'}
                                  </span>
                                </div>
                                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[13px]/5 whitespace-nowrap text-success">
                                  <span className="size-2 shrink-0 rounded-full bg-[#29a383]"></span>
                                  {'Active'}
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M7 5L8.19899 6.99832L10 10L11.801 6.99832L13 5M11.801 6.99832C12.8189 7.61041 13.5 8.72567 13.5 10C13.5 11.933 11.933 13.5 10 13.5C8.06701 13.5 6.5 11.933 6.5 10C6.5 8.72567 7.18103 7.61041 8.19899 6.99832M10.5 10C10.5 10.2761 10.2761 10.5 10 10.5C9.72387 10.5 9.5 10.2761 9.5 10C9.5 9.72387 9.72387 9.5 10 9.5C10.2761 9.5 10.5 9.72387 10.5 10ZM16.1667 10C16.1667 13.4057 13.4057 16.1667 10 16.1667C6.59425 16.1667 3.83333 13.4057 3.83333 10C3.83333 6.59425 6.59425 3.83333 10 3.83333C13.4057 3.83333 16.1667 6.59425 16.1667 10Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'CDN'}
                                  </span>
                                </div>
                                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[13px]/5 whitespace-nowrap text-success">
                                  <span className="size-2 shrink-0 rounded-full bg-[#29a383]"></span>
                                  {'Enabled'}
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M15.5 7.83333H10.8333V3.16667L4.5 12.0315H9.16667V16.8333L15.5 7.83333Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Edge caching'}
                                  </span>
                                </div>
                                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[13px]/5 whitespace-nowrap text-success">
                                  <span className="size-2 shrink-0 rounded-full bg-[#29a383]"></span>
                                  {'Enabled'}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                            <div className="flex items-center gap-2 px-3 py-2">
                              <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                className="size-5 shrink-0 text-weak"
                              >
                                <path
                                  d="M9.99967 16.1667C13.4054 16.1667 16.1663 13.4058 16.1663 10C16.1663 6.59429 13.4054 3.83337 9.99967 3.83337M9.99967 16.1667C6.59392 16.1667 3.83301 13.4058 3.83301 10C3.83301 6.59429 6.59392 3.83337 9.99967 3.83337M9.99967 16.1667C8.43487 16.1667 7.16634 13.4058 7.16634 10C7.16634 6.59429 8.43487 3.83337 9.99967 3.83337M9.99967 16.1667C11.5645 16.1667 12.833 13.4058 12.833 10C12.833 6.59429 11.5645 3.83337 9.99967 3.83337M15.9997 10H3.99967"
                                  stroke="currentColor"
                                  strokeWidth="1.25"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                ></path>
                              </svg>
                              <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                                {'Domains'}
                              </span>
                            </div>
                            <div className="flex flex-col border-t border-weaker p-3 gap-1">
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path
                                      d="M9.99967 16.1667C13.4054 16.1667 16.1663 13.4058 16.1663 10C16.1663 6.59429 13.4054 3.83337 9.99967 3.83337M9.99967 16.1667C6.59392 16.1667 3.83301 13.4058 3.83301 10C3.83301 6.59429 6.59392 3.83337 9.99967 3.83337M9.99967 16.1667C8.43487 16.1667 7.16634 13.4058 7.16634 10C7.16634 6.59429 8.43487 3.83337 9.99967 3.83337M9.99967 16.1667C11.5645 16.1667 12.833 13.4058 12.833 10C12.833 6.59429 11.5645 3.83337 9.99967 3.83337M15.9997 10H3.99967"
                                      stroke="currentColor"
                                      strokeWidth="1.25"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    ></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Cloud domain'}
                                  </span>
                                </div>
                                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[13px]/5 whitespace-nowrap text-success">
                                  <span className="size-2 shrink-0 rounded-full bg-[#29a383]"></span>
                                  {'Enabled'}
                                </span>
                              </div>
                              <span className="pl-7 text-[13px]/5 text-default">
                                {'latterly.laravel.cloud'}
                              </span>
                            </div>
                          </div>
                          <div className="absolute top-[58px] -right-[50px] z-10 h-[1.5px] w-[66px] bg-slate-light-alpha-5"></div>
                          <div className="absolute top-[58px] -right-[17px] z-10 h-[145px] w-[33px] rounded-br-lg border-r-[1.5px] border-b-[1.5px] border-slate-light-alpha-5"></div>
                        </div>
                        <div className="relative flex flex-1 flex-col gap-2 rounded-xl bg-[#d0d1d2]/20 p-4">
                          <div className="flex h-4 items-center justify-between">
                            <span className="text-[13px]/5 text-default">
                              {'US East (Ohio)'}
                            </span>
                          </div>
                          <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                            <div className="flex items-center gap-2 px-3 py-2">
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
                              <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                                {'App cluster'}
                              </span>
                            </div>
                            <div className="flex flex-col gap-2 border-t border-weaker p-3">
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Compute'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'Flex'}
                                  <span className="text-weak">
                                    {' 1 GiB RAM'}
                                  </span>
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M12 4.6234C11.2803 4.32896 10.4924 4.16667 9.66667 4.16667C6.26091 4.16667 3.5 6.92758 3.5 10.3333C3.5 13.7391 6.26091 16.5 9.66667 16.5C13.0724 16.5 15.8333 13.7391 15.8333 10.3333C15.8333 9.7558 15.7539 9.1968 15.6055 8.66667M9.66667 7.5V10.3333L11.3333 12M14.1667 3.5H16.5L14.1667 6.5H16.5"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Sleep after'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'5m'}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="absolute top-[58px] -right-[50px] z-10 h-[1.5px] w-[66px] bg-slate-light-alpha-5"></div>
                        </div>
                        <div className="relative flex flex-1 flex-col gap-2 rounded-xl bg-[#d0d1d2]/20 p-4">
                          <div className="flex h-4 items-center justify-between">
                            <span className="text-[13px]/5 text-default">
                              {'US East (Ohio)'}
                            </span>
                          </div>
                          <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                            <div className="flex items-center gap-2 px-3 py-2">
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
                              <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                                {'Database'}
                              </span>
                              <span className="text-[13px]/5 whitespace-nowrap text-default">
                                {'latterly'}
                              </span>
                            </div>
                            <div className="flex flex-col gap-2 border-t border-weaker p-3">
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M8.5 4.5V15.5M4.5 8.5H15.5M4.5 6.63333C4.5 5.88659 4.5 5.51323 4.64533 5.22801C4.77315 4.97713 4.97713 4.77315 5.22801 4.64533C5.51323 4.5 5.88659 4.5 6.63333 4.5H13.3667C14.1134 4.5 14.4868 4.5 14.772 4.64533C15.0229 4.77315 15.2269 4.97713 15.3547 5.22801C15.5 5.51323 15.5 5.88659 15.5 6.63333V13.3667C15.5 14.1134 15.5 14.4868 15.3547 14.772C15.2269 15.0229 15.0229 15.2269 14.772 15.3547C14.4868 15.5 14.1134 15.5 13.3667 15.5H6.63333C5.88659 15.5 5.51323 15.5 5.22801 15.3547C4.97713 15.2269 4.77315 15.0229 4.64533 14.772C4.5 14.4868 4.5 14.1134 4.5 13.3667V6.63333Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Type'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'MySQL'}
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M4.66667 6V4.66667H10M10 4.66667H15.3333V6M10 4.66667V15.3333M10 15.3333H8.66667M10 15.3333H11.3333"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Database'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'production'}
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Compute'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'Flex'}
                                  <span className="text-weak">
                                    {' 1 GiB RAM'}
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      <span className="text-base/6 font-medium text-strong">
                        {'Latest deployments'}
                      </span>
                      <div className="overflow-hidden rounded-lg bg-white p-1 shadow-xs-with-border">
                        <div className="flex items-start gap-2 p-1">
                          <div className="flex items-center p-2">
                            <svg
                              className="size-5 shrink-0 rounded-full shadow-xs"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 22 22"
                              aria-hidden="true"
                            >
                              <circle
                                cx="11"
                                cy="11"
                                r="10"
                                fill="#fff"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="10.5"
                                stroke="#012139"
                                strokeOpacity="0.13"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="8"
                                fill="#04CDA3"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="7.5"
                                stroke="#008764"
                                strokeOpacity="0.851"
                              ></circle>
                              <path
                                d="M8.5 11.546L10.039 13L13.5 9"
                                stroke="#fff"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </div>
                          <div className="flex w-[77px] items-center p-2 text-sm/5 font-medium text-strong">
                            {'8093266'}
                          </div>
                          <div className="flex min-w-0 flex-1 items-center gap-2 px-14 py-2">
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="size-4 shrink-0 text-slate-light-alpha-9"
                            >
                              <path
                                d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8M11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8M11 8H14M5 8H2"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                            <span className="truncate text-[13px]/5 text-default">
                              {'Initial commit by Stealth Cloud'}
                            </span>
                          </div>
                          <div className="flex w-[380px] items-center justify-end gap-1 p-2 text-[13px]/5 whitespace-nowrap text-default">
                            {'Deployed from'}
                            <span className="flex h-4 items-center rounded border border-weaker bg-slate-light-2 px-1 font-mono text-[13px]/[14px]">
                              {'main'}
                            </span>
                            {'14 mins ago by'}
                            <span className="text-strong">
                              {'Taylor Otwell'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 p-1">
                          <div className="flex items-center p-2">
                            <svg
                              className="size-5 shrink-0 rounded-full shadow-xs"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 22 22"
                              aria-hidden="true"
                            >
                              <circle
                                cx="11"
                                cy="11"
                                r="10"
                                fill="#fff"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="10.5"
                                stroke="#012139"
                                strokeOpacity="0.13"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="8"
                                fill="#fff"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="7.5"
                                stroke="#001A33"
                                strokeOpacity="0.16"
                              ></circle>
                              <path
                                d="M13 9L9 13M13 13L9 9"
                                stroke="#00111E"
                                strokeOpacity="0.47"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                          </div>
                          <div className="flex w-[77px] items-center p-2 text-sm/5 font-medium text-strong">
                            {'3470c55'}
                          </div>
                          <div className="flex min-w-0 flex-1 items-center gap-2 px-14 py-2">
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="size-4 shrink-0 text-slate-light-alpha-9"
                            >
                              <path
                                d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8M11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8M11 8H14M5 8H2"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                            <span className="truncate text-[13px]/5 text-default">
                              {'Update'}
                            </span>
                          </div>
                          <div className="flex w-[380px] items-center justify-end gap-1 p-2 text-[13px]/5 whitespace-nowrap text-default">
                            {'Cancelled deploy from'}
                            <span className="flex h-4 items-center rounded border border-weaker bg-slate-light-2 px-1 font-mono text-[13px]/[14px]">
                              {'main'}
                            </span>
                            {'2 hours ago by'}
                            <span className="text-strong">
                              {'Tiago Alexandrino'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 p-1">
                          <div className="flex items-center p-2">
                            <svg
                              className="size-5 shrink-0 rounded-full shadow-xs"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 22 22"
                              aria-hidden="true"
                            >
                              <circle
                                cx="11"
                                cy="11"
                                r="10"
                                fill="#fff"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="10.5"
                                stroke="#012139"
                                strokeOpacity="0.13"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="8"
                                fill="#E54666"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="7.5"
                                stroke="#D2002C"
                                strokeOpacity="0.769"
                              ></circle>
                              <path
                                d="M13 9L9 13M13 13L9 9"
                                stroke="#fff"
                                strokeOpacity="1"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                          </div>
                          <div className="flex w-[77px] items-center p-2 text-sm/5 font-medium text-strong">
                            {'98d8ac4'}
                          </div>
                          <div className="flex min-w-0 flex-1 items-center gap-2 px-14 py-2">
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="size-4 shrink-0 text-slate-light-alpha-9"
                            >
                              <path
                                d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8M11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8M11 8H14M5 8H2"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                            <span className="truncate text-[13px]/5 text-default">
                              {'Added user authentication with Stealth Breeze'}
                            </span>
                          </div>
                          <div className="flex w-[380px] items-center justify-end gap-1 p-2 text-[13px]/5 whitespace-nowrap text-default">
                            {'Failed deploy from'}
                            <span className="flex h-4 items-center rounded border border-weaker bg-slate-light-2 px-1 font-mono text-[13px]/[14px]">
                              {'main'}
                            </span>
                            {'8 mins ago by'}
                            <span className="text-strong">
                              {'Taylor Otwell'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="flex flex-col items-center px-6 pt-5 pb-20">
                <div className="flex w-full flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-black/5 bg-slate-light-3">
                        <img
                          alt=""
                          className="object-cover object-center"
                          src="/images/cloud/home/latterly-logo.png"
                        />
                      </div>
                      <div className="flex items-center gap-2 text-xl/6 font-medium whitespace-nowrap">
                        <span className="text-strong">{'latterly'}</span>
                        <span className="text-weak">{'·'}</span>
                        <span className="text-default">{'production'}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-blue-700 bg-cloud bg-clip-padding text-white after:absolute after:inset-0 after:rounded-[calc(var(--radius-md)-1px)] after:shadow-[inset_0_1px_rgba(255,255,255,0.15)]">
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                        <span className="relative flex shrink-0 items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-[18px]"
                          >
                            <path
                              d="M6.66667 15.4167H5.625C3.55393 15.4167 1.875 13.7377 1.875 11.6667C1.875 9.7002 3.38799 8.08706 5.31379 7.92892C5.75902 5.66582 7.75362 3.95833 10.1477 3.95833C12.8688 3.95833 15.0748 6.16437 15.0748 8.88542C15.0748 9.00546 15.0705 9.12449 15.0621 9.24232C16.5426 9.5586 17.6529 10.8734 17.6529 12.4475C17.6529 14.0879 16.4472 15.4467 14.8763 15.4167"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                            <path
                              d="M10 17.5V10.4167M10 10.4167L7.91667 12.5M10 10.4167L12.0833 12.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            ></path>
                          </svg>
                        </span>
                        <span className="relative">{'Deploy'}</span>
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
                  </div>
                  <div className="flex flex-wrap items-start gap-6 text-[13px]/5 text-default">
                    <div className="flex items-center gap-2.5">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        className="size-4 shrink-0 text-slate-light-alpha-9"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M0 12.305C0 17.74 3.438 22.352 8.207 23.979C8.807 24.092 9.027 23.712 9.027 23.386C9.027 23.094 9.016 22.32 9.01 21.293C5.671 22.037 4.967 19.643 4.967 19.643C4.422 18.223 3.635 17.845 3.635 17.845C2.545 17.081 3.718 17.096 3.718 17.096C4.921 17.183 5.555 18.364 5.555 18.364C6.626 20.244 8.364 19.702 9.048 19.386C9.157 18.591 9.468 18.049 9.81 17.741C7.145 17.431 4.344 16.376 4.344 11.661C4.344 10.318 4.811 9.219 5.579 8.359C5.456 8.048 5.044 6.797 5.696 5.103C5.696 5.103 6.704 4.773 8.996 6.364C9.954 6.091 10.98 5.955 12.001 5.95C13.02 5.955 14.047 6.091 15.005 6.364C17.295 4.772 18.302 5.103 18.302 5.103C18.956 6.797 18.544 8.048 18.421 8.359C19.191 9.219 19.655 10.318 19.655 11.661C19.655 16.387 16.849 17.428 14.175 17.732C14.606 18.112 14.99 18.862 14.99 20.011C14.99 21.656 14.975 22.982 14.975 23.386C14.975 23.715 15.191 24.098 15.8 23.977C20.565 22.347 24 17.738 24 12.305C24 5.508 18.627 0 12 0C5.373 0 0 5.508 0 12.305Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      {'cosign/latterly'}
                    </div>
                    <div className="flex items-center gap-2">
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="size-5 shrink-0 text-slate-light-alpha-9"
                      >
                        <path
                          d="M9.99967 16.1667C13.4054 16.1667 16.1663 13.4058 16.1663 10C16.1663 6.59429 13.4054 3.83337 9.99967 3.83337M9.99967 16.1667C6.59392 16.1667 3.83301 13.4058 3.83301 10C3.83301 6.59429 6.59392 3.83337 9.99967 3.83337M9.99967 16.1667C8.43487 16.1667 7.16634 13.4058 7.16634 10C7.16634 6.59429 8.43487 3.83337 9.99967 3.83337M9.99967 16.1667C11.5645 16.1667 12.833 13.4058 12.833 10C12.833 6.59429 11.5645 3.83337 9.99967 3.83337M15.9997 10H3.99967"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                      {'latterly.laravel.cloud'}
                    </div>
                  </div>
                  <div className="flex flex-col gap-8">
                    <div className="relative h-[354px] overflow-hidden rounded-lg bg-slate-light-2 shadow-xs-with-border">
                      <div className="absolute inset-0">
                        <svg
                          className="pointer-events-none absolute inset-0 text-black/10"
                          width="100%"
                          height="100%"
                        >
                          <defs>
                            <pattern
                              id="dots-_r_e_"
                              x="-3"
                              y="-3"
                              width="16"
                              height="16"
                              patternUnits="userSpaceOnUse"
                            >
                              <rect
                                x="1"
                                y="1"
                                width="2"
                                height="2"
                                fill="currentColor"
                                rx="1"
                              ></rect>
                            </pattern>
                          </defs>
                          <rect
                            fill="url(#dots-_r_e_)"
                            width="100%"
                            height="100%"
                          ></rect>
                        </svg>
                      </div>
                      <div className="relative flex items-start gap-[34px] p-6">
                        <div className="relative flex flex-1 flex-col gap-2 rounded-xl bg-[#d0d1d2]/20 p-4">
                          <div className="flex h-4 items-center justify-between">
                            <span className="text-[13px]/5 text-default">
                              {'Network'}
                            </span>
                            <svg
                              viewBox="0 0 20 20"
                              fill="none"
                              aria-hidden="true"
                              className="size-5 shrink-0 text-[#011E32]/24"
                            >
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M10.0013 1.66797C5.39893 1.66797 1.66797 5.39893 1.66797 10.0013C1.66797 14.6037 5.39893 18.3346 10.0013 18.3346C14.6037 18.3346 18.3346 14.6037 18.3346 10.0013C18.3346 5.39893 14.6037 1.66797 10.0013 1.66797ZM8.33464 9.16797C8.33464 8.70773 8.70773 8.33464 9.16797 8.33464H10.0013C10.4615 8.33464 10.8346 8.70773 10.8346 9.16797V13.3346C10.8346 13.7949 10.4615 14.168 10.0013 14.168C9.54106 14.168 9.16797 13.7949 9.16797 13.3346V10.0013C8.70773 10.0013 8.33464 9.62821 8.33464 9.16797ZM10.0013 5.83464C9.54106 5.83464 9.16797 6.20773 9.16797 6.66797C9.16797 7.12821 9.54106 7.5013 10.0013 7.5013C10.4615 7.5013 10.8346 7.12821 10.8346 6.66797C10.8346 6.20773 10.4615 5.83464 10.0013 5.83464Z"
                                fill="currentColor"
                              ></path>
                            </svg>
                          </div>
                          <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                            <div className="flex items-center gap-2 px-3 py-2">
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
                                <path d="M8.0301 5.08108C6.68891 5.61868 5.61868 6.68891 5.08108 8.0301M11.9699 5.08108C13.3111 5.61868 14.3813 6.68891 14.9189 8.0301M14.9189 11.9699C14.3813 13.3111 13.3111 14.3813 11.9699 14.9189M5.08108 11.9699C5.61868 13.3111 6.68891 14.3813 8.0301 14.9189M3 9.05405V10.9459C3 11.3639 3.33881 11.7027 3.75676 11.7027H5.64865C6.06659 11.7027 6.40541 11.3639 6.40541 10.9459V9.05405C6.40541 8.63611 6.06659 8.2973 5.64865 8.2973H3.75676C3.33881 8.2973 3 8.63611 3 9.05405ZM13.5946 9.05405V10.9459C13.5946 11.3639 13.9334 11.7027 14.3514 11.7027H16.2432C16.6612 11.7027 17 11.3639 17 10.9459V9.05405C17 8.63611 16.6612 8.2973 16.2432 8.2973H14.3514C13.9334 8.2973 13.5946 8.63611 13.5946 9.05405ZM9.05405 6.40541H10.9459C11.3639 6.40541 11.7027 6.06659 11.7027 5.64865V3.75676C11.7027 3.33881 11.3639 3 10.9459 3H9.05405C8.63611 3 8.2973 3.33881 8.2973 3.75676V5.64865C8.2973 6.06659 8.63611 6.40541 9.05405 6.40541ZM9.05405 17H10.9459C11.3639 17 11.7027 16.6612 11.7027 16.2432V14.3514C11.7027 13.9334 11.3639 13.5946 10.9459 13.5946H9.05405C8.63611 13.5946 8.2973 13.9334 8.2973 14.3514V16.2432C8.2973 16.6612 8.63611 17 9.05405 17Z"></path>
                              </svg>
                              <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                                {'Edge network'}
                              </span>
                            </div>
                            <div className="flex flex-col gap-2 border-t border-weaker p-3">
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M8.16667 9.61403L9.33333 10.7807L11.8333 8.2807M10 3.7807L15.5 5.61403V9.8889C15.5 13.2039 12.6667 14.7807 10 16.2193C7.33333 14.7807 4.5 13.2039 4.5 9.8889V5.61403L10 3.7807Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'DDoS protection'}
                                  </span>
                                </div>
                                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[13px]/5 whitespace-nowrap text-success">
                                  <span className="size-2 shrink-0 rounded-full bg-[#29a383]"></span>
                                  {'Active'}
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M7 5L8.19899 6.99832L10 10L11.801 6.99832L13 5M11.801 6.99832C12.8189 7.61041 13.5 8.72567 13.5 10C13.5 11.933 11.933 13.5 10 13.5C8.06701 13.5 6.5 11.933 6.5 10C6.5 8.72567 7.18103 7.61041 8.19899 6.99832M10.5 10C10.5 10.2761 10.2761 10.5 10 10.5C9.72387 10.5 9.5 10.2761 9.5 10C9.5 9.72387 9.72387 9.5 10 9.5C10.2761 9.5 10.5 9.72387 10.5 10ZM16.1667 10C16.1667 13.4057 13.4057 16.1667 10 16.1667C6.59425 16.1667 3.83333 13.4057 3.83333 10C3.83333 6.59425 6.59425 3.83333 10 3.83333C13.4057 3.83333 16.1667 6.59425 16.1667 10Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'CDN'}
                                  </span>
                                </div>
                                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[13px]/5 whitespace-nowrap text-success">
                                  <span className="size-2 shrink-0 rounded-full bg-[#29a383]"></span>
                                  {'Enabled'}
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M15.5 7.83333H10.8333V3.16667L4.5 12.0315H9.16667V16.8333L15.5 7.83333Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Edge caching'}
                                  </span>
                                </div>
                                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[13px]/5 whitespace-nowrap text-success">
                                  <span className="size-2 shrink-0 rounded-full bg-[#29a383]"></span>
                                  {'Enabled'}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                            <div className="flex items-center gap-2 px-3 py-2">
                              <svg
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                className="size-5 shrink-0 text-weak"
                              >
                                <path
                                  d="M9.99967 16.1667C13.4054 16.1667 16.1663 13.4058 16.1663 10C16.1663 6.59429 13.4054 3.83337 9.99967 3.83337M9.99967 16.1667C6.59392 16.1667 3.83301 13.4058 3.83301 10C3.83301 6.59429 6.59392 3.83337 9.99967 3.83337M9.99967 16.1667C8.43487 16.1667 7.16634 13.4058 7.16634 10C7.16634 6.59429 8.43487 3.83337 9.99967 3.83337M9.99967 16.1667C11.5645 16.1667 12.833 13.4058 12.833 10C12.833 6.59429 11.5645 3.83337 9.99967 3.83337M15.9997 10H3.99967"
                                  stroke="currentColor"
                                  strokeWidth="1.25"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                ></path>
                              </svg>
                              <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                                {'Domains'}
                              </span>
                            </div>
                            <div className="flex flex-col border-t border-weaker p-3 gap-1">
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path
                                      d="M9.99967 16.1667C13.4054 16.1667 16.1663 13.4058 16.1663 10C16.1663 6.59429 13.4054 3.83337 9.99967 3.83337M9.99967 16.1667C6.59392 16.1667 3.83301 13.4058 3.83301 10C3.83301 6.59429 6.59392 3.83337 9.99967 3.83337M9.99967 16.1667C8.43487 16.1667 7.16634 13.4058 7.16634 10C7.16634 6.59429 8.43487 3.83337 9.99967 3.83337M9.99967 16.1667C11.5645 16.1667 12.833 13.4058 12.833 10C12.833 6.59429 11.5645 3.83337 9.99967 3.83337M15.9997 10H3.99967"
                                      stroke="currentColor"
                                      strokeWidth="1.25"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    ></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Cloud domain'}
                                  </span>
                                </div>
                                <span className="flex w-16 shrink-0 items-center gap-1.5 text-[13px]/5 whitespace-nowrap text-success">
                                  <span className="size-2 shrink-0 rounded-full bg-[#29a383]"></span>
                                  {'Enabled'}
                                </span>
                              </div>
                              <span className="pl-7 text-[13px]/5 text-default">
                                {'latterly.laravel.cloud'}
                              </span>
                            </div>
                          </div>
                          <div className="absolute top-[58px] -right-[50px] z-10 h-[1.5px] w-[66px] bg-slate-light-alpha-5"></div>
                          <div className="absolute top-[58px] -right-[17px] z-10 h-[145px] w-[33px] rounded-br-lg border-r-[1.5px] border-b-[1.5px] border-slate-light-alpha-5"></div>
                        </div>
                        <div className="relative flex flex-1 flex-col gap-2 rounded-xl bg-[#d0d1d2]/20 p-4">
                          <div className="flex h-4 items-center justify-between">
                            <span className="text-[13px]/5 text-default">
                              {'US East (Ohio)'}
                            </span>
                          </div>
                          <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                            <div className="flex items-center gap-2 px-3 py-2">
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
                              <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                                {'App cluster'}
                              </span>
                            </div>
                            <div className="flex flex-col gap-2 border-t border-weaker p-3">
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Compute'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'Flex'}
                                  <span className="text-weak">
                                    {' 1 GiB RAM'}
                                  </span>
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M12 4.6234C11.2803 4.32896 10.4924 4.16667 9.66667 4.16667C6.26091 4.16667 3.5 6.92758 3.5 10.3333C3.5 13.7391 6.26091 16.5 9.66667 16.5C13.0724 16.5 15.8333 13.7391 15.8333 10.3333C15.8333 9.7558 15.7539 9.1968 15.6055 8.66667M9.66667 7.5V10.3333L11.3333 12M14.1667 3.5H16.5L14.1667 6.5H16.5"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Sleep after'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'5m'}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="absolute top-[58px] -right-[50px] z-10 h-[1.5px] w-[66px] bg-slate-light-alpha-5"></div>
                        </div>
                        <div className="relative flex flex-1 flex-col gap-2 rounded-xl bg-[#d0d1d2]/20 p-4">
                          <div className="flex h-4 items-center justify-between">
                            <span className="text-[13px]/5 text-default">
                              {'US East (Ohio)'}
                            </span>
                          </div>
                          <div className="overflow-hidden rounded-lg bg-white shadow-xs-with-border">
                            <div className="flex items-center gap-2 px-3 py-2">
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
                              <span className="text-[13px]/5 font-medium whitespace-nowrap text-strong">
                                {'Database'}
                              </span>
                              <span className="text-[13px]/5 whitespace-nowrap text-default">
                                {'latterly'}
                              </span>
                            </div>
                            <div className="flex flex-col gap-2 border-t border-weaker p-3">
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M8.5 4.5V15.5M4.5 8.5H15.5M4.5 6.63333C4.5 5.88659 4.5 5.51323 4.64533 5.22801C4.77315 4.97713 4.97713 4.77315 5.22801 4.64533C5.51323 4.5 5.88659 4.5 6.63333 4.5H13.3667C14.1134 4.5 14.4868 4.5 14.772 4.64533C15.0229 4.77315 15.2269 4.97713 15.3547 5.22801C15.5 5.51323 15.5 5.88659 15.5 6.63333V13.3667C15.5 14.1134 15.5 14.4868 15.3547 14.772C15.2269 15.0229 15.0229 15.2269 14.772 15.3547C14.4868 15.5 14.1134 15.5 13.3667 15.5H6.63333C5.88659 15.5 5.51323 15.5 5.22801 15.3547C4.97713 15.2269 4.77315 15.0229 4.64533 14.772C4.5 14.4868 4.5 14.1134 4.5 13.3667V6.63333Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Type'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'MySQL'}
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M4.66667 6V4.66667H10M10 4.66667H15.3333V6M10 4.66667V15.3333M10 15.3333H8.66667M10 15.3333H11.3333"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Database'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'production'}
                                </span>
                              </div>
                              <div className="flex h-5 items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <svg
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-[#011E32]/24"
                                  >
                                    <path d="M16.1667 10V6.5C16.1667 5.76362 15.5697 5.16667 14.8333 5.16667H5.16667C4.43029 5.16667 3.83333 5.76362 3.83333 6.5V10M16.1667 10H3.83333M16.1667 10V13.5C16.1667 14.2364 15.5697 14.8333 14.8333 14.8333H5.16667C4.43029 14.8333 3.83333 14.2364 3.83333 13.5V10M6.33333 8.08333C6.60947 8.08333 6.83333 7.85947 6.83333 7.58333C6.83333 7.30719 6.60947 7.08333 6.33333 7.08333C6.05719 7.08333 5.83333 7.30719 5.83333 7.58333C5.83333 7.85947 6.05719 8.08333 6.33333 8.08333ZM6.33333 12.9167C6.60947 12.9167 6.83333 12.6928 6.83333 12.4167C6.83333 12.1405 6.60947 11.9167 6.33333 11.9167C6.05719 11.9167 5.83333 12.1405 5.83333 12.4167C5.83333 12.6928 6.05719 12.9167 6.33333 12.9167Z"></path>
                                  </svg>
                                  <span className="text-[13px]/5 font-medium whitespace-nowrap text-weak">
                                    {'Compute'}
                                  </span>
                                </div>
                                <span className="truncate text-right text-[13px]/5 text-strong">
                                  {'Flex'}
                                  <span className="text-weak">
                                    {' 1 GiB RAM'}
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      <span className="text-base/6 font-medium text-strong">
                        {'Latest deployments'}
                      </span>
                      <div className="overflow-hidden rounded-lg bg-white p-1 shadow-xs-with-border">
                        <div className="flex items-start gap-2 p-1">
                          <div className="flex items-center p-2">
                            <svg
                              className="size-5 shrink-0 rounded-full shadow-xs"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 22 22"
                              aria-hidden="true"
                            >
                              <circle
                                cx="11"
                                cy="11"
                                r="10"
                                fill="#fff"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="10.5"
                                stroke="#012139"
                                strokeOpacity="0.13"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="8"
                                fill="#04CDA3"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="7.5"
                                stroke="#008764"
                                strokeOpacity="0.851"
                              ></circle>
                              <path
                                d="M8.5 11.546L10.039 13L13.5 9"
                                stroke="#fff"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              ></path>
                            </svg>
                          </div>
                          <div className="flex w-[77px] items-center p-2 text-sm/5 font-medium text-strong">
                            {'8093266'}
                          </div>
                          <div className="flex min-w-0 flex-1 items-center gap-2 px-14 py-2">
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="size-4 shrink-0 text-slate-light-alpha-9"
                            >
                              <path
                                d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8M11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8M11 8H14M5 8H2"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                            <span className="truncate text-[13px]/5 text-default">
                              {'Initial commit by Stealth Cloud'}
                            </span>
                          </div>
                          <div className="flex w-[380px] items-center justify-end gap-1 p-2 text-[13px]/5 whitespace-nowrap text-default">
                            {'Deployed from'}
                            <span className="flex h-4 items-center rounded border border-weaker bg-slate-light-2 px-1 font-mono text-[13px]/[14px]">
                              {'main'}
                            </span>
                            {'14 mins ago by'}
                            <span className="text-strong">
                              {'Taylor Otwell'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 p-1">
                          <div className="flex items-center p-2">
                            <svg
                              className="size-5 shrink-0 rounded-full shadow-xs"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 22 22"
                              aria-hidden="true"
                            >
                              <circle
                                cx="11"
                                cy="11"
                                r="10"
                                fill="#fff"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="10.5"
                                stroke="#012139"
                                strokeOpacity="0.13"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="8"
                                fill="#fff"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="7.5"
                                stroke="#001A33"
                                strokeOpacity="0.16"
                              ></circle>
                              <path
                                d="M13 9L9 13M13 13L9 9"
                                stroke="#00111E"
                                strokeOpacity="0.47"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                          </div>
                          <div className="flex w-[77px] items-center p-2 text-sm/5 font-medium text-strong">
                            {'3470c55'}
                          </div>
                          <div className="flex min-w-0 flex-1 items-center gap-2 px-14 py-2">
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="size-4 shrink-0 text-slate-light-alpha-9"
                            >
                              <path
                                d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8M11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8M11 8H14M5 8H2"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                            <span className="truncate text-[13px]/5 text-default">
                              {'Update'}
                            </span>
                          </div>
                          <div className="flex w-[380px] items-center justify-end gap-1 p-2 text-[13px]/5 whitespace-nowrap text-default">
                            {'Cancelled deploy from'}
                            <span className="flex h-4 items-center rounded border border-weaker bg-slate-light-2 px-1 font-mono text-[13px]/[14px]">
                              {'main'}
                            </span>
                            {'2 hours ago by'}
                            <span className="text-strong">
                              {'Tiago Alexandrino'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-start gap-2 p-1">
                          <div className="flex items-center p-2">
                            <svg
                              className="size-5 shrink-0 rounded-full shadow-xs"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 22 22"
                              aria-hidden="true"
                            >
                              <circle
                                cx="11"
                                cy="11"
                                r="10"
                                fill="#fff"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="10.5"
                                stroke="#012139"
                                strokeOpacity="0.13"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="8"
                                fill="#E54666"
                              ></circle>
                              <circle
                                cx="11"
                                cy="11"
                                r="7.5"
                                stroke="#D2002C"
                                strokeOpacity="0.769"
                              ></circle>
                              <path
                                d="M13 9L9 13M13 13L9 9"
                                stroke="#fff"
                                strokeOpacity="1"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                          </div>
                          <div className="flex w-[77px] items-center p-2 text-sm/5 font-medium text-strong">
                            {'98d8ac4'}
                          </div>
                          <div className="flex min-w-0 flex-1 items-center gap-2 px-14 py-2">
                            <svg
                              viewBox="0 0 16 16"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="size-4 shrink-0 text-slate-light-alpha-9"
                            >
                              <path
                                d="M11 8C11 9.65685 9.65685 11 8 11C6.34315 11 5 9.65685 5 8M11 8C11 6.34315 9.65685 5 8 5C6.34315 5 5 6.34315 5 8M11 8H14M5 8H2"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                              ></path>
                            </svg>
                            <span className="truncate text-[13px]/5 text-default">
                              {'Added user authentication with Stealth Breeze'}
                            </span>
                          </div>
                          <div className="flex w-[380px] items-center justify-end gap-1 p-2 text-[13px]/5 whitespace-nowrap text-default">
                            {'Failed deploy from'}
                            <span className="flex h-4 items-center rounded border border-weaker bg-slate-light-2 px-1 font-mono text-[13px]/[14px]">
                              {'main'}
                            </span>
                            {'8 mins ago by'}
                            <span className="text-strong">
                              {'Taylor Otwell'}
                            </span>
                          </div>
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
function RunFrame1() {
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
                  <PanelNav
                    active="nav-monitoring"
                    indicator="transform"
                    hover
                  />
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
                                {'57%'}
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
                                id="_r_k_"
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
                              fill="url(#_r_k_)"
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
                                d="M0.00,60.00 L0.83,61.70 L1.67,56.80 L2.50,57.83 L3.33,53.15 L4.17,53.28 L5.00,48.92 L5.83,52.94 L6.67,51.36 L7.50,48.69 L8.33,47.21 L9.17,43.65 L10.00,47.68 L10.83,45.07 L11.67,43.04 L12.50,49.15 L13.33,53.52 L14.17,51.59 L15.00,55.44 L15.83,53.57 L16.67,58.12 L17.50,62.99 L18.33,63.78 L19.17,67.99 L20.00,69.56 L20.83,73.53 L21.67,74.31 L22.50,68.27 L23.33,62.66 L24.17,58.06 L25.00,55.41 L25.83,54.51 L26.67,58.94 L27.50,54.69 L28.33,57.37 L29.17,61.00 L30.00,63.70 L30.83,67.64 L31.67,62.34 L32.50,60.65 L33.33,59.80 L34.17,60.09 L35.00,57.54 L35.83,56.29 L36.67,58.29 L37.50,58.54 L38.33,62.68 L39.17,66.35 L40.00,67.74 L40.83,64.82 L41.67,66.94 L42.50,61.49 L43.33,63.53 L44.17,58.23 L45.00,59.22 L45.83,63.93 L46.67,65.30 L47.50,68.62 L48.33,70.12 L49.17,65.65 L50.00,64.78 L50.83,60.57 L51.67,65.08 L52.50,65.50 L53.33,66.90 L54.17,70.79 L55.00,71.64 L55.83,75.19 L56.67,69.41 L57.50,72.25 L58.33,67.42 L59.17,70.64 L60.00,68.61 L60.83,70.83 L61.67,69.28 L62.50,72.30 L63.33,76.09 L64.17,73.94 L65.00,70.46 L65.83,71.81 L66.67,73.04 L67.50,76.15 L68.33,78.29 L69.17,78.78 L70.00,76.22 L70.83,79.56 L71.67,75.51 L72.50,75.43 L73.33,77.12 L74.17,75.52 L75.00,74.08 L75.83,68.52 L76.67,63.94 L77.50,62.74 L78.33,58.61 L79.17,62.52 L80.00,62.74 L80.83,63.41 L81.67,65.94 L82.50,69.01 L83.33,65.00 L84.17,63.29 L85.00,60.40 L85.83,57.92 L86.67,58.79 L87.50,60.01 L88.33,59.50 L89.17,57.21 L90.00,57.80 L90.83,61.18 L91.67,58.17 L92.50,54.82 L93.33,57.07 L94.17,56.27 L95.00,52.69 L95.83,54.31 L96.67,55.81 L97.50,52.07 L98.33,48.56 L99.17,54.34 L100.00,50.54 L100.83,53.71"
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
                                {'57%'}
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
                                id="_r_l_"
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
                              fill="url(#_r_l_)"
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
                                d="M0.00,60.00 L0.83,56.98 L1.67,57.09 L2.50,61.73 L3.33,64.97 L4.17,62.31 L5.00,61.61 L5.83,66.09 L6.67,66.52 L7.50,68.99 L8.33,66.91 L9.17,63.80 L10.00,58.91 L10.83,61.79 L11.67,60.79 L12.50,64.66 L13.33,64.39 L14.17,63.03 L15.00,63.26 L15.83,63.64 L16.67,66.57 L17.50,63.33 L18.33,67.02 L19.17,66.06 L20.00,61.51 L20.83,60.80 L21.67,62.55 L22.50,60.85 L23.33,57.53 L24.17,58.22 L25.00,56.40 L25.83,54.32 L26.67,59.50 L27.50,63.20 L28.33,62.23 L29.17,58.60 L30.00,56.17 L30.83,57.67 L31.67,57.18 L32.50,55.84 L33.33,55.90 L34.17,53.15 L35.00,55.36 L35.83,58.47 L36.67,58.92 L37.50,57.64 L38.33,53.05 L39.17,55.28 L40.00,57.34 L40.83,57.91 L41.67,57.13 L42.50,53.25 L43.33,53.84 L44.17,55.43 L45.00,50.98 L45.83,54.85 L46.67,55.45 L47.50,56.80 L48.33,53.04 L49.17,55.80 L50.00,60.38 L50.83,59.80 L51.67,56.26 L52.50,56.01 L53.33,52.08 L54.17,54.37 L55.00,52.97 L55.83,51.39 L56.67,51.12 L57.50,47.73 L58.33,51.78 L59.17,56.22 L60.00,52.92 L60.83,48.78 L61.67,47.51 L62.50,46.40 L63.33,52.36 L64.17,55.48 L65.00,55.21 L65.83,57.61 L66.67,55.23 L67.50,54.91 L68.33,50.89 L69.17,52.99 L70.00,50.53 L70.83,49.76 L71.67,52.72 L72.50,56.80 L73.33,53.35 L74.17,51.32 L75.00,52.51 L75.83,53.37 L76.67,49.12 L77.50,48.25 L78.33,48.67 L79.17,45.57 L80.00,42.50 L80.83,46.89 L81.67,50.72 L82.50,56.38 L83.33,52.86 L84.17,50.31 L85.00,50.78 L85.83,47.91 L86.67,49.59 L87.50,49.87 L88.33,54.23 L89.17,57.82 L90.00,61.32 L90.83,60.07 L91.67,55.55 L92.50,51.43 L93.33,51.74 L94.17,51.06 L95.00,56.29 L95.83,60.79 L96.67,61.46 L97.50,62.63 L98.33,58.20 L99.17,58.60 L100.00,63.31 L100.83,65.41"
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
                                id="_r_m_"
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
                              fill="url(#_r_m_)"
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
                                {'48%'}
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
                                id="_r_n_"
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
                              fill="url(#_r_n_)"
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
                                d="M0.00,60.00 L0.83,60.82 L1.67,58.54 L2.50,56.20 L3.33,58.98 L4.17,58.54 L5.00,56.51 L5.83,55.94 L6.67,56.82 L7.50,59.59 L8.33,58.19 L9.17,57.06 L10.00,55.94 L10.83,54.54 L11.67,55.28 L12.50,56.52 L13.33,58.53 L14.17,57.08 L15.00,56.26 L15.83,57.09 L16.67,56.60 L17.50,57.17 L18.33,56.83 L19.17,55.60 L20.00,58.28 L20.83,58.25 L21.67,58.92 L22.50,59.91 L23.33,58.21 L24.17,59.11 L25.00,60.90 L25.83,58.47 L26.67,59.03 L27.50,61.15 L28.33,60.59 L29.17,58.34 L30.00,59.58 L30.83,60.06 L31.67,61.87 L32.50,59.24 L33.33,58.55 L34.17,60.48 L35.00,59.14 L35.83,61.36 L36.67,63.48 L37.50,63.72 L38.33,61.48 L39.17,58.86 L40.00,60.95 L40.83,62.49 L41.67,61.80 L42.50,61.67 L43.33,59.57 L44.17,61.49 L45.00,61.06 L45.83,62.64 L46.67,61.12 L47.50,58.70 L48.33,60.90 L49.17,61.60 L50.00,60.78 L50.83,59.52 L51.67,60.69 L52.50,59.70 L53.33,60.73 L54.17,58.90 L55.00,59.17 L55.83,59.78 L56.67,59.82 L57.50,59.23 L58.33,61.38 L59.17,62.46 L60.00,60.57 L60.83,62.86 L61.67,64.45 L62.50,62.67 L63.33,60.89 L64.17,63.27 L65.00,60.68 L65.83,60.59 L66.67,62.62 L67.50,62.91 L68.33,61.88 L69.17,60.09 L70.00,62.08 L70.83,59.87 L71.67,61.11 L72.50,63.19 L73.33,61.49 L74.17,60.90 L75.00,60.68 L75.83,59.03 L76.67,57.13 L77.50,55.72 L78.33,53.87 L79.17,55.34 L80.00,56.10 L80.83,54.00 L81.67,53.96 L82.50,53.90 L83.33,52.02 L84.17,54.69 L85.00,56.33 L85.83,58.43 L86.67,58.66 L87.50,60.27 L88.33,59.81 L89.17,59.86 L90.00,58.20 L90.83,57.85 L91.67,59.71 L92.50,58.11 L93.33,57.50 L94.17,58.16 L95.00,57.25 L95.83,55.72 L96.67,55.19 L97.50,53.89 L98.33,54.88 L99.17,55.83 L100.00,58.27 L100.83,57.51"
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
                                {'65%'}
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
                                id="_r_o_"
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
                              fill="url(#_r_o_)"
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
                                d="M0.00,50.00 L0.83,52.57 L1.67,53.38 L2.50,51.26 L3.33,50.28 L4.17,51.26 L5.00,48.91 L5.83,45.52 L6.67,45.23 L7.50,47.06 L8.33,50.64 L9.17,48.76 L10.00,51.77 L10.83,52.77 L11.67,55.99 L12.50,54.38 L13.33,52.99 L14.17,54.92 L15.00,58.12 L15.83,61.19 L16.67,64.68 L17.50,62.04 L18.33,64.90 L19.17,61.18 L20.00,59.66 L20.83,58.88 L21.67,61.61 L22.50,64.53 L23.33,60.21 L24.17,54.94 L25.00,52.90 L25.83,49.06 L26.67,45.62 L27.50,49.00 L28.33,49.26 L29.17,47.49 L30.00,47.73 L30.83,49.22 L31.67,49.21 L32.50,46.04 L33.33,48.61 L34.17,50.81 L35.00,51.93 L35.83,47.46 L36.67,46.68 L37.50,46.87 L38.33,51.43 L39.17,49.35 L40.00,47.78 L40.83,49.43 L41.67,52.25 L42.50,49.00 L43.33,46.18 L44.17,50.89 L45.00,54.93 L45.83,58.16 L46.67,54.76 L47.50,50.24 L48.33,50.86 L49.17,50.80 L50.00,49.70 L50.83,53.96 L51.67,53.29 L52.50,56.65 L53.33,59.83 L54.17,60.20 L55.00,57.25 L55.83,58.59 L56.67,55.70 L57.50,52.32 L58.33,49.46 L59.17,46.65 L60.00,50.08 L60.83,45.96 L61.67,50.50 L62.50,48.53 L63.33,44.38 L64.17,45.19 L65.00,45.56 L65.83,49.64 L66.67,47.23 L67.50,51.18 L68.33,54.00 L69.17,49.23 L70.00,49.39 L70.83,45.12 L71.67,46.79 L72.50,44.40 L73.33,44.68 L74.17,44.02 L75.00,40.68 L75.83,37.62 L76.67,39.47 L77.50,36.99 L78.33,34.84 L79.17,36.24 L80.00,37.58 L80.83,42.30 L81.67,44.73 L82.50,47.86 L83.33,47.42 L84.17,49.34 L85.00,49.58 L85.83,50.40 L86.67,54.53 L87.50,53.72 L88.33,51.58 L89.17,49.19 L90.00,52.10 L90.83,50.09 L91.67,53.90 L92.50,50.49 L93.33,51.97 L94.17,48.36 L95.00,49.63 L95.83,49.10 L96.67,45.21 L97.50,49.20 L98.33,53.04 L99.17,54.14 L100.00,54.38 L100.83,55.26"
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
                                {'5.53 GB'}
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
                                id="_r_p_"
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
                              fill="url(#_r_p_)"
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
                                d="M0.00,47.00 L0.83,47.00 L1.67,47.00 L2.50,47.00 L3.33,47.00 L4.17,47.00 L5.00,47.00 L5.83,47.00 L6.67,47.00 L7.50,47.00 L8.33,47.00 L9.17,47.00 L10.00,47.00 L10.83,47.00 L11.67,47.00 L12.50,47.00 L13.33,47.00 L14.17,47.00 L15.00,47.00 L15.83,47.00 L16.67,47.00 L17.50,47.00 L18.33,47.00 L19.17,47.00 L20.00,45.31 L20.83,45.31 L21.67,45.31 L22.50,45.31 L23.33,45.31 L24.17,45.31 L25.00,45.31 L25.83,45.31 L26.67,45.31 L27.50,45.31 L28.33,45.31 L29.17,45.31 L30.00,45.31 L30.83,45.31 L31.67,45.31 L32.50,45.31 L33.33,45.31 L34.17,45.31 L35.00,45.31 L35.83,45.31 L36.67,45.31 L37.50,45.31 L38.33,45.31 L39.17,45.31 L40.00,45.92 L40.83,45.92 L41.67,45.92 L42.50,45.92 L43.33,45.92 L44.17,45.92 L45.00,45.92 L45.83,45.92 L46.67,45.92 L47.50,45.92 L48.33,45.92 L49.17,45.92 L50.00,45.92 L50.83,45.92 L51.67,45.92 L52.50,45.92 L53.33,45.92 L54.17,45.92 L55.00,45.92 L55.83,45.92 L56.67,45.92 L57.50,45.92 L58.33,45.92 L59.17,45.92 L60.00,48.48 L60.83,48.48 L61.67,48.48 L62.50,48.48 L63.33,48.48 L64.17,48.48 L65.00,48.48 L65.83,48.48 L66.67,48.48 L67.50,48.48 L68.33,48.48 L69.17,48.48 L70.00,48.48 L70.83,48.48 L71.67,48.48 L72.50,48.48 L73.33,48.48 L74.17,48.48 L75.00,48.48 L75.83,48.48 L76.67,48.48 L77.50,48.48 L78.33,48.48 L79.17,48.48 L80.00,46.82 L80.83,46.82 L81.67,46.82 L82.50,46.82 L83.33,46.82 L84.17,46.82 L85.00,46.82 L85.83,46.82 L86.67,46.82 L87.50,46.82 L88.33,46.82 L89.17,46.82 L90.00,46.82 L90.83,46.82 L91.67,46.82 L92.50,46.82 L93.33,46.82 L94.17,46.82 L95.00,46.82 L95.83,46.82 L96.67,46.82 L97.50,46.82 L98.33,46.82 L99.17,46.82 L100.00,44.66 L100.83,44.66"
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
function RunFrame2() {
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
                                {'57%'}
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
                                id="_r_k_"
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
                              fill="url(#_r_k_)"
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
                                  transform: 'translateX(-0.230556px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,61.70 L0.83,56.80 L1.67,57.83 L2.50,53.15 L3.33,53.28 L4.17,48.92 L5.00,52.94 L5.83,51.36 L6.67,48.69 L7.50,47.21 L8.33,43.65 L9.17,47.68 L10.00,45.07 L10.83,43.04 L11.67,49.15 L12.50,53.52 L13.33,51.59 L14.17,55.44 L15.00,53.57 L15.83,58.12 L16.67,62.99 L17.50,63.78 L18.33,67.99 L19.17,69.56 L20.00,73.53 L20.83,74.31 L21.67,68.27 L22.50,62.66 L23.33,58.06 L24.17,55.41 L25.00,54.51 L25.83,58.94 L26.67,54.69 L27.50,57.37 L28.33,61.00 L29.17,63.70 L30.00,67.64 L30.83,62.34 L31.67,60.65 L32.50,59.80 L33.33,60.09 L34.17,57.54 L35.00,56.29 L35.83,58.29 L36.67,58.54 L37.50,62.68 L38.33,66.35 L39.17,67.74 L40.00,64.82 L40.83,66.94 L41.67,61.49 L42.50,63.53 L43.33,58.23 L44.17,59.22 L45.00,63.93 L45.83,65.30 L46.67,68.62 L47.50,70.12 L48.33,65.65 L49.17,64.78 L50.00,60.57 L50.83,65.08 L51.67,65.50 L52.50,66.90 L53.33,70.79 L54.17,71.64 L55.00,75.19 L55.83,69.41 L56.67,72.25 L57.50,67.42 L58.33,70.64 L59.17,68.61 L60.00,70.83 L60.83,69.28 L61.67,72.30 L62.50,76.09 L63.33,73.94 L64.17,70.46 L65.00,71.81 L65.83,73.04 L66.67,76.15 L67.50,78.29 L68.33,78.78 L69.17,76.22 L70.00,79.56 L70.83,75.51 L71.67,75.43 L72.50,77.12 L73.33,75.52 L74.17,74.08 L75.00,68.52 L75.83,63.94 L76.67,62.74 L77.50,58.61 L78.33,62.52 L79.17,62.74 L80.00,63.41 L80.83,65.94 L81.67,69.01 L82.50,65.00 L83.33,63.29 L84.17,60.40 L85.00,57.92 L85.83,58.79 L86.67,60.01 L87.50,59.50 L88.33,57.21 L89.17,57.80 L90.00,61.18 L90.83,58.17 L91.67,54.82 L92.50,57.07 L93.33,56.27 L94.17,52.69 L95.00,54.31 L95.83,55.81 L96.67,52.07 L97.50,48.56 L98.33,54.34 L99.17,50.54 L100.00,53.71 L100.83,54.39"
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
                                {'57%'}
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
                                id="_r_l_"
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
                              fill="url(#_r_l_)"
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
                                  transform: 'translateX(-0.230556px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,56.98 L0.83,57.09 L1.67,61.73 L2.50,64.97 L3.33,62.31 L4.17,61.61 L5.00,66.09 L5.83,66.52 L6.67,68.99 L7.50,66.91 L8.33,63.80 L9.17,58.91 L10.00,61.79 L10.83,60.79 L11.67,64.66 L12.50,64.39 L13.33,63.03 L14.17,63.26 L15.00,63.64 L15.83,66.57 L16.67,63.33 L17.50,67.02 L18.33,66.06 L19.17,61.51 L20.00,60.80 L20.83,62.55 L21.67,60.85 L22.50,57.53 L23.33,58.22 L24.17,56.40 L25.00,54.32 L25.83,59.50 L26.67,63.20 L27.50,62.23 L28.33,58.60 L29.17,56.17 L30.00,57.67 L30.83,57.18 L31.67,55.84 L32.50,55.90 L33.33,53.15 L34.17,55.36 L35.00,58.47 L35.83,58.92 L36.67,57.64 L37.50,53.05 L38.33,55.28 L39.17,57.34 L40.00,57.91 L40.83,57.13 L41.67,53.25 L42.50,53.84 L43.33,55.43 L44.17,50.98 L45.00,54.85 L45.83,55.45 L46.67,56.80 L47.50,53.04 L48.33,55.80 L49.17,60.38 L50.00,59.80 L50.83,56.26 L51.67,56.01 L52.50,52.08 L53.33,54.37 L54.17,52.97 L55.00,51.39 L55.83,51.12 L56.67,47.73 L57.50,51.78 L58.33,56.22 L59.17,52.92 L60.00,48.78 L60.83,47.51 L61.67,46.40 L62.50,52.36 L63.33,55.48 L64.17,55.21 L65.00,57.61 L65.83,55.23 L66.67,54.91 L67.50,50.89 L68.33,52.99 L69.17,50.53 L70.00,49.76 L70.83,52.72 L71.67,56.80 L72.50,53.35 L73.33,51.32 L74.17,52.51 L75.00,53.37 L75.83,49.12 L76.67,48.25 L77.50,48.67 L78.33,45.57 L79.17,42.50 L80.00,46.89 L80.83,50.72 L81.67,56.38 L82.50,52.86 L83.33,50.31 L84.17,50.78 L85.00,47.91 L85.83,49.59 L86.67,49.87 L87.50,54.23 L88.33,57.82 L89.17,61.32 L90.00,60.07 L90.83,55.55 L91.67,51.43 L92.50,51.74 L93.33,51.06 L94.17,56.29 L95.00,60.79 L95.83,61.46 L96.67,62.63 L97.50,58.20 L98.33,58.60 L99.17,63.31 L100.00,65.41 L100.83,63.41"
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
                                id="_r_m_"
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
                              fill="url(#_r_m_)"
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
                                  transform: 'translateX(-0.230556px)',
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
                                {'48%'}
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
                                id="_r_n_"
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
                              fill="url(#_r_n_)"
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
                                  transform: 'translateX(-0.230556px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,60.82 L0.83,58.54 L1.67,56.20 L2.50,58.98 L3.33,58.54 L4.17,56.51 L5.00,55.94 L5.83,56.82 L6.67,59.59 L7.50,58.19 L8.33,57.06 L9.17,55.94 L10.00,54.54 L10.83,55.28 L11.67,56.52 L12.50,58.53 L13.33,57.08 L14.17,56.26 L15.00,57.09 L15.83,56.60 L16.67,57.17 L17.50,56.83 L18.33,55.60 L19.17,58.28 L20.00,58.25 L20.83,58.92 L21.67,59.91 L22.50,58.21 L23.33,59.11 L24.17,60.90 L25.00,58.47 L25.83,59.03 L26.67,61.15 L27.50,60.59 L28.33,58.34 L29.17,59.58 L30.00,60.06 L30.83,61.87 L31.67,59.24 L32.50,58.55 L33.33,60.48 L34.17,59.14 L35.00,61.36 L35.83,63.48 L36.67,63.72 L37.50,61.48 L38.33,58.86 L39.17,60.95 L40.00,62.49 L40.83,61.80 L41.67,61.67 L42.50,59.57 L43.33,61.49 L44.17,61.06 L45.00,62.64 L45.83,61.12 L46.67,58.70 L47.50,60.90 L48.33,61.60 L49.17,60.78 L50.00,59.52 L50.83,60.69 L51.67,59.70 L52.50,60.73 L53.33,58.90 L54.17,59.17 L55.00,59.78 L55.83,59.82 L56.67,59.23 L57.50,61.38 L58.33,62.46 L59.17,60.57 L60.00,62.86 L60.83,64.45 L61.67,62.67 L62.50,60.89 L63.33,63.27 L64.17,60.68 L65.00,60.59 L65.83,62.62 L66.67,62.91 L67.50,61.88 L68.33,60.09 L69.17,62.08 L70.00,59.87 L70.83,61.11 L71.67,63.19 L72.50,61.49 L73.33,60.90 L74.17,60.68 L75.00,59.03 L75.83,57.13 L76.67,55.72 L77.50,53.87 L78.33,55.34 L79.17,56.10 L80.00,54.00 L80.83,53.96 L81.67,53.90 L82.50,52.02 L83.33,54.69 L84.17,56.33 L85.00,58.43 L85.83,58.66 L86.67,60.27 L87.50,59.81 L88.33,59.86 L89.17,58.20 L90.00,57.85 L90.83,59.71 L91.67,58.11 L92.50,57.50 L93.33,58.16 L94.17,57.25 L95.00,55.72 L95.83,55.19 L96.67,53.89 L97.50,54.88 L98.33,55.83 L99.17,58.27 L100.00,57.51 L100.83,57.56"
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
                                {'65%'}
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
                                id="_r_o_"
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
                              fill="url(#_r_o_)"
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
                                  transform: 'translateX(-0.230556px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,52.57 L0.83,53.38 L1.67,51.26 L2.50,50.28 L3.33,51.26 L4.17,48.91 L5.00,45.52 L5.83,45.23 L6.67,47.06 L7.50,50.64 L8.33,48.76 L9.17,51.77 L10.00,52.77 L10.83,55.99 L11.67,54.38 L12.50,52.99 L13.33,54.92 L14.17,58.12 L15.00,61.19 L15.83,64.68 L16.67,62.04 L17.50,64.90 L18.33,61.18 L19.17,59.66 L20.00,58.88 L20.83,61.61 L21.67,64.53 L22.50,60.21 L23.33,54.94 L24.17,52.90 L25.00,49.06 L25.83,45.62 L26.67,49.00 L27.50,49.26 L28.33,47.49 L29.17,47.73 L30.00,49.22 L30.83,49.21 L31.67,46.04 L32.50,48.61 L33.33,50.81 L34.17,51.93 L35.00,47.46 L35.83,46.68 L36.67,46.87 L37.50,51.43 L38.33,49.35 L39.17,47.78 L40.00,49.43 L40.83,52.25 L41.67,49.00 L42.50,46.18 L43.33,50.89 L44.17,54.93 L45.00,58.16 L45.83,54.76 L46.67,50.24 L47.50,50.86 L48.33,50.80 L49.17,49.70 L50.00,53.96 L50.83,53.29 L51.67,56.65 L52.50,59.83 L53.33,60.20 L54.17,57.25 L55.00,58.59 L55.83,55.70 L56.67,52.32 L57.50,49.46 L58.33,46.65 L59.17,50.08 L60.00,45.96 L60.83,50.50 L61.67,48.53 L62.50,44.38 L63.33,45.19 L64.17,45.56 L65.00,49.64 L65.83,47.23 L66.67,51.18 L67.50,54.00 L68.33,49.23 L69.17,49.39 L70.00,45.12 L70.83,46.79 L71.67,44.40 L72.50,44.68 L73.33,44.02 L74.17,40.68 L75.00,37.62 L75.83,39.47 L76.67,36.99 L77.50,34.84 L78.33,36.24 L79.17,37.58 L80.00,42.30 L80.83,44.73 L81.67,47.86 L82.50,47.42 L83.33,49.34 L84.17,49.58 L85.00,50.40 L85.83,54.53 L86.67,53.72 L87.50,51.58 L88.33,49.19 L89.17,52.10 L90.00,50.09 L90.83,53.90 L91.67,50.49 L92.50,51.97 L93.33,48.36 L94.17,49.63 L95.00,49.10 L95.83,45.21 L96.67,49.20 L97.50,53.04 L98.33,54.14 L99.17,54.38 L100.00,55.26 L100.83,58.31"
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
                                {'5.53 GB'}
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
                                id="_r_p_"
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
                              fill="url(#_r_p_)"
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
                                  transform: 'translateX(-0.230556px)',
                                  transformOrigin: '50% 50%',
                                  transformBox: 'fill-box',
                                } as React.CSSProperties
                              }
                            >
                              <path
                                d="M0.00,47.00 L0.83,47.00 L1.67,47.00 L2.50,47.00 L3.33,47.00 L4.17,47.00 L5.00,47.00 L5.83,47.00 L6.67,47.00 L7.50,47.00 L8.33,47.00 L9.17,47.00 L10.00,47.00 L10.83,47.00 L11.67,47.00 L12.50,47.00 L13.33,47.00 L14.17,47.00 L15.00,47.00 L15.83,47.00 L16.67,47.00 L17.50,47.00 L18.33,47.00 L19.17,45.31 L20.00,45.31 L20.83,45.31 L21.67,45.31 L22.50,45.31 L23.33,45.31 L24.17,45.31 L25.00,45.31 L25.83,45.31 L26.67,45.31 L27.50,45.31 L28.33,45.31 L29.17,45.31 L30.00,45.31 L30.83,45.31 L31.67,45.31 L32.50,45.31 L33.33,45.31 L34.17,45.31 L35.00,45.31 L35.83,45.31 L36.67,45.31 L37.50,45.31 L38.33,45.31 L39.17,45.92 L40.00,45.92 L40.83,45.92 L41.67,45.92 L42.50,45.92 L43.33,45.92 L44.17,45.92 L45.00,45.92 L45.83,45.92 L46.67,45.92 L47.50,45.92 L48.33,45.92 L49.17,45.92 L50.00,45.92 L50.83,45.92 L51.67,45.92 L52.50,45.92 L53.33,45.92 L54.17,45.92 L55.00,45.92 L55.83,45.92 L56.67,45.92 L57.50,45.92 L58.33,45.92 L59.17,48.48 L60.00,48.48 L60.83,48.48 L61.67,48.48 L62.50,48.48 L63.33,48.48 L64.17,48.48 L65.00,48.48 L65.83,48.48 L66.67,48.48 L67.50,48.48 L68.33,48.48 L69.17,48.48 L70.00,48.48 L70.83,48.48 L71.67,48.48 L72.50,48.48 L73.33,48.48 L74.17,48.48 L75.00,48.48 L75.83,48.48 L76.67,48.48 L77.50,48.48 L78.33,48.48 L79.17,46.82 L80.00,46.82 L80.83,46.82 L81.67,46.82 L82.50,46.82 L83.33,46.82 L84.17,46.82 L85.00,46.82 L85.83,46.82 L86.67,46.82 L87.50,46.82 L88.33,46.82 L89.17,46.82 L90.00,46.82 L90.83,46.82 L91.67,46.82 L92.50,46.82 L93.33,46.82 L94.17,46.82 L95.00,46.82 L95.83,46.82 L96.67,46.82 L97.50,46.82 L98.33,46.82 L99.17,44.66 L100.00,44.66 L100.83,44.66"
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
export const RUN_FRAMES: Array<ComponentType> = [
  RunFrame0,
  RunFrame1,
  RunFrame2,
];
export const RUN_TIMES = [0, 2750, 3150];

export default RUN_FRAMES;
