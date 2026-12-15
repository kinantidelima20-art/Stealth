import type { ComponentType } from 'react';
import { PanelNav } from './PanelNav';
import { PanelTopBar } from './PanelTopBar';

function DeployFrame0() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="0"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
          <PanelTopBar envHidden />
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="relative h-full">
                <div className="flex flex-col items-center px-6 pt-12 transition-opacity duration-300 starting:opacity-0">
                  <div className="w-full max-w-[580px] text-sm">
                    <span className="text-xl font-medium text-strong">
                      {'Create a new application'}
                    </span>
                    <p className="mt-2 text-default">
                      {'Select a repository, or start with a template.'}
                    </p>
                    <div className="mt-6 flex gap-6 border-b border-slate-light-alpha-5">
                      <span className="-mb-px border-b-2 border-[#151718] pb-2.5 font-medium text-strong">
                        {'Import a repository'}
                      </span>
                      <span className="pb-2.5 text-default">
                        {'Use a template'}
                      </span>
                    </div>
                    <div className="relative mt-6 overflow-hidden rounded-lg border border-slate-light-alpha-6 bg-white p-4 shadow-xs">
                      <div className="absolute inset-0 bg-[radial-gradient(#012139_0.75px,transparent_0.75px)] mask-l-from-20% [background-size:8px_8px] opacity-[0.08]"></div>
                      <div className="relative">
                        <div className="flex -space-x-0.5">
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(255, 45, 32)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 50 52"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-3/5 w-3/5"
                            >
                              <path
                                d="M49.626 11.564a.8.8 0 0 1 .028.209v10.972a.8.8 0 0 1-.402.694l-9.209 5.302V39.25c0 .286-.152.55-.4.694L20.42 51.01c-.044.025-.092.041-.14.058-.018.006-.035.017-.054.022a.8.8 0 0 1-.41 0c-.022-.006-.042-.018-.063-.026-.044-.016-.09-.03-.132-.054L.402 39.944A.8.8 0 0 1 0 39.25V6.334q0-.108.028-.21c.006-.023.02-.044.028-.067.015-.042.029-.085.051-.124.015-.026.037-.047.055-.071q.033-.05.071-.093c.023-.023.053-.04.079-.06.029-.024.055-.05.088-.069h.001l9.61-5.533a.8.8 0 0 1 .8 0l9.61 5.533h.002q.046.032.088.068c.026.02.055.038.078.06.028.029.048.062.072.094.017.024.04.045.054.071.023.04.036.082.052.124.008.023.022.044.028.068a.8.8 0 0 1 .028.209v20.559l8.008-4.611v-10.51q0-.106.028-.208c.007-.024.02-.045.028-.068.016-.042.03-.085.052-.124.015-.026.037-.047.054-.071.024-.032.044-.065.072-.093.023-.023.052-.04.078-.06.03-.024.056-.05.088-.069h.001l9.611-5.533a.8.8 0 0 1 .8 0l9.61 5.533c.034.02.06.045.09.068.025.02.054.038.077.06.028.029.048.062.072.094.018.024.04.045.054.071.023.039.036.082.052.124.009.023.022.044.028.068m-1.574 10.718v-9.124l-3.363 1.936-4.646 2.675v9.124zm-9.61 16.505v-9.13l-4.57 2.61-13.05 7.448v9.216zM1.602 7.719v31.068L19.22 48.93v-9.214l-9.204-5.209-.003-.002-.004-.002c-.031-.018-.057-.044-.086-.066-.025-.02-.054-.036-.076-.058l-.002-.003c-.026-.025-.044-.056-.066-.084-.02-.027-.044-.05-.06-.078l-.001-.003c-.018-.03-.029-.066-.042-.1-.013-.03-.03-.058-.038-.09v-.001c-.01-.038-.012-.078-.016-.117-.004-.03-.012-.06-.012-.09V12.33L4.965 9.654zm8.81-5.994L2.405 6.334l8.005 4.609 8.006-4.61-8.006-4.608zm4.164 28.764 4.645-2.674V7.719l-3.363 1.936-4.646 2.675v20.096zM39.243 7.164l-8.006 4.609 8.006 4.609 8.005-4.61zm-.801 10.605-4.646-2.675-3.363-1.936v9.124l4.645 2.674 3.364 1.937zM20.02 38.33l11.743-6.704 5.87-3.35-8-4.606-9.211 5.303-8.395 4.833z"
                                fill="#fff"
                                fillRule="evenodd"
                                clipRule="evenodd"
                                stroke="#fff"
                                strokeWidth="0.5"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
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
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(0, 220, 130)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 61 40"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-3/5 w-3/5"
                            >
                              <path
                                d="M33.997 39.539h22.528c.715 0 1.418-.183 2.038-.53a4 4 0 0 0 1.492-1.447 3.86 3.86 0 0 0 .545-1.977 3.86 3.86 0 0 0-.547-1.977L44.923 8.19a4 4 0 0 0-1.49-1.447 4.2 4.2 0 0 0-2.038-.53c-.716 0-1.418.183-2.038.53a4 4 0 0 0-1.492 1.447l-3.868 6.504-7.563-12.718A4 4 0 0 0 24.942.53 4.2 4.2 0 0 0 22.904 0c-.716 0-1.419.183-2.039.53a4 4 0 0 0-1.492 1.446L.547 33.608A3.86 3.86 0 0 0 0 35.585c0 .694.188 1.376.545 1.977s.873 1.1 1.492 1.447c.62.347 1.323.53 2.038.53h14.141c5.603 0 9.735-2.387 12.578-7.044l6.902-11.596 3.698-6.205 11.096 18.64H37.695zm-16.011-6.212-9.869-.002L22.91 8.474l7.381 12.425-4.942 8.305c-1.888 3.022-4.033 4.123-7.363 4.123"
                                fill="#fff"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(0, 0, 0)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 100 100"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-3/5 w-3/5"
                            >
                              <path
                                d="M100 77.484c-3.637.926-5.887.04-7.906-2.992l-14.356-19.86-2.074-2.75L58.898 74.56c-1.918 2.73-3.925 3.918-7.5 2.949l21.47-28.817-19.99-26.03c3.438-.669 5.813-.329 7.923 2.75L75.69 45.52l15-20c1.922-2.73 3.989-3.766 7.438-2.762l-7.75 10.277-10.5 13.672c-1.25 1.563-1.078 2.629.07 4.14ZM.023 48.211l1.758-8.64c4.782-17.094 24.375-24.196 37.887-13.633 7.898 6.21 9.86 15 9.469 24.843H4.625C3.957 68.5 16.711 79.195 32.969 73.738c5.703-1.918 9.062-6.383 10.742-11.968.855-2.801 2.266-3.239 4.898-2.438-1.343 6.988-4.375 12.824-10.78 16.477-9.571 5.468-23.235 3.699-30.423-3.899-4.281-4.41-6.05-9.996-6.843-15.972-.125-.989-.375-1.93-.563-2.876q.024-2.425.023-4.851m4.684-1.188H44.93c-.262-12.812-8.239-21.914-19.14-21.992-11.97-.093-20.563 8.79-21.083 21.992m0 0"
                                fill="#fff"
                                stroke="#fff"
                                strokeWidth="0.5"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(56, 126, 184)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-1/2 w-1/2"
                            >
                              <path
                                d="m14.25.18.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
                                fill="#fff"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(204, 0, 0)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 122.88 75.42"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-2/3 w-2/3"
                            >
                              <path
                                d="M3.79 75.42h42.8S38.41 38.09 65.5 22.97c5.91-2.87 24.71-13.6 55.48 9.16.98-.81 1.9-1.46 1.9-1.46S94.71 2.55 63.34 5.69C47.52 7.1 28.12 21.46 16.74 40.42 5.54 59.08 3.84 74.92 3.79 75.41zm44.43-10.84c.11 2.87.38 5.2.65 6.83l6.5 2.33c-.49-2.11-.98-4.5-1.3-7.04zM8.94 49.3l-6.23-2.28C1.68 49.35.54 52.06 0 53.52l6.23 2.28c.7-1.84 1.84-4.49 2.71-6.5M25.3 25.09l-3.85-3.36a95 95 0 0 0-4.01 4.06l4.17 3.58c1.15-1.47 2.39-2.93 3.69-4.28m23.73 25.73 4.39 3.47c.22-2.11.6-4.23 1.14-6.34l-3.9-3.09c-.71 2.01-1.19 4.01-1.63 5.96m7.86-17.45 2.6 3.9c.92-1.35 2-2.6 3.2-3.85l-2.44-3.68a30 30 0 0 0-3.36 3.63M45.78 8.99l-2.44-3.74c-1.35.7-2.76 1.46-4.23 2.33l2.49 3.79c1.42-.86 2.77-1.67 4.18-2.38m24.6 14.25 1.25 3.74c1.57-.76 3.14-1.41 4.71-1.9l-1.19-3.58c-1.84.55-3.42 1.15-4.77 1.74M67.78 3.3h.54L67.24 0c-1.68 0-3.41.11-5.2.33l1.03 3.2c1.57-.17 3.14-.23 4.71-.23m20.05 16.91-.22 3.41c1.79.05 3.58.27 5.36.65l.22-3.36c-1.84-.38-3.63-.59-5.36-.7m5.14-11.49.22-3.63c-.49-.27-1.84-.92-5.26-1.9l-.22 3.58c1.79.6 3.53 1.25 5.26 1.95"
                                fill="#fff"
                                fillRule="evenodd"
                                clipRule="evenodd"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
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
                        <p className="mt-3 font-medium text-strong">
                          {'Stealth Cloud now deploys more frameworks'}
                        </p>
                        <p className="mt-1 text-[13px] text-default">
                          {
                            'Stealth Cloud supports PHP, Rust, Node.js, Bun, Deno, Go, Ruby, and Python runtimes across multiple frameworks. '
                          }
                          <span className="font-medium text-[#0057FF]">
                            {'Learn more'}
                          </span>
                        </p>
                      </div>
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="absolute top-3.5 right-3.5 size-4 text-slate-light-alpha-9"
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
                    <div className="mt-6 grid grid-cols-[2fr_3fr] gap-3">
                      <div>
                        <div className="flex h-10 items-center justify-between rounded-md border border-slate-light-alpha-6 pl-3 shadow-xs">
                          <div className="flex items-center">
                            <div className="mr-2 shrink-0">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                                className="size-4 text-slate-light-alpha-9"
                              >
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M0 12.305C0 17.74 3.438 22.352 8.207 23.979C8.807 24.092 9.027 23.712 9.027 23.386C9.027 23.094 9.016 22.32 9.01 21.293C5.671 22.037 4.967 19.643 4.967 19.643C4.422 18.223 3.635 17.845 3.635 17.845C2.545 17.081 3.718 17.096 3.718 17.096C4.921 17.183 5.555 18.364 5.555 18.364C6.626 20.244 8.364 19.702 9.048 19.386C9.157 18.591 9.468 18.049 9.81 17.741C7.145 17.431 4.344 16.376 4.344 11.661C4.344 10.318 4.811 9.219 5.579 8.359C5.456 8.048 5.044 6.797 5.696 5.103C5.696 5.103 6.704 4.773 8.996 6.364C9.954 6.091 10.98 5.955 12.001 5.95C13.02 5.955 14.047 6.091 15.005 6.364C17.295 4.772 18.302 5.103 18.302 5.103C18.956 6.797 18.544 8.048 18.421 8.359C19.191 9.219 19.655 10.318 19.655 11.661C19.655 16.387 16.849 17.428 14.175 17.732C14.606 18.112 14.99 18.862 14.99 20.011C14.99 21.656 14.975 22.982 14.975 23.386C14.975 23.715 15.191 24.098 15.8 23.977C20.565 22.347 24 17.738 24 12.305C24 5.508 18.627 0 12 0C5.373 0 0 5.508 0 12.305Z"
                                  fill="currentColor"
                                ></path>
                              </svg>
                            </div>
                            {'cosign'}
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
                      <div>
                        <div className="flex h-10 items-center justify-between rounded-md border border-slate-light-alpha-6 pl-3 shadow-xs">
                          <div className="flex items-center">
                            <div className="mr-2 shrink-0">
                              <span className="flex items-center gap-2 text-slate-light-alpha-9">
                                <svg
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="size-4"
                                >
                                  <path
                                    d="M19 19L15.6629 15.6629M15.6629 15.6629C16.7932 14.5325 17.4923 12.971 17.4923 11.2462C17.4923 7.7965 14.6958 5 11.2462 5C7.7965 5 5 7.7965 5 11.2462C5 14.6958 7.7965 17.4923 11.2462 17.4923C12.971 17.4923 14.5325 16.7932 15.6629 15.6629Z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="square"
                                  ></path>
                                </svg>
                                {' Search all repositories'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 rounded-lg border border-slate-light-alpha-6 bg-white p-1.5 shadow-xs">
                      <div
                        data-demo-id="repository-cosign-api"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(255, 45, 32)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 50 52"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-3/5 w-3/5"
                          >
                            <path
                              d="M49.626 11.564a.8.8 0 0 1 .028.209v10.972a.8.8 0 0 1-.402.694l-9.209 5.302V39.25c0 .286-.152.55-.4.694L20.42 51.01c-.044.025-.092.041-.14.058-.018.006-.035.017-.054.022a.8.8 0 0 1-.41 0c-.022-.006-.042-.018-.063-.026-.044-.016-.09-.03-.132-.054L.402 39.944A.8.8 0 0 1 0 39.25V6.334q0-.108.028-.21c.006-.023.02-.044.028-.067.015-.042.029-.085.051-.124.015-.026.037-.047.055-.071q.033-.05.071-.093c.023-.023.053-.04.079-.06.029-.024.055-.05.088-.069h.001l9.61-5.533a.8.8 0 0 1 .8 0l9.61 5.533h.002q.046.032.088.068c.026.02.055.038.078.06.028.029.048.062.072.094.017.024.04.045.054.071.023.04.036.082.052.124.008.023.022.044.028.068a.8.8 0 0 1 .028.209v20.559l8.008-4.611v-10.51q0-.106.028-.208c.007-.024.02-.045.028-.068.016-.042.03-.085.052-.124.015-.026.037-.047.054-.071.024-.032.044-.065.072-.093.023-.023.052-.04.078-.06.03-.024.056-.05.088-.069h.001l9.611-5.533a.8.8 0 0 1 .8 0l9.61 5.533c.034.02.06.045.09.068.025.02.054.038.077.06.028.029.048.062.072.094.018.024.04.045.054.071.023.039.036.082.052.124.009.023.022.044.028.068m-1.574 10.718v-9.124l-3.363 1.936-4.646 2.675v9.124zm-9.61 16.505v-9.13l-4.57 2.61-13.05 7.448v9.216zM1.602 7.719v31.068L19.22 48.93v-9.214l-9.204-5.209-.003-.002-.004-.002c-.031-.018-.057-.044-.086-.066-.025-.02-.054-.036-.076-.058l-.002-.003c-.026-.025-.044-.056-.066-.084-.02-.027-.044-.05-.06-.078l-.001-.003c-.018-.03-.029-.066-.042-.1-.013-.03-.03-.058-.038-.09v-.001c-.01-.038-.012-.078-.016-.117-.004-.03-.012-.06-.012-.09V12.33L4.965 9.654zm8.81-5.994L2.405 6.334l8.005 4.609 8.006-4.61-8.006-4.608zm4.164 28.764 4.645-2.674V7.719l-3.363 1.936-4.646 2.675v20.096zM39.243 7.164l-8.006 4.609 8.006 4.609 8.005-4.61zm-.801 10.605-4.646-2.675-3.363-1.936v9.124l4.645 2.674 3.364 1.937zM20.02 38.33l11.743-6.704 5.87-3.35-8-4.606-9.211 5.303-8.395 4.833z"
                              fill="#fff"
                              fillRule="evenodd"
                              clipRule="evenodd"
                              stroke="#fff"
                              strokeWidth="0.5"
                              vector-effect="non-scaling-stroke"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'cosign-api'}
                        </span>
                        <span className="text-default">{'2 days ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-marketing-site"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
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
                        <span className="font-medium text-strong">
                          {'marketing-site'}
                        </span>
                        <span className="text-default">{'5 days ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-latterly"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span className="relative size-5 shrink-0">
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full absolute top-0 left-0 size-3.5"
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
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full absolute right-0 bottom-0 size-3.5 ring-[1.5px] ring-white"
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
                        </span>
                        <span className="font-medium text-strong">
                          {'latterly'}
                        </span>
                        <span className="text-default">{'13 days ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-help-center"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(0, 220, 130)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 61 40"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-3/5 w-3/5"
                          >
                            <path
                              d="M33.997 39.539h22.528c.715 0 1.418-.183 2.038-.53a4 4 0 0 0 1.492-1.447 3.86 3.86 0 0 0 .545-1.977 3.86 3.86 0 0 0-.547-1.977L44.923 8.19a4 4 0 0 0-1.49-1.447 4.2 4.2 0 0 0-2.038-.53c-.716 0-1.418.183-2.038.53a4 4 0 0 0-1.492 1.447l-3.868 6.504-7.563-12.718A4 4 0 0 0 24.942.53 4.2 4.2 0 0 0 22.904 0c-.716 0-1.419.183-2.039.53a4 4 0 0 0-1.492 1.446L.547 33.608A3.86 3.86 0 0 0 0 35.585c0 .694.188 1.376.545 1.977s.873 1.1 1.492 1.447c.62.347 1.323.53 2.038.53h14.141c5.603 0 9.735-2.387 12.578-7.044l6.902-11.596 3.698-6.205 11.096 18.64H37.695zm-16.011-6.212-9.869-.002L22.91 8.474l7.381 12.425-4.942 8.305c-1.888 3.022-4.033 4.123-7.363 4.123"
                              fill="#fff"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'help-center'}
                        </span>
                        <span className="text-default">{'3 weeks ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-slack-agent"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(247, 223, 30)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 100 100"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-4/5"
                          >
                            <path
                              d="M67.175 78.126c2.014 3.289 4.634 5.706 9.27 5.706 3.893 0 6.38-1.946 6.38-4.635 0-3.222-2.555-4.363-6.841-6.238l-2.35-1.008c-6.78-2.889-11.285-6.508-11.285-14.158 0-7.048 5.37-12.413 13.762-12.413 5.975 0 10.27 2.08 13.365 7.524l-7.317 4.698c-1.612-2.889-3.35-4.027-6.048-4.027-2.752 0-4.497 1.746-4.497 4.027 0 2.82 1.746 3.96 5.778 5.707l2.35 1.006c7.983 3.424 12.491 6.914 12.491 14.762 0 8.46-6.646 13.095-15.571 13.095-8.727 0-14.365-4.159-17.124-9.61zm-33.196.814c1.477 2.62 2.82 4.834 6.048 4.834 3.087 0 5.035-1.208 5.035-5.905V45.916h9.397v32.08c0 9.73-5.705 14.159-14.032 14.159-7.524 0-11.881-3.894-14.097-8.584z"
                              fill="#000"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'slack-agent'}
                        </span>
                        <span className="text-default">{'1 month ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-insights"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(56, 126, 184)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-1/2 w-1/2"
                          >
                            <path
                              d="m14.25.18.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
                              fill="#fff"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'insights'}
                        </span>
                        <span className="text-default">{'2 months ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-billing"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(204, 0, 0)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 122.88 75.42"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-2/3 w-2/3"
                          >
                            <path
                              d="M3.79 75.42h42.8S38.41 38.09 65.5 22.97c5.91-2.87 24.71-13.6 55.48 9.16.98-.81 1.9-1.46 1.9-1.46S94.71 2.55 63.34 5.69C47.52 7.1 28.12 21.46 16.74 40.42 5.54 59.08 3.84 74.92 3.79 75.41zm44.43-10.84c.11 2.87.38 5.2.65 6.83l6.5 2.33c-.49-2.11-.98-4.5-1.3-7.04zM8.94 49.3l-6.23-2.28C1.68 49.35.54 52.06 0 53.52l6.23 2.28c.7-1.84 1.84-4.49 2.71-6.5M25.3 25.09l-3.85-3.36a95 95 0 0 0-4.01 4.06l4.17 3.58c1.15-1.47 2.39-2.93 3.69-4.28m23.73 25.73 4.39 3.47c.22-2.11.6-4.23 1.14-6.34l-3.9-3.09c-.71 2.01-1.19 4.01-1.63 5.96m7.86-17.45 2.6 3.9c.92-1.35 2-2.6 3.2-3.85l-2.44-3.68a30 30 0 0 0-3.36 3.63M45.78 8.99l-2.44-3.74c-1.35.7-2.76 1.46-4.23 2.33l2.49 3.79c1.42-.86 2.77-1.67 4.18-2.38m24.6 14.25 1.25 3.74c1.57-.76 3.14-1.41 4.71-1.9l-1.19-3.58c-1.84.55-3.42 1.15-4.77 1.74M67.78 3.3h.54L67.24 0c-1.68 0-3.41.11-5.2.33l1.03 3.2c1.57-.17 3.14-.23 4.71-.23m20.05 16.91-.22 3.41c1.79.05 3.58.27 5.36.65l.22-3.36c-1.84-.38-3.63-.59-5.36-.7m5.14-11.49.22-3.63c-.49-.27-1.84-.92-5.26-1.9l-.22 3.58c1.79.6 3.53 1.25 5.26 1.95"
                              fill="#fff"
                              fillRule="evenodd"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'billing'}
                        </span>
                        <span className="text-default">{'3 months ago'}</span>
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
                        className="flex h-11 items-center gap-3 rounded-lg border px-3.5 transition-colors duration-150 demo-hover:bg-slate-light-1 border-slate-light-alpha-6"
                      >
                        <span className="flex size-4 items-center justify-center rounded-full border transition-colors duration-150 border-slate-light-alpha-7">
                          <span className="size-1.5 rounded-full bg-white transition-transform duration-150 scale-0"></span>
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
function DeployFrame1() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="1"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
          <PanelTopBar envHidden />
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="relative h-full">
                <div className="flex flex-col items-center px-6 pt-12 transition-opacity duration-300 starting:opacity-0">
                  <div className="w-full max-w-[580px] text-sm">
                    <span className="text-xl font-medium text-strong">
                      {'Create a new application'}
                    </span>
                    <p className="mt-2 text-default">
                      {'Select a repository, or start with a template.'}
                    </p>
                    <div className="mt-6 flex gap-6 border-b border-slate-light-alpha-5">
                      <span className="-mb-px border-b-2 border-[#151718] pb-2.5 font-medium text-strong">
                        {'Import a repository'}
                      </span>
                      <span className="pb-2.5 text-default">
                        {'Use a template'}
                      </span>
                    </div>
                    <div className="relative mt-6 overflow-hidden rounded-lg border border-slate-light-alpha-6 bg-white p-4 shadow-xs">
                      <div className="absolute inset-0 bg-[radial-gradient(#012139_0.75px,transparent_0.75px)] mask-l-from-20% [background-size:8px_8px] opacity-[0.08]"></div>
                      <div className="relative">
                        <div className="flex -space-x-0.5">
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(255, 45, 32)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 50 52"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-3/5 w-3/5"
                            >
                              <path
                                d="M49.626 11.564a.8.8 0 0 1 .028.209v10.972a.8.8 0 0 1-.402.694l-9.209 5.302V39.25c0 .286-.152.55-.4.694L20.42 51.01c-.044.025-.092.041-.14.058-.018.006-.035.017-.054.022a.8.8 0 0 1-.41 0c-.022-.006-.042-.018-.063-.026-.044-.016-.09-.03-.132-.054L.402 39.944A.8.8 0 0 1 0 39.25V6.334q0-.108.028-.21c.006-.023.02-.044.028-.067.015-.042.029-.085.051-.124.015-.026.037-.047.055-.071q.033-.05.071-.093c.023-.023.053-.04.079-.06.029-.024.055-.05.088-.069h.001l9.61-5.533a.8.8 0 0 1 .8 0l9.61 5.533h.002q.046.032.088.068c.026.02.055.038.078.06.028.029.048.062.072.094.017.024.04.045.054.071.023.04.036.082.052.124.008.023.022.044.028.068a.8.8 0 0 1 .028.209v20.559l8.008-4.611v-10.51q0-.106.028-.208c.007-.024.02-.045.028-.068.016-.042.03-.085.052-.124.015-.026.037-.047.054-.071.024-.032.044-.065.072-.093.023-.023.052-.04.078-.06.03-.024.056-.05.088-.069h.001l9.611-5.533a.8.8 0 0 1 .8 0l9.61 5.533c.034.02.06.045.09.068.025.02.054.038.077.06.028.029.048.062.072.094.018.024.04.045.054.071.023.039.036.082.052.124.009.023.022.044.028.068m-1.574 10.718v-9.124l-3.363 1.936-4.646 2.675v9.124zm-9.61 16.505v-9.13l-4.57 2.61-13.05 7.448v9.216zM1.602 7.719v31.068L19.22 48.93v-9.214l-9.204-5.209-.003-.002-.004-.002c-.031-.018-.057-.044-.086-.066-.025-.02-.054-.036-.076-.058l-.002-.003c-.026-.025-.044-.056-.066-.084-.02-.027-.044-.05-.06-.078l-.001-.003c-.018-.03-.029-.066-.042-.1-.013-.03-.03-.058-.038-.09v-.001c-.01-.038-.012-.078-.016-.117-.004-.03-.012-.06-.012-.09V12.33L4.965 9.654zm8.81-5.994L2.405 6.334l8.005 4.609 8.006-4.61-8.006-4.608zm4.164 28.764 4.645-2.674V7.719l-3.363 1.936-4.646 2.675v20.096zM39.243 7.164l-8.006 4.609 8.006 4.609 8.005-4.61zm-.801 10.605-4.646-2.675-3.363-1.936v9.124l4.645 2.674 3.364 1.937zM20.02 38.33l11.743-6.704 5.87-3.35-8-4.606-9.211 5.303-8.395 4.833z"
                                fill="#fff"
                                fillRule="evenodd"
                                clipRule="evenodd"
                                stroke="#fff"
                                strokeWidth="0.5"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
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
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(0, 220, 130)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 61 40"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-3/5 w-3/5"
                            >
                              <path
                                d="M33.997 39.539h22.528c.715 0 1.418-.183 2.038-.53a4 4 0 0 0 1.492-1.447 3.86 3.86 0 0 0 .545-1.977 3.86 3.86 0 0 0-.547-1.977L44.923 8.19a4 4 0 0 0-1.49-1.447 4.2 4.2 0 0 0-2.038-.53c-.716 0-1.418.183-2.038.53a4 4 0 0 0-1.492 1.447l-3.868 6.504-7.563-12.718A4 4 0 0 0 24.942.53 4.2 4.2 0 0 0 22.904 0c-.716 0-1.419.183-2.039.53a4 4 0 0 0-1.492 1.446L.547 33.608A3.86 3.86 0 0 0 0 35.585c0 .694.188 1.376.545 1.977s.873 1.1 1.492 1.447c.62.347 1.323.53 2.038.53h14.141c5.603 0 9.735-2.387 12.578-7.044l6.902-11.596 3.698-6.205 11.096 18.64H37.695zm-16.011-6.212-9.869-.002L22.91 8.474l7.381 12.425-4.942 8.305c-1.888 3.022-4.033 4.123-7.363 4.123"
                                fill="#fff"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(0, 0, 0)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 100 100"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-3/5 w-3/5"
                            >
                              <path
                                d="M100 77.484c-3.637.926-5.887.04-7.906-2.992l-14.356-19.86-2.074-2.75L58.898 74.56c-1.918 2.73-3.925 3.918-7.5 2.949l21.47-28.817-19.99-26.03c3.438-.669 5.813-.329 7.923 2.75L75.69 45.52l15-20c1.922-2.73 3.989-3.766 7.438-2.762l-7.75 10.277-10.5 13.672c-1.25 1.563-1.078 2.629.07 4.14ZM.023 48.211l1.758-8.64c4.782-17.094 24.375-24.196 37.887-13.633 7.898 6.21 9.86 15 9.469 24.843H4.625C3.957 68.5 16.711 79.195 32.969 73.738c5.703-1.918 9.062-6.383 10.742-11.968.855-2.801 2.266-3.239 4.898-2.438-1.343 6.988-4.375 12.824-10.78 16.477-9.571 5.468-23.235 3.699-30.423-3.899-4.281-4.41-6.05-9.996-6.843-15.972-.125-.989-.375-1.93-.563-2.876q.024-2.425.023-4.851m4.684-1.188H44.93c-.262-12.812-8.239-21.914-19.14-21.992-11.97-.093-20.563 8.79-21.083 21.992m0 0"
                                fill="#fff"
                                stroke="#fff"
                                strokeWidth="0.5"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(56, 126, 184)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-1/2 w-1/2"
                            >
                              <path
                                d="m14.25.18.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
                                fill="#fff"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(204, 0, 0)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 122.88 75.42"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-2/3 w-2/3"
                            >
                              <path
                                d="M3.79 75.42h42.8S38.41 38.09 65.5 22.97c5.91-2.87 24.71-13.6 55.48 9.16.98-.81 1.9-1.46 1.9-1.46S94.71 2.55 63.34 5.69C47.52 7.1 28.12 21.46 16.74 40.42 5.54 59.08 3.84 74.92 3.79 75.41zm44.43-10.84c.11 2.87.38 5.2.65 6.83l6.5 2.33c-.49-2.11-.98-4.5-1.3-7.04zM8.94 49.3l-6.23-2.28C1.68 49.35.54 52.06 0 53.52l6.23 2.28c.7-1.84 1.84-4.49 2.71-6.5M25.3 25.09l-3.85-3.36a95 95 0 0 0-4.01 4.06l4.17 3.58c1.15-1.47 2.39-2.93 3.69-4.28m23.73 25.73 4.39 3.47c.22-2.11.6-4.23 1.14-6.34l-3.9-3.09c-.71 2.01-1.19 4.01-1.63 5.96m7.86-17.45 2.6 3.9c.92-1.35 2-2.6 3.2-3.85l-2.44-3.68a30 30 0 0 0-3.36 3.63M45.78 8.99l-2.44-3.74c-1.35.7-2.76 1.46-4.23 2.33l2.49 3.79c1.42-.86 2.77-1.67 4.18-2.38m24.6 14.25 1.25 3.74c1.57-.76 3.14-1.41 4.71-1.9l-1.19-3.58c-1.84.55-3.42 1.15-4.77 1.74M67.78 3.3h.54L67.24 0c-1.68 0-3.41.11-5.2.33l1.03 3.2c1.57-.17 3.14-.23 4.71-.23m20.05 16.91-.22 3.41c1.79.05 3.58.27 5.36.65l.22-3.36c-1.84-.38-3.63-.59-5.36-.7m5.14-11.49.22-3.63c-.49-.27-1.84-.92-5.26-1.9l-.22 3.58c1.79.6 3.53 1.25 5.26 1.95"
                                fill="#fff"
                                fillRule="evenodd"
                                clipRule="evenodd"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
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
                        <p className="mt-3 font-medium text-strong">
                          {'Stealth Cloud now deploys more frameworks'}
                        </p>
                        <p className="mt-1 text-[13px] text-default">
                          {
                            'Stealth Cloud supports PHP, Rust, Node.js, Bun, Deno, Go, Ruby, and Python runtimes across multiple frameworks. '
                          }
                          <span className="font-medium text-[#0057FF]">
                            {'Learn more'}
                          </span>
                        </p>
                      </div>
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="absolute top-3.5 right-3.5 size-4 text-slate-light-alpha-9"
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
                    <div className="mt-6 grid grid-cols-[2fr_3fr] gap-3">
                      <div>
                        <div className="flex h-10 items-center justify-between rounded-md border border-slate-light-alpha-6 pl-3 shadow-xs">
                          <div className="flex items-center">
                            <div className="mr-2 shrink-0">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                                className="size-4 text-slate-light-alpha-9"
                              >
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M0 12.305C0 17.74 3.438 22.352 8.207 23.979C8.807 24.092 9.027 23.712 9.027 23.386C9.027 23.094 9.016 22.32 9.01 21.293C5.671 22.037 4.967 19.643 4.967 19.643C4.422 18.223 3.635 17.845 3.635 17.845C2.545 17.081 3.718 17.096 3.718 17.096C4.921 17.183 5.555 18.364 5.555 18.364C6.626 20.244 8.364 19.702 9.048 19.386C9.157 18.591 9.468 18.049 9.81 17.741C7.145 17.431 4.344 16.376 4.344 11.661C4.344 10.318 4.811 9.219 5.579 8.359C5.456 8.048 5.044 6.797 5.696 5.103C5.696 5.103 6.704 4.773 8.996 6.364C9.954 6.091 10.98 5.955 12.001 5.95C13.02 5.955 14.047 6.091 15.005 6.364C17.295 4.772 18.302 5.103 18.302 5.103C18.956 6.797 18.544 8.048 18.421 8.359C19.191 9.219 19.655 10.318 19.655 11.661C19.655 16.387 16.849 17.428 14.175 17.732C14.606 18.112 14.99 18.862 14.99 20.011C14.99 21.656 14.975 22.982 14.975 23.386C14.975 23.715 15.191 24.098 15.8 23.977C20.565 22.347 24 17.738 24 12.305C24 5.508 18.627 0 12 0C5.373 0 0 5.508 0 12.305Z"
                                  fill="currentColor"
                                ></path>
                              </svg>
                            </div>
                            {'cosign'}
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
                      <div>
                        <div className="flex h-10 items-center justify-between rounded-md border border-slate-light-alpha-6 pl-3 shadow-xs">
                          <div className="flex items-center">
                            <div className="mr-2 shrink-0">
                              <span className="flex items-center gap-2 text-slate-light-alpha-9">
                                <svg
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="size-4"
                                >
                                  <path
                                    d="M19 19L15.6629 15.6629M15.6629 15.6629C16.7932 14.5325 17.4923 12.971 17.4923 11.2462C17.4923 7.7965 14.6958 5 11.2462 5C7.7965 5 5 7.7965 5 11.2462C5 14.6958 7.7965 17.4923 11.2462 17.4923C12.971 17.4923 14.5325 16.7932 15.6629 15.6629Z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="square"
                                  ></path>
                                </svg>
                                {' Search all repositories'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 rounded-lg border border-slate-light-alpha-6 bg-white p-1.5 shadow-xs">
                      <div
                        data-demo-id="repository-cosign-api"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(255, 45, 32)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 50 52"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-3/5 w-3/5"
                          >
                            <path
                              d="M49.626 11.564a.8.8 0 0 1 .028.209v10.972a.8.8 0 0 1-.402.694l-9.209 5.302V39.25c0 .286-.152.55-.4.694L20.42 51.01c-.044.025-.092.041-.14.058-.018.006-.035.017-.054.022a.8.8 0 0 1-.41 0c-.022-.006-.042-.018-.063-.026-.044-.016-.09-.03-.132-.054L.402 39.944A.8.8 0 0 1 0 39.25V6.334q0-.108.028-.21c.006-.023.02-.044.028-.067.015-.042.029-.085.051-.124.015-.026.037-.047.055-.071q.033-.05.071-.093c.023-.023.053-.04.079-.06.029-.024.055-.05.088-.069h.001l9.61-5.533a.8.8 0 0 1 .8 0l9.61 5.533h.002q.046.032.088.068c.026.02.055.038.078.06.028.029.048.062.072.094.017.024.04.045.054.071.023.04.036.082.052.124.008.023.022.044.028.068a.8.8 0 0 1 .028.209v20.559l8.008-4.611v-10.51q0-.106.028-.208c.007-.024.02-.045.028-.068.016-.042.03-.085.052-.124.015-.026.037-.047.054-.071.024-.032.044-.065.072-.093.023-.023.052-.04.078-.06.03-.024.056-.05.088-.069h.001l9.611-5.533a.8.8 0 0 1 .8 0l9.61 5.533c.034.02.06.045.09.068.025.02.054.038.077.06.028.029.048.062.072.094.018.024.04.045.054.071.023.039.036.082.052.124.009.023.022.044.028.068m-1.574 10.718v-9.124l-3.363 1.936-4.646 2.675v9.124zm-9.61 16.505v-9.13l-4.57 2.61-13.05 7.448v9.216zM1.602 7.719v31.068L19.22 48.93v-9.214l-9.204-5.209-.003-.002-.004-.002c-.031-.018-.057-.044-.086-.066-.025-.02-.054-.036-.076-.058l-.002-.003c-.026-.025-.044-.056-.066-.084-.02-.027-.044-.05-.06-.078l-.001-.003c-.018-.03-.029-.066-.042-.1-.013-.03-.03-.058-.038-.09v-.001c-.01-.038-.012-.078-.016-.117-.004-.03-.012-.06-.012-.09V12.33L4.965 9.654zm8.81-5.994L2.405 6.334l8.005 4.609 8.006-4.61-8.006-4.608zm4.164 28.764 4.645-2.674V7.719l-3.363 1.936-4.646 2.675v20.096zM39.243 7.164l-8.006 4.609 8.006 4.609 8.005-4.61zm-.801 10.605-4.646-2.675-3.363-1.936v9.124l4.645 2.674 3.364 1.937zM20.02 38.33l11.743-6.704 5.87-3.35-8-4.606-9.211 5.303-8.395 4.833z"
                              fill="#fff"
                              fillRule="evenodd"
                              clipRule="evenodd"
                              stroke="#fff"
                              strokeWidth="0.5"
                              vector-effect="non-scaling-stroke"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'cosign-api'}
                        </span>
                        <span className="text-default">{'2 days ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-marketing-site"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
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
                        <span className="font-medium text-strong">
                          {'marketing-site'}
                        </span>
                        <span className="text-default">{'5 days ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-latterly"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                        data-demo-hover=""
                      >
                        <span className="relative size-5 shrink-0">
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full absolute top-0 left-0 size-3.5"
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
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full absolute right-0 bottom-0 size-3.5 ring-[1.5px] ring-white"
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
                        </span>
                        <span className="font-medium text-strong">
                          {'latterly'}
                        </span>
                        <span className="text-default">{'13 days ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-help-center"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(0, 220, 130)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 61 40"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-3/5 w-3/5"
                          >
                            <path
                              d="M33.997 39.539h22.528c.715 0 1.418-.183 2.038-.53a4 4 0 0 0 1.492-1.447 3.86 3.86 0 0 0 .545-1.977 3.86 3.86 0 0 0-.547-1.977L44.923 8.19a4 4 0 0 0-1.49-1.447 4.2 4.2 0 0 0-2.038-.53c-.716 0-1.418.183-2.038.53a4 4 0 0 0-1.492 1.447l-3.868 6.504-7.563-12.718A4 4 0 0 0 24.942.53 4.2 4.2 0 0 0 22.904 0c-.716 0-1.419.183-2.039.53a4 4 0 0 0-1.492 1.446L.547 33.608A3.86 3.86 0 0 0 0 35.585c0 .694.188 1.376.545 1.977s.873 1.1 1.492 1.447c.62.347 1.323.53 2.038.53h14.141c5.603 0 9.735-2.387 12.578-7.044l6.902-11.596 3.698-6.205 11.096 18.64H37.695zm-16.011-6.212-9.869-.002L22.91 8.474l7.381 12.425-4.942 8.305c-1.888 3.022-4.033 4.123-7.363 4.123"
                              fill="#fff"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'help-center'}
                        </span>
                        <span className="text-default">{'3 weeks ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-slack-agent"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(247, 223, 30)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 100 100"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-4/5"
                          >
                            <path
                              d="M67.175 78.126c2.014 3.289 4.634 5.706 9.27 5.706 3.893 0 6.38-1.946 6.38-4.635 0-3.222-2.555-4.363-6.841-6.238l-2.35-1.008c-6.78-2.889-11.285-6.508-11.285-14.158 0-7.048 5.37-12.413 13.762-12.413 5.975 0 10.27 2.08 13.365 7.524l-7.317 4.698c-1.612-2.889-3.35-4.027-6.048-4.027-2.752 0-4.497 1.746-4.497 4.027 0 2.82 1.746 3.96 5.778 5.707l2.35 1.006c7.983 3.424 12.491 6.914 12.491 14.762 0 8.46-6.646 13.095-15.571 13.095-8.727 0-14.365-4.159-17.124-9.61zm-33.196.814c1.477 2.62 2.82 4.834 6.048 4.834 3.087 0 5.035-1.208 5.035-5.905V45.916h9.397v32.08c0 9.73-5.705 14.159-14.032 14.159-7.524 0-11.881-3.894-14.097-8.584z"
                              fill="#000"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'slack-agent'}
                        </span>
                        <span className="text-default">{'1 month ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-insights"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(56, 126, 184)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-1/2 w-1/2"
                          >
                            <path
                              d="m14.25.18.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
                              fill="#fff"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'insights'}
                        </span>
                        <span className="text-default">{'2 months ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-billing"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(204, 0, 0)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 122.88 75.42"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-2/3 w-2/3"
                          >
                            <path
                              d="M3.79 75.42h42.8S38.41 38.09 65.5 22.97c5.91-2.87 24.71-13.6 55.48 9.16.98-.81 1.9-1.46 1.9-1.46S94.71 2.55 63.34 5.69C47.52 7.1 28.12 21.46 16.74 40.42 5.54 59.08 3.84 74.92 3.79 75.41zm44.43-10.84c.11 2.87.38 5.2.65 6.83l6.5 2.33c-.49-2.11-.98-4.5-1.3-7.04zM8.94 49.3l-6.23-2.28C1.68 49.35.54 52.06 0 53.52l6.23 2.28c.7-1.84 1.84-4.49 2.71-6.5M25.3 25.09l-3.85-3.36a95 95 0 0 0-4.01 4.06l4.17 3.58c1.15-1.47 2.39-2.93 3.69-4.28m23.73 25.73 4.39 3.47c.22-2.11.6-4.23 1.14-6.34l-3.9-3.09c-.71 2.01-1.19 4.01-1.63 5.96m7.86-17.45 2.6 3.9c.92-1.35 2-2.6 3.2-3.85l-2.44-3.68a30 30 0 0 0-3.36 3.63M45.78 8.99l-2.44-3.74c-1.35.7-2.76 1.46-4.23 2.33l2.49 3.79c1.42-.86 2.77-1.67 4.18-2.38m24.6 14.25 1.25 3.74c1.57-.76 3.14-1.41 4.71-1.9l-1.19-3.58c-1.84.55-3.42 1.15-4.77 1.74M67.78 3.3h.54L67.24 0c-1.68 0-3.41.11-5.2.33l1.03 3.2c1.57-.17 3.14-.23 4.71-.23m20.05 16.91-.22 3.41c1.79.05 3.58.27 5.36.65l.22-3.36c-1.84-.38-3.63-.59-5.36-.7m5.14-11.49.22-3.63c-.49-.27-1.84-.92-5.26-1.9l-.22 3.58c1.79.6 3.53 1.25 5.26 1.95"
                              fill="#fff"
                              fillRule="evenodd"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'billing'}
                        </span>
                        <span className="text-default">{'3 months ago'}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-start justify-center bg-white/50 pt-28 transition-opacity duration-200">
                  <div className="w-[440px] rounded-xl bg-white p-6 text-sm shadow-[0_0_0_1px_#0121391a,0_12px_32px_-8px_#01213933] transition-[opacity,translate,scale] duration-300 ease-out">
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
                        className="flex h-11 items-center gap-3 rounded-lg border px-3.5 transition-colors duration-150 demo-hover:bg-slate-light-1 border-slate-light-alpha-6"
                      >
                        <span className="flex size-4 items-center justify-center rounded-full border transition-colors duration-150 border-slate-light-alpha-7">
                          <span className="size-1.5 rounded-full bg-white transition-transform duration-150 scale-0"></span>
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
function DeployFrame2() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="2"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
          <PanelTopBar envHidden />
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="relative h-full">
                <div className="flex flex-col items-center px-6 pt-12 transition-opacity duration-300 starting:opacity-0">
                  <div className="w-full max-w-[580px] text-sm">
                    <span className="text-xl font-medium text-strong">
                      {'Create a new application'}
                    </span>
                    <p className="mt-2 text-default">
                      {'Select a repository, or start with a template.'}
                    </p>
                    <div className="mt-6 flex gap-6 border-b border-slate-light-alpha-5">
                      <span className="-mb-px border-b-2 border-[#151718] pb-2.5 font-medium text-strong">
                        {'Import a repository'}
                      </span>
                      <span className="pb-2.5 text-default">
                        {'Use a template'}
                      </span>
                    </div>
                    <div className="relative mt-6 overflow-hidden rounded-lg border border-slate-light-alpha-6 bg-white p-4 shadow-xs">
                      <div className="absolute inset-0 bg-[radial-gradient(#012139_0.75px,transparent_0.75px)] mask-l-from-20% [background-size:8px_8px] opacity-[0.08]"></div>
                      <div className="relative">
                        <div className="flex -space-x-0.5">
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(255, 45, 32)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 50 52"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-3/5 w-3/5"
                            >
                              <path
                                d="M49.626 11.564a.8.8 0 0 1 .028.209v10.972a.8.8 0 0 1-.402.694l-9.209 5.302V39.25c0 .286-.152.55-.4.694L20.42 51.01c-.044.025-.092.041-.14.058-.018.006-.035.017-.054.022a.8.8 0 0 1-.41 0c-.022-.006-.042-.018-.063-.026-.044-.016-.09-.03-.132-.054L.402 39.944A.8.8 0 0 1 0 39.25V6.334q0-.108.028-.21c.006-.023.02-.044.028-.067.015-.042.029-.085.051-.124.015-.026.037-.047.055-.071q.033-.05.071-.093c.023-.023.053-.04.079-.06.029-.024.055-.05.088-.069h.001l9.61-5.533a.8.8 0 0 1 .8 0l9.61 5.533h.002q.046.032.088.068c.026.02.055.038.078.06.028.029.048.062.072.094.017.024.04.045.054.071.023.04.036.082.052.124.008.023.022.044.028.068a.8.8 0 0 1 .028.209v20.559l8.008-4.611v-10.51q0-.106.028-.208c.007-.024.02-.045.028-.068.016-.042.03-.085.052-.124.015-.026.037-.047.054-.071.024-.032.044-.065.072-.093.023-.023.052-.04.078-.06.03-.024.056-.05.088-.069h.001l9.611-5.533a.8.8 0 0 1 .8 0l9.61 5.533c.034.02.06.045.09.068.025.02.054.038.077.06.028.029.048.062.072.094.018.024.04.045.054.071.023.039.036.082.052.124.009.023.022.044.028.068m-1.574 10.718v-9.124l-3.363 1.936-4.646 2.675v9.124zm-9.61 16.505v-9.13l-4.57 2.61-13.05 7.448v9.216zM1.602 7.719v31.068L19.22 48.93v-9.214l-9.204-5.209-.003-.002-.004-.002c-.031-.018-.057-.044-.086-.066-.025-.02-.054-.036-.076-.058l-.002-.003c-.026-.025-.044-.056-.066-.084-.02-.027-.044-.05-.06-.078l-.001-.003c-.018-.03-.029-.066-.042-.1-.013-.03-.03-.058-.038-.09v-.001c-.01-.038-.012-.078-.016-.117-.004-.03-.012-.06-.012-.09V12.33L4.965 9.654zm8.81-5.994L2.405 6.334l8.005 4.609 8.006-4.61-8.006-4.608zm4.164 28.764 4.645-2.674V7.719l-3.363 1.936-4.646 2.675v20.096zM39.243 7.164l-8.006 4.609 8.006 4.609 8.005-4.61zm-.801 10.605-4.646-2.675-3.363-1.936v9.124l4.645 2.674 3.364 1.937zM20.02 38.33l11.743-6.704 5.87-3.35-8-4.606-9.211 5.303-8.395 4.833z"
                                fill="#fff"
                                fillRule="evenodd"
                                clipRule="evenodd"
                                stroke="#fff"
                                strokeWidth="0.5"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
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
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(0, 220, 130)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 61 40"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-3/5 w-3/5"
                            >
                              <path
                                d="M33.997 39.539h22.528c.715 0 1.418-.183 2.038-.53a4 4 0 0 0 1.492-1.447 3.86 3.86 0 0 0 .545-1.977 3.86 3.86 0 0 0-.547-1.977L44.923 8.19a4 4 0 0 0-1.49-1.447 4.2 4.2 0 0 0-2.038-.53c-.716 0-1.418.183-2.038.53a4 4 0 0 0-1.492 1.447l-3.868 6.504-7.563-12.718A4 4 0 0 0 24.942.53 4.2 4.2 0 0 0 22.904 0c-.716 0-1.419.183-2.039.53a4 4 0 0 0-1.492 1.446L.547 33.608A3.86 3.86 0 0 0 0 35.585c0 .694.188 1.376.545 1.977s.873 1.1 1.492 1.447c.62.347 1.323.53 2.038.53h14.141c5.603 0 9.735-2.387 12.578-7.044l6.902-11.596 3.698-6.205 11.096 18.64H37.695zm-16.011-6.212-9.869-.002L22.91 8.474l7.381 12.425-4.942 8.305c-1.888 3.022-4.033 4.123-7.363 4.123"
                                fill="#fff"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(0, 0, 0)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 100 100"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-3/5 w-3/5"
                            >
                              <path
                                d="M100 77.484c-3.637.926-5.887.04-7.906-2.992l-14.356-19.86-2.074-2.75L58.898 74.56c-1.918 2.73-3.925 3.918-7.5 2.949l21.47-28.817-19.99-26.03c3.438-.669 5.813-.329 7.923 2.75L75.69 45.52l15-20c1.922-2.73 3.989-3.766 7.438-2.762l-7.75 10.277-10.5 13.672c-1.25 1.563-1.078 2.629.07 4.14ZM.023 48.211l1.758-8.64c4.782-17.094 24.375-24.196 37.887-13.633 7.898 6.21 9.86 15 9.469 24.843H4.625C3.957 68.5 16.711 79.195 32.969 73.738c5.703-1.918 9.062-6.383 10.742-11.968.855-2.801 2.266-3.239 4.898-2.438-1.343 6.988-4.375 12.824-10.78 16.477-9.571 5.468-23.235 3.699-30.423-3.899-4.281-4.41-6.05-9.996-6.843-15.972-.125-.989-.375-1.93-.563-2.876q.024-2.425.023-4.851m4.684-1.188H44.93c-.262-12.812-8.239-21.914-19.14-21.992-11.97-.093-20.563 8.79-21.083 21.992m0 0"
                                fill="#fff"
                                stroke="#fff"
                                strokeWidth="0.5"
                                vector-effect="non-scaling-stroke"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(56, 126, 184)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-1/2 w-1/2"
                            >
                              <path
                                d="m14.25.18.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
                                fill="#fff"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
                            style={
                              {
                                backgroundColor: 'rgb(204, 0, 0)',
                              } as React.CSSProperties
                            }
                          >
                            <svg
                              viewBox="0 0 122.88 75.42"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              className="h-2/3 w-2/3"
                            >
                              <path
                                d="M3.79 75.42h42.8S38.41 38.09 65.5 22.97c5.91-2.87 24.71-13.6 55.48 9.16.98-.81 1.9-1.46 1.9-1.46S94.71 2.55 63.34 5.69C47.52 7.1 28.12 21.46 16.74 40.42 5.54 59.08 3.84 74.92 3.79 75.41zm44.43-10.84c.11 2.87.38 5.2.65 6.83l6.5 2.33c-.49-2.11-.98-4.5-1.3-7.04zM8.94 49.3l-6.23-2.28C1.68 49.35.54 52.06 0 53.52l6.23 2.28c.7-1.84 1.84-4.49 2.71-6.5M25.3 25.09l-3.85-3.36a95 95 0 0 0-4.01 4.06l4.17 3.58c1.15-1.47 2.39-2.93 3.69-4.28m23.73 25.73 4.39 3.47c.22-2.11.6-4.23 1.14-6.34l-3.9-3.09c-.71 2.01-1.19 4.01-1.63 5.96m7.86-17.45 2.6 3.9c.92-1.35 2-2.6 3.2-3.85l-2.44-3.68a30 30 0 0 0-3.36 3.63M45.78 8.99l-2.44-3.74c-1.35.7-2.76 1.46-4.23 2.33l2.49 3.79c1.42-.86 2.77-1.67 4.18-2.38m24.6 14.25 1.25 3.74c1.57-.76 3.14-1.41 4.71-1.9l-1.19-3.58c-1.84.55-3.42 1.15-4.77 1.74M67.78 3.3h.54L67.24 0c-1.68 0-3.41.11-5.2.33l1.03 3.2c1.57-.17 3.14-.23 4.71-.23m20.05 16.91-.22 3.41c1.79.05 3.58.27 5.36.65l.22-3.36c-1.84-.38-3.63-.59-5.36-.7m5.14-11.49.22-3.63c-.49-.27-1.84-.92-5.26-1.9l-.22 3.58c1.79.6 3.53 1.25 5.26 1.95"
                                fill="#fff"
                                fillRule="evenodd"
                                clipRule="evenodd"
                              ></path>
                            </svg>
                          </span>
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5 ring-2 ring-white"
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
                        <p className="mt-3 font-medium text-strong">
                          {'Stealth Cloud now deploys more frameworks'}
                        </p>
                        <p className="mt-1 text-[13px] text-default">
                          {
                            'Stealth Cloud supports PHP, Rust, Node.js, Bun, Deno, Go, Ruby, and Python runtimes across multiple frameworks. '
                          }
                          <span className="font-medium text-[#0057FF]">
                            {'Learn more'}
                          </span>
                        </p>
                      </div>
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="absolute top-3.5 right-3.5 size-4 text-slate-light-alpha-9"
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
                    <div className="mt-6 grid grid-cols-[2fr_3fr] gap-3">
                      <div>
                        <div className="flex h-10 items-center justify-between rounded-md border border-slate-light-alpha-6 pl-3 shadow-xs">
                          <div className="flex items-center">
                            <div className="mr-2 shrink-0">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                                className="size-4 text-slate-light-alpha-9"
                              >
                                <path
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M0 12.305C0 17.74 3.438 22.352 8.207 23.979C8.807 24.092 9.027 23.712 9.027 23.386C9.027 23.094 9.016 22.32 9.01 21.293C5.671 22.037 4.967 19.643 4.967 19.643C4.422 18.223 3.635 17.845 3.635 17.845C2.545 17.081 3.718 17.096 3.718 17.096C4.921 17.183 5.555 18.364 5.555 18.364C6.626 20.244 8.364 19.702 9.048 19.386C9.157 18.591 9.468 18.049 9.81 17.741C7.145 17.431 4.344 16.376 4.344 11.661C4.344 10.318 4.811 9.219 5.579 8.359C5.456 8.048 5.044 6.797 5.696 5.103C5.696 5.103 6.704 4.773 8.996 6.364C9.954 6.091 10.98 5.955 12.001 5.95C13.02 5.955 14.047 6.091 15.005 6.364C17.295 4.772 18.302 5.103 18.302 5.103C18.956 6.797 18.544 8.048 18.421 8.359C19.191 9.219 19.655 10.318 19.655 11.661C19.655 16.387 16.849 17.428 14.175 17.732C14.606 18.112 14.99 18.862 14.99 20.011C14.99 21.656 14.975 22.982 14.975 23.386C14.975 23.715 15.191 24.098 15.8 23.977C20.565 22.347 24 17.738 24 12.305C24 5.508 18.627 0 12 0C5.373 0 0 5.508 0 12.305Z"
                                  fill="currentColor"
                                ></path>
                              </svg>
                            </div>
                            {'cosign'}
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
                      <div>
                        <div className="flex h-10 items-center justify-between rounded-md border border-slate-light-alpha-6 pl-3 shadow-xs">
                          <div className="flex items-center">
                            <div className="mr-2 shrink-0">
                              <span className="flex items-center gap-2 text-slate-light-alpha-9">
                                <svg
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="size-4"
                                >
                                  <path
                                    d="M19 19L15.6629 15.6629M15.6629 15.6629C16.7932 14.5325 17.4923 12.971 17.4923 11.2462C17.4923 7.7965 14.6958 5 11.2462 5C7.7965 5 5 7.7965 5 11.2462C5 14.6958 7.7965 17.4923 11.2462 17.4923C12.971 17.4923 14.5325 16.7932 15.6629 15.6629Z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="square"
                                  ></path>
                                </svg>
                                {' Search all repositories'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 rounded-lg border border-slate-light-alpha-6 bg-white p-1.5 shadow-xs">
                      <div
                        data-demo-id="repository-cosign-api"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(255, 45, 32)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 50 52"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-3/5 w-3/5"
                          >
                            <path
                              d="M49.626 11.564a.8.8 0 0 1 .028.209v10.972a.8.8 0 0 1-.402.694l-9.209 5.302V39.25c0 .286-.152.55-.4.694L20.42 51.01c-.044.025-.092.041-.14.058-.018.006-.035.017-.054.022a.8.8 0 0 1-.41 0c-.022-.006-.042-.018-.063-.026-.044-.016-.09-.03-.132-.054L.402 39.944A.8.8 0 0 1 0 39.25V6.334q0-.108.028-.21c.006-.023.02-.044.028-.067.015-.042.029-.085.051-.124.015-.026.037-.047.055-.071q.033-.05.071-.093c.023-.023.053-.04.079-.06.029-.024.055-.05.088-.069h.001l9.61-5.533a.8.8 0 0 1 .8 0l9.61 5.533h.002q.046.032.088.068c.026.02.055.038.078.06.028.029.048.062.072.094.017.024.04.045.054.071.023.04.036.082.052.124.008.023.022.044.028.068a.8.8 0 0 1 .028.209v20.559l8.008-4.611v-10.51q0-.106.028-.208c.007-.024.02-.045.028-.068.016-.042.03-.085.052-.124.015-.026.037-.047.054-.071.024-.032.044-.065.072-.093.023-.023.052-.04.078-.06.03-.024.056-.05.088-.069h.001l9.611-5.533a.8.8 0 0 1 .8 0l9.61 5.533c.034.02.06.045.09.068.025.02.054.038.077.06.028.029.048.062.072.094.018.024.04.045.054.071.023.039.036.082.052.124.009.023.022.044.028.068m-1.574 10.718v-9.124l-3.363 1.936-4.646 2.675v9.124zm-9.61 16.505v-9.13l-4.57 2.61-13.05 7.448v9.216zM1.602 7.719v31.068L19.22 48.93v-9.214l-9.204-5.209-.003-.002-.004-.002c-.031-.018-.057-.044-.086-.066-.025-.02-.054-.036-.076-.058l-.002-.003c-.026-.025-.044-.056-.066-.084-.02-.027-.044-.05-.06-.078l-.001-.003c-.018-.03-.029-.066-.042-.1-.013-.03-.03-.058-.038-.09v-.001c-.01-.038-.012-.078-.016-.117-.004-.03-.012-.06-.012-.09V12.33L4.965 9.654zm8.81-5.994L2.405 6.334l8.005 4.609 8.006-4.61-8.006-4.608zm4.164 28.764 4.645-2.674V7.719l-3.363 1.936-4.646 2.675v20.096zM39.243 7.164l-8.006 4.609 8.006 4.609 8.005-4.61zm-.801 10.605-4.646-2.675-3.363-1.936v9.124l4.645 2.674 3.364 1.937zM20.02 38.33l11.743-6.704 5.87-3.35-8-4.606-9.211 5.303-8.395 4.833z"
                              fill="#fff"
                              fillRule="evenodd"
                              clipRule="evenodd"
                              stroke="#fff"
                              strokeWidth="0.5"
                              vector-effect="non-scaling-stroke"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'cosign-api'}
                        </span>
                        <span className="text-default">{'2 days ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-marketing-site"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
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
                        <span className="font-medium text-strong">
                          {'marketing-site'}
                        </span>
                        <span className="text-default">{'5 days ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-latterly"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span className="relative size-5 shrink-0">
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full absolute top-0 left-0 size-3.5"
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
                          <span
                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full absolute right-0 bottom-0 size-3.5 ring-[1.5px] ring-white"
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
                        </span>
                        <span className="font-medium text-strong">
                          {'latterly'}
                        </span>
                        <span className="text-default">{'13 days ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-help-center"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(0, 220, 130)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 61 40"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-3/5 w-3/5"
                          >
                            <path
                              d="M33.997 39.539h22.528c.715 0 1.418-.183 2.038-.53a4 4 0 0 0 1.492-1.447 3.86 3.86 0 0 0 .545-1.977 3.86 3.86 0 0 0-.547-1.977L44.923 8.19a4 4 0 0 0-1.49-1.447 4.2 4.2 0 0 0-2.038-.53c-.716 0-1.418.183-2.038.53a4 4 0 0 0-1.492 1.447l-3.868 6.504-7.563-12.718A4 4 0 0 0 24.942.53 4.2 4.2 0 0 0 22.904 0c-.716 0-1.419.183-2.039.53a4 4 0 0 0-1.492 1.446L.547 33.608A3.86 3.86 0 0 0 0 35.585c0 .694.188 1.376.545 1.977s.873 1.1 1.492 1.447c.62.347 1.323.53 2.038.53h14.141c5.603 0 9.735-2.387 12.578-7.044l6.902-11.596 3.698-6.205 11.096 18.64H37.695zm-16.011-6.212-9.869-.002L22.91 8.474l7.381 12.425-4.942 8.305c-1.888 3.022-4.033 4.123-7.363 4.123"
                              fill="#fff"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'help-center'}
                        </span>
                        <span className="text-default">{'3 weeks ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-slack-agent"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(247, 223, 30)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 100 100"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="size-4/5"
                          >
                            <path
                              d="M67.175 78.126c2.014 3.289 4.634 5.706 9.27 5.706 3.893 0 6.38-1.946 6.38-4.635 0-3.222-2.555-4.363-6.841-6.238l-2.35-1.008c-6.78-2.889-11.285-6.508-11.285-14.158 0-7.048 5.37-12.413 13.762-12.413 5.975 0 10.27 2.08 13.365 7.524l-7.317 4.698c-1.612-2.889-3.35-4.027-6.048-4.027-2.752 0-4.497 1.746-4.497 4.027 0 2.82 1.746 3.96 5.778 5.707l2.35 1.006c7.983 3.424 12.491 6.914 12.491 14.762 0 8.46-6.646 13.095-15.571 13.095-8.727 0-14.365-4.159-17.124-9.61zm-33.196.814c1.477 2.62 2.82 4.834 6.048 4.834 3.087 0 5.035-1.208 5.035-5.905V45.916h9.397v32.08c0 9.73-5.705 14.159-14.032 14.159-7.524 0-11.881-3.894-14.097-8.584z"
                              fill="#000"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'slack-agent'}
                        </span>
                        <span className="text-default">{'1 month ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-insights"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(56, 126, 184)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-1/2 w-1/2"
                          >
                            <path
                              d="m14.25.18.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
                              fill="#fff"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'insights'}
                        </span>
                        <span className="text-default">{'2 months ago'}</span>
                      </div>
                      <div
                        data-demo-id="repository-billing"
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-150 demo-hover:bg-slate-light-2"
                      >
                        <span
                          className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                          style={
                            {
                              backgroundColor: 'rgb(204, 0, 0)',
                            } as React.CSSProperties
                          }
                        >
                          <svg
                            viewBox="0 0 122.88 75.42"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="h-2/3 w-2/3"
                          >
                            <path
                              d="M3.79 75.42h42.8S38.41 38.09 65.5 22.97c5.91-2.87 24.71-13.6 55.48 9.16.98-.81 1.9-1.46 1.9-1.46S94.71 2.55 63.34 5.69C47.52 7.1 28.12 21.46 16.74 40.42 5.54 59.08 3.84 74.92 3.79 75.41zm44.43-10.84c.11 2.87.38 5.2.65 6.83l6.5 2.33c-.49-2.11-.98-4.5-1.3-7.04zM8.94 49.3l-6.23-2.28C1.68 49.35.54 52.06 0 53.52l6.23 2.28c.7-1.84 1.84-4.49 2.71-6.5M25.3 25.09l-3.85-3.36a95 95 0 0 0-4.01 4.06l4.17 3.58c1.15-1.47 2.39-2.93 3.69-4.28m23.73 25.73 4.39 3.47c.22-2.11.6-4.23 1.14-6.34l-3.9-3.09c-.71 2.01-1.19 4.01-1.63 5.96m7.86-17.45 2.6 3.9c.92-1.35 2-2.6 3.2-3.85l-2.44-3.68a30 30 0 0 0-3.36 3.63M45.78 8.99l-2.44-3.74c-1.35.7-2.76 1.46-4.23 2.33l2.49 3.79c1.42-.86 2.77-1.67 4.18-2.38m24.6 14.25 1.25 3.74c1.57-.76 3.14-1.41 4.71-1.9l-1.19-3.58c-1.84.55-3.42 1.15-4.77 1.74M67.78 3.3h.54L67.24 0c-1.68 0-3.41.11-5.2.33l1.03 3.2c1.57-.17 3.14-.23 4.71-.23m20.05 16.91-.22 3.41c1.79.05 3.58.27 5.36.65l.22-3.36c-1.84-.38-3.63-.59-5.36-.7m5.14-11.49.22-3.63c-.49-.27-1.84-.92-5.26-1.9l-.22 3.58c1.79.6 3.53 1.25 5.26 1.95"
                              fill="#fff"
                              fillRule="evenodd"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                        </span>
                        <span className="font-medium text-strong">
                          {'billing'}
                        </span>
                        <span className="text-default">{'3 months ago'}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-start justify-center bg-white/50 pt-28 transition-opacity duration-200">
                  <div className="w-[440px] rounded-xl bg-white p-6 text-sm shadow-[0_0_0_1px_#0121391a,0_12px_32px_-8px_#01213933] transition-[opacity,translate,scale] duration-300 ease-out">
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
                        data-demo-hover=""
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
function DeployFrame3() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="3"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
          <PanelTopBar envHidden />
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
            >
              <div className="relative h-full">
                <div className="flex flex-col items-center px-6 pt-16 transition-opacity duration-300 starting:opacity-0">
                  <div className="w-full max-w-[580px]">
                    <div className="transition-[opacity,translate] duration-500">
                      <span className="text-xl font-medium text-strong">
                        {'Ship your first application'}
                      </span>
                      <p className="mt-2 text-sm text-default">
                        {
                          'Get your application up and running in a few easy steps.'
                        }
                      </p>
                    </div>
                    <div className="mt-6 transition-transform duration-500">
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
                          <g className="transition-[opacity,scale] duration-150 ease-out scale-95 opacity-0">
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
                            <span className="font-medium text-strong">
                              {'Create your application'}
                            </span>
                          </p>
                          <div className="relative">
                            <div className="flex flex-col gap-6 transition-[opacity,translate] duration-300 ease-out">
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
                                className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-10 gap-2 px-4 border border-blue-700 bg-cloud bg-clip-padding text-white after:absolute after:inset-0 after:rounded-[calc(var(--radius-md)-1px)] after:shadow-[inset_0_1px_rgba(255,255,255,0.15)]"
                                data-demo-id="create-application-button"
                              >
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-150 ease-out group-demo-hover:opacity-100 bg-white/10"></div>
                                <span className="relative">
                                  {'Create application'}
                                </span>
                              </div>
                            </div>
                            <div className="absolute inset-0 pt-6 transition-[opacity,translate] duration-300 ease-out translate-y-6 opacity-0">
                              <div className="overflow-hidden rounded-lg border border-slate-light-alpha-6 bg-white p-2">
                                <div className="relative h-56">
                                  <div className="absolute inset-0 transition-[opacity,translate] duration-300 -translate-y-4 opacity-0"></div>
                                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-md border border-slate-light-alpha-6 bg-slate-light-2 transition-[opacity,translate] duration-300 translate-y-4 opacity-0">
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
                                          className="shrink-0 rotate-90 rounded-full shadow-xs size-5"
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
                                        <div className="absolute inset-0 scale-95 opacity-0">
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
                                            <g className="transition-[opacity,scale] duration-150 ease-out scale-95 opacity-0">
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
                                        <span className="absolute inset-0 block transition-[opacity,translate] duration-150 ease-out translate-y-1 opacity-0">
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
                                        <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap ease-out demo-active:scale-[0.97] h-8 px-3 border border-blue-700 bg-cloud bg-clip-padding text-white after:absolute after:inset-0 after:rounded-[calc(var(--radius-md)-1px)] after:shadow-[inset_0_1px_rgba(255,255,255,0.15)] w-fit gap-1 pr-4 pl-2.5 transition-[scale,opacity,filter] duration-300 scale-90 opacity-0 blur-sm">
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
                                      className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-slate-light-alpha-6 bg-white text-strong shadow-xs"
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
                      data-demo-hover=""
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
function DeployFrame4() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="4"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
          <PanelTopBar envHidden />
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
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
                          <g className="transition-[opacity,scale] duration-150 ease-out scale-95 opacity-0">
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
                            <span className="font-medium text-strong">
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
                                data-demo-hover=""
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
                                  <div className="absolute inset-0 transition-[opacity,translate] duration-300">
                                    <div className="[container-type:size] relative size-full overflow-hidden">
                                      <div className="absolute inset-x-0 bottom-0 translate-y-0 font-mono transition-transform duration-[2s] ease-in-out starting:translate-y-[calc(100%-100cqh)]">
                                        <div className="flex gap-3 px-3 py-1 text-[13px] text-default">
                                          <span className="text-slate-light-alpha-9">
                                            {'00:00:00'}
                                          </span>
                                          <span className="whitespace-pre-wrap">
                                            {
                                              'Cloning application source control repository'
                                            }
                                          </span>
                                        </div>
                                        <div className="flex gap-3 px-3 py-1 text-[13px] text-default">
                                          <span className="text-slate-light-alpha-9">
                                            {'00:00:02'}
                                          </span>
                                          <span className="whitespace-pre-wrap">
                                            {
                                              'Using application directory /frontend'
                                            }
                                          </span>
                                        </div>
                                        <div className="flex gap-3 px-3 py-1 text-[13px] text-default">
                                          <span className="text-slate-light-alpha-9">
                                            {'00:00:03'}
                                          </span>
                                          <span className="whitespace-pre-wrap">
                                            {'Creating build environment'}
                                          </span>
                                        </div>
                                        <div className="flex gap-3 px-3 py-1 text-[13px] text-default">
                                          <span className="text-slate-light-alpha-9">
                                            {'00:00:21'}
                                          </span>
                                          <span className="whitespace-pre-wrap">
                                            {
                                              'Running build commands\n\nnpm ci\nnpm run build\n\nadded 412 packages, and audited 413 packages in 7s\n\n> build\n> next build\n\n   ▲ Next.js 16.0.1\n\n   Creating an optimized production build ...\n ✓ Compiled successfully in 9.2s\n ✓ Finished TypeScript in 3.1s\n ✓ Collecting page data in 812ms\n ✓ Generating static pages (20/20) in 1.4s\n ✓ Finalizing page optimization in 24ms\n\nRoute (app)\n┌ ○ /\n├ ○ /_not-found\n├ ○ /about\n├ ƒ /api/auth/[...nextauth]\n├ ƒ /api/webhooks/stripe\n├ ○ /blog\n├ ƒ /blog/[slug]\n├ ○ /changelog\n├ ○ /contact\n├ ƒ /dashboard\n├ ƒ /dashboard/billing\n├ ƒ /dashboard/settings\n├ ƒ /dashboard/team\n├ ƒ /docs/[[...slug]]\n├ ○ /login\n├ ○ /pricing\n├ ○ /privacy\n├ ○ /signup\n├ ○ /sitemap.xml\n└ ○ /terms\n\n○  (Static)   prerendered as static content\nƒ  (Dynamic)  server-rendered on demand'
                                            }
                                          </span>
                                        </div>
                                        <div className="flex gap-3 px-3 py-1 text-[13px] text-default">
                                          <span className="text-slate-light-alpha-9">
                                            {'00:00:38'}
                                          </span>
                                          <span className="whitespace-pre-wrap">
                                            {'Cleaning up environment'}
                                          </span>
                                        </div>
                                        <div className="flex gap-3 px-3 py-1 text-[13px] text-default">
                                          <span className="text-slate-light-alpha-9">
                                            {'00:00:39'}
                                          </span>
                                          <span className="whitespace-pre-wrap">
                                            {'Uploading application...'}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-md border border-slate-light-alpha-6 bg-slate-light-2 transition-[opacity,translate] duration-300 translate-y-4 opacity-0">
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
                                          className="shrink-0 rotate-90 rounded-full shadow-xs size-5"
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
                                        <div className="absolute inset-0 scale-95 opacity-0">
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
                                            <g className="transition-[opacity,scale] duration-150 ease-out scale-95 opacity-0">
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
                                        <span className="absolute inset-0 block transition-[opacity,translate] duration-150 ease-out">
                                          {'Building'}
                                        </span>
                                        <span className="absolute inset-0 block transition-[opacity,translate] duration-150 ease-out translate-y-1 opacity-0">
                                          {'Deployed'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <div className="relative">
                                      <div className="flex h-8 items-center justify-center px-4 text-sm font-medium whitespace-nowrap text-default transition-[scale,opacity,filter] duration-300">
                                        {'Cancel'}
                                      </div>
                                      <div className="absolute inset-0 flex items-center justify-end">
                                        <div className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap ease-out demo-active:scale-[0.97] h-8 px-3 border border-blue-700 bg-cloud bg-clip-padding text-white after:absolute after:inset-0 after:rounded-[calc(var(--radius-md)-1px)] after:shadow-[inset_0_1px_rgba(255,255,255,0.15)] w-fit gap-1 pr-4 pl-2.5 transition-[scale,opacity,filter] duration-300 scale-90 opacity-0 blur-sm">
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
                                      className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-slate-light-alpha-6 bg-white text-strong shadow-xs"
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
function DeployFrame5() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="5"
    >
      <div className="relative flex h-full flex-col font-app-sans">
        <div className="flex min-h-0 flex-1 flex-col mask-b-from-80%">
          <PanelTopBar envHidden />
          <div className="relative mx-2 flex-1 rounded-t-lg border border-slate-light-alpha-4 bg-slate-light-1">
            <div
              className="absolute inset-0"
              style={{ opacity: '1' } as React.CSSProperties}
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
                                      className="group relative flex items-center justify-center overflow-hidden rounded-md text-sm font-medium whitespace-nowrap transition-transform duration-75 ease-out demo-active:scale-[0.97] h-8 gap-1.5 px-3 border border-slate-light-alpha-6 bg-white text-strong shadow-xs"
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
function DeployFrame6() {
  return (
    <div
      className="absolute top-0 left-0 w-(--demo-width,1152px) origin-top-left scale-(--demo-scale) transition-opacity duration-300 starting:opacity-0"
      style={{ height: '720px' } as React.CSSProperties}
      data-hero-panel="6"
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
              style={{ opacity: '1' } as React.CSSProperties}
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
                                      data-demo-hover=""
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
export const DEPLOY_FRAMES: Array<ComponentType> = [
  DeployFrame0,
  DeployFrame1,
  DeployFrame2,
  DeployFrame3,
  DeployFrame4,
  DeployFrame5,
  DeployFrame6,
];
export const DEPLOY_TIMES = [0, 1750, 3400, 4550, 6000, 9400, 12150];

export default DEPLOY_FRAMES;
