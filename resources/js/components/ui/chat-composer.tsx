import {
  Fragment,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ComponentType,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from 'react';

import {
  APPROVAL_OPTIONS,
  type ApprovalMode,
  type ChatApp,
  type ChatModel,
} from '../../lib/agent-session';
import { formatBytes } from '../../lib/format';
import { useAgentSession } from '../../lib/use-agent-session';
import './chat-composer.css';

export type { ApprovalMode, ChatApp, ChatModel } from '../../lib/agent-session';

export type ThinkingMode = 'default' | 'off' | 'low' | 'high' | 'max';

const THINKING_OPTIONS: Array<{
  id: ThinkingMode;
  label: string;
  description: string;
}> = [
  {
    id: 'default',
    label: 'Default',
    description: "Use the model's default thinking setting",
  },
  {
    id: 'off',
    label: 'Off',
    description: 'Answer without a thought process',
  },
  {
    id: 'low',
    label: 'Low',
    description: 'Light reasoning before answering',
  },
  {
    id: 'high',
    label: 'High',
    description: 'Balanced reasoning before answering',
  },
  {
    id: 'max',
    label: 'Max',
    description: 'Deepest reasoning before answering',
  },
];

export type ChatAttachment = {
  name: string;
  size: number;
};

export type ChatComposerProps = {
  placeholder?: string;
  models?: ChatModel[];
  dictation?: string;
  attachments?: ChatAttachment[];
  onRemoveAttachment?: (index: number) => void;
  onSend?: (message: string, details: { model: string }) => void;
  onModelChange?: (model: ChatModel) => void;
  onAttach?: (item: string) => void;
  approval?: ApprovalMode;
  onApprovalChange?: (mode: ApprovalMode) => void;
  onLearnMore?: () => void;
  folders?: string[];
  folder?: string | null;
  onFolderChange?: (folder: string | null) => void;
  apps?: ChatApp[];
  connectedApps?: string[];
  onAppsChange?: (connected: string[]) => void;
  foot?: ReactNode;
  tray?: boolean;
  thinking?: ThinkingMode;
  onThinkingChange?: (mode: ThinkingMode) => void;
  streaming?: boolean;
  onStop?: () => void;
};

type ApprovalChoice = {
  id: ApprovalMode;
  label: string;
  description: string;
  Icon: ComponentType;
  tone?: string;
};

type AddItem = {
  id: string;
  label: string;
  description?: string;
  Icon: ComponentType;
};

type AddSection = {
  title: string;
  rows: AddItem[];
};

type MenuRow = {
  id: string;
  label: string;
  description?: string;
  icon?: ReactNode;
  checked?: boolean;
  tone?: string;
};

type MenuSection = {
  title?: string;
  rows: MenuRow[];
};

type MenuProps = {
  open: boolean;
  role?: 'listbox' | 'menu';
  label: string;
  head?: ReactNode;
  sections: MenuSection[];
  anchor: RefObject<HTMLElement | null>;
  container: RefObject<HTMLElement | null>;
  align?: 'start' | 'end';
  width?: number;
  wide?: boolean;
  inline?: boolean;
  onPick: (id: string) => void;
  onClose: (restoreFocus: boolean) => void;
};

type Placement = {
  top: number;
  left: number;
  width: number;
  up: boolean;
  fromTop: number;
  fromLeft: number;
  fromRadius: number;
};

const MIN_LINES = 2;
const MAX_LINES = 4;
const MIRROR_STYLE: CSSProperties = {
  position: 'absolute',
  visibility: 'hidden',
  height: 0,
  minHeight: 0,
  transition: 'none',
  pointerEvents: 'none',
  overflow: 'hidden',
};

const APPROVAL_ICONS: Record<ApprovalMode, ComponentType> = {
  ask: HandIcon,
  auto: ApproveIcon,
  full: ShieldIcon,
};

const approvalOptions: ApprovalChoice[] = APPROVAL_OPTIONS.map((option) => ({
  ...option,
  Icon: APPROVAL_ICONS[option.id],
}));

const defaultAddSections: AddSection[] = [
  {
    title: 'Add',
    rows: [
      { id: 'files', label: 'Files and folders', Icon: AttachIcon },
      { id: 'claude', label: 'Attach Claude', Icon: ClaudeIcon },
      {
        id: 'folder',
        label: 'Work in a folder',
        description: 'Choose a folder for this chat',
        Icon: FolderIcon,
      },
      {
        id: 'goal',
        label: 'Goal',
        description: 'Set a goal to keep working toward',
        Icon: GoalIcon,
      },
      {
        id: 'plan',
        label: 'Plan mode',
        description: 'Turn on plan mode',
        Icon: PlanIcon,
      },
      { id: 'skill', label: 'Record a skill', Icon: SkillIcon },
      {
        id: 'draw',
        label: 'Draw',
        description: 'Sketch a drawing',
        Icon: DrawIcon,
      },
    ],
  },
  {
    title: 'Plugins',
    rows: [
      {
        id: 'documents',
        label: 'Documents',
        description: 'Create and edit documents',
        Icon: () => <DocIcon color="#3e7bfa" />,
      },
      {
        id: 'pdf',
        label: 'PDF',
        description: 'Read, create and verify PDFs',
        Icon: () => <DocIcon color="#e5484d" />,
      },
    ],
  },
];

const strokeIcon = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function ChatComposer({
  placeholder = 'Start by typing...',
  models = [],
  dictation = '',
  attachments = [],
  onRemoveAttachment,
  onSend,
  onModelChange,
  onAttach,
  approval = 'ask',
  onApprovalChange,
  onLearnMore,
  folders = [],
  folder,
  onFolderChange,
  apps = [],
  connectedApps = [],
  onAppsChange,
  foot,
  tray = true,
  thinking = 'default',
  onThinkingChange,
  streaming = false,
  onStop,
}: ChatComposerProps) {
  const { session, state } = useAgentSession({
    models,
    folders,
    apps,
    connectedApps,
    approval,
    folder,
    dictation,
    onSend,
    onModelChange,
    onAttach,
    onApprovalChange,
    onFolderChange,
    onAppsChange,
  });
  const {
    approvalMode,
    planMode,
    message,
    selectedFolder,
    model,
    recording,
    heard,
    trace,
    announcement,
  } = state;
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const bodyRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const mirrorRef = useRef<HTMLTextAreaElement>(null);
  const draftRef = useRef<HTMLDivElement>(null);
  const addBtnRef = useRef<HTMLButtonElement>(null);
  const approvalBtnRef = useRef<HTMLButtonElement>(null);
  const folderBtnRef = useRef<HTMLButtonElement>(null);
  const appsBtnRef = useRef<HTMLButtonElement>(null);
  const thinkingBtnRef = useRef<HTMLButtonElement>(null);
  const modelBtnRef = useRef<HTMLButtonElement>(null);
  const previousModelWidthRef = useRef(0);
  const [approvalMorphed, setApprovalMorphed] = useState(false);
  const [modelMorphed, setModelMorphed] = useState(false);
  const [lines, setLines] = useState(MIN_LINES);

  useLayoutEffect(() => {
    const input = inputRef.current;
    const mirror = mirrorRef.current;
    if (!input || !mirror) return;
    mirror.style.width = `${input.offsetWidth}px`;
    const height = Math.max(
      mirror.scrollHeight,
      heard ? (draftRef.current?.scrollHeight ?? 0) : 0,
    );
    const lineHeight = parseFloat(getComputedStyle(input).lineHeight) || 1;
    setLines(
      Math.min(MAX_LINES, Math.max(MIN_LINES, Math.round(height / lineHeight))),
    );
  }, [message, heard]);

  const toggleMenu = (menu: string) => {
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const handleButtonKeyDown =
    (menu: string) => (event: KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        setOpenMenu(menu);
      }
    };

  const selectFolder = (name: string) => {
    session.selectFolder(name);
    setOpenMenu(null);
    folderBtnRef.current?.focus();
  };

  const toggleApp = (appId: string) => {
    session.toggleApp(appId);
    setOpenMenu(null);
    (tray ? appsBtnRef : addBtnRef).current?.focus();
  };

  const selectApproval = (mode: ApprovalMode) => {
    if (mode !== approvalMode) setApprovalMorphed(true);
    session.selectApproval(mode);
    setOpenMenu(null);
    approvalBtnRef.current?.focus();
  };

  const selectThinking = (mode: ThinkingMode) => {
    onThinkingChange?.(mode);
    setOpenMenu(null);
    thinkingBtnRef.current?.focus();
  };

  const handleAddPick = (id: string) => {
    if (id === 'apps') return setOpenMenu('apps');
    setOpenMenu(null);
    session.pickAdd(id);
    if (id === 'folder' && folders.length > 0 && !foot) {
      return setOpenMenu('folder');
    }
    addBtnRef.current?.focus();
  };

  const openFolderPicker = () => {
    if (folders.length > 0 && !foot) {
      toggleMenu('folder');
      return;
    }
    onAttach?.('folder');
  };

  const selectModel = (next: ChatModel) => {
    if (next.id !== model?.id) setModelMorphed(true);
    session.selectModel(next);
    setOpenMenu(null);
    modelBtnRef.current?.focus();
  };

  useLayoutEffect(() => {
    const el = modelBtnRef.current;
    if (!el) return;
    const width = el.offsetWidth;
    const previous = previousModelWidthRef.current;
    previousModelWidthRef.current = width;
    if (
      !modelMorphed ||
      !previous ||
      Math.abs(previous - width) < 0.5 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    el.animate([{ width: `${previous}px` }, { width: `${width}px` }], {
      duration: 460,
      easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
    });
  }, [model?.id]);

  useEffect(() => {
    if (!recording) return;
    const words = session.recordingWords();
    let count = 0;
    const reveal = window.setInterval(() => {
      count = Math.min(words.length, count + 1);
      session.revealRecording(count);
    }, 320);
    const meter = window.setInterval(() => {
      session.pushTrace(count < words.length);
    }, 120);
    return () => {
      clearInterval(reveal);
      clearInterval(meter);
    };
  }, [recording, session]);

  const startRecording = () => {
    setOpenMenu(null);
    session.startRecording();
  };

  const finishRecording = (keep: boolean) => {
    session.finishRecording(keep);
    inputRef.current?.focus();
  };

  const canSend = session.canSend(attachments.length > 0);

  const send = () => {
    if (streaming) return;
    if (session.send(attachments.length > 0)) {
      inputRef.current?.focus();
    }
  };

  const handleInputKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      send();
    }
  };

  const handleBodyKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape' && recording) {
      event.preventDefault();
      finishRecording(false);
    }
  };

  const handleWritePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest('button, textarea, input')) return;
    event.preventDefault();
    inputRef.current?.focus();
  };

  const activeApproval =
    approvalOptions.find((option) => option.id === approvalMode) ??
    approvalOptions[0];
  const ActiveApprovalIcon = activeApproval.Icon;
  const activeThinking =
    THINKING_OPTIONS.find((option) => option.id === thinking) ??
    THINKING_OPTIONS[0];
  const ModelLogo = model?.Logo;
  const activeFolder = folder ?? selectedFolder;
  const canChooseFolder = folders.length > 0 || Boolean(onAttach);

  const closeAndRestore =
    (ref: RefObject<HTMLButtonElement | null>) => (restoreFocus: boolean) => {
      setOpenMenu(null);
      if (restoreFocus) ref.current?.focus();
    };

  return (
    <div className="ui-ccc" data-tray={tray ? undefined : 'off'}>
      <section
        ref={bodyRef}
        className="ui-ccc__body"
        data-recording={recording}
        style={{ '--ui-ccc-lines': lines } as CSSProperties}
        aria-label="Message composer"
        onKeyDown={handleBodyKeyDown}
      >
        <div className="ui-ccc__write" onPointerDown={handleWritePointerDown}>
          {attachments.length > 0 && (
            <ul className="ui-ccc__attachments" aria-label="Attached files">
              {attachments.map((attachment, index) => (
                <li
                  key={`${attachment.name}-${index}`}
                  className="ui-ccc__attachment"
                >
                  <span className="ui-ccc__attachment-icon" aria-hidden="true">
                    <AttachIcon />
                  </span>
                  <span
                    className="ui-ccc__attachment-name"
                    title={attachment.name}
                    dir="auto"
                  >
                    {attachment.name}
                  </span>
                  <span className="ui-ccc__attachment-size">
                    {formatBytes(attachment.size)}
                  </span>
                  {onRemoveAttachment && (
                    <button
                      type="button"
                      className="ui-ccc__attachment-remove"
                      aria-label={`Remove ${attachment.name}`}
                      title="Remove file"
                      onClick={() => onRemoveAttachment(index)}
                    >
                      <CloseIcon />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
          <div className="ui-ccc__field">
            <textarea
              ref={mirrorRef}
              className="ui-ccc__message"
              value={message}
              readOnly
              tabIndex={-1}
              aria-hidden="true"
              inert
              dir="auto"
              style={MIRROR_STYLE}
            />
            <textarea
              ref={inputRef}
              className="ui-ccc__message"
              value={message}
              onChange={(event) => session.setMessage(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={placeholder}
              aria-label="Message"
              spellCheck={false}
              readOnly={recording}
              dir="auto"
            />
            <div
              ref={draftRef}
              className="ui-ccc__draft"
              aria-hidden="true"
              dir="auto"
            >
              {message}
              {message && heard && !/\s$/.test(message) ? ' ' : ''}
              <span className="ui-ccc__heard">{heard}</span>
            </div>
          </div>
          <div className="ui-ccc__tools">
            <div className="ui-ccc__group">
              <button
                ref={addBtnRef}
                type="button"
                className="ui-ccc__icon-btn"
                aria-label="Add"
                aria-haspopup="menu"
                aria-expanded={openMenu === 'add'}
                onClick={() => toggleMenu('add')}
                onKeyDown={handleButtonKeyDown('add')}
              >
                <AddIcon />
              </button>
              <button
                ref={approvalBtnRef}
                type="button"
                className="ui-ccc__approval"
                data-tone={activeApproval.tone}
                aria-haspopup="listbox"
                aria-expanded={openMenu === 'approval'}
                onClick={() => toggleMenu('approval')}
                onKeyDown={handleButtonKeyDown('approval')}
              >
                <span
                  className="ui-ccc__approval-face"
                  data-morph={approvalMorphed || undefined}
                  key={activeApproval.id}
                >
                  <span className="ui-ccc__approval-icon" aria-hidden="true">
                    <ActiveApprovalIcon />
                  </span>
                  <span className="ui-ccc__approval-text">
                    {activeApproval.label}
                  </span>
                </span>
              </button>
            </div>
            <div className="ui-ccc__swap">
              <div
                className="ui-ccc__group ui-ccc__group--end"
                inert={recording}
              >
                {model && (
                  <button
                    ref={modelBtnRef}
                    type="button"
                    className="ui-ccc__model"
                    aria-haspopup="listbox"
                    aria-expanded={openMenu === 'model'}
                    onClick={() => toggleMenu('model')}
                    onKeyDown={handleButtonKeyDown('model')}
                  >
                    <span
                      className="ui-ccc__model-face"
                      data-morph={modelMorphed || undefined}
                      key={model.id}
                    >
                      {ModelLogo && model.id !== 'auto' && (
                        <span className="ui-ccc__model-logo" aria-hidden="true">
                          <ModelLogo />
                        </span>
                      )}
                      <span
                        className="ui-ccc__model-name"
                        title={model.name}
                        dir="auto"
                      >
                        {model.name}
                      </span>
                    </span>
                    <span className="ui-ccc__chevron" aria-hidden="true">
                      <ChevronIcon />
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  className="ui-ccc__icon-btn"
                  aria-label="Voice input"
                  onClick={startRecording}
                >
                  <MicIcon />
                </button>
                {streaming ? (
                  <button
                    type="button"
                    className="ui-ccc__send ui-ccc__send--stop"
                    aria-label="Stop generating"
                    title="Stop generating"
                    onClick={onStop}
                  >
                    <StopIcon />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="ui-ccc__send"
                    aria-label="Send message"
                    disabled={!canSend}
                    onClick={send}
                  >
                    <ArrowUpIcon />
                  </button>
                )}
              </div>
              <div
                className="ui-ccc__group ui-ccc__group--end ui-ccc__group--voice"
                inert={!recording}
              >
                <span className="ui-ccc__trace" aria-hidden="true">
                  {trace.map((value, index) => (
                    <span
                      key={index}
                      style={{ height: Math.max(2, value * 16) }}
                    />
                  ))}
                </span>
                <button
                  type="button"
                  className="ui-ccc__button"
                  aria-label="Discard recording"
                  onClick={() => finishRecording(false)}
                >
                  <CloseIcon />
                </button>
                <button
                  type="button"
                  className="ui-ccc__send"
                  aria-label="Use recording"
                  onClick={() => finishRecording(true)}
                >
                  <CheckIcon />
                </button>
              </div>
            </div>
          </div>
        </div>
        {tray ? (
          foot ? (
            <div className="ui-ccc__foot" data-custom="">
              {foot}
            </div>
          ) : (
            <div className="ui-ccc__foot">
              {canChooseFolder && (
                <button
                  ref={folderBtnRef}
                  type="button"
                  className="ui-ccc__row ui-ccc__row--folder"
                  aria-haspopup={folders.length > 0 ? 'listbox' : undefined}
                  aria-expanded={
                    folders.length > 0 ? openMenu === 'folder' : undefined
                  }
                  onClick={openFolderPicker}
                  onKeyDown={
                    folders.length > 0
                      ? handleButtonKeyDown('folder')
                      : undefined
                  }
                >
                  <span className="ui-ccc__folder" aria-hidden="true">
                    <FolderColorIcon />
                  </span>
                  <span
                    className="ui-ccc__row-label"
                    title={activeFolder ?? undefined}
                    dir="auto"
                  >
                    {activeFolder
                      ? `Working in ${activeFolder}`
                      : 'Work in a folder'}
                  </span>
                </button>
              )}
              {onThinkingChange && (
                <button
                  ref={thinkingBtnRef}
                  type="button"
                  className="ui-ccc__row ui-ccc__row--thinking"
                  aria-haspopup="listbox"
                  aria-expanded={openMenu === 'thinking'}
                  onClick={() => toggleMenu('thinking')}
                  onKeyDown={handleButtonKeyDown('thinking')}
                >
                  <span className="ui-ccc__thinking-icon" aria-hidden="true">
                    <PlanIcon />
                  </span>
                  <span className="ui-ccc__row-label">
                    Thinking: {activeThinking.label}
                  </span>
                  <span className="ui-ccc__chevron" aria-hidden="true">
                    <ChevronIcon />
                  </span>
                </button>
              )}
              {apps.length > 0 && (
                <button
                  ref={appsBtnRef}
                  type="button"
                  className="ui-ccc__row ui-ccc__row--apps"
                  aria-haspopup="menu"
                  aria-expanded={openMenu === 'apps'}
                  onClick={() => toggleMenu('apps')}
                  onKeyDown={handleButtonKeyDown('apps')}
                >
                  Connect apps
                  <span className="ui-ccc__logos" aria-hidden="true">
                    {apps.slice(0, 3).map((app) => {
                      const AppLogo = app.Logo;
                      return (
                        <span key={app.id} className="ui-ccc__logo">
                          <AppLogo />
                        </span>
                      );
                    })}
                  </span>
                </button>
              )}
            </div>
          )
        ) : null}
        <Menu
          open={openMenu === 'add'}
          role="menu"
          label="Add to the chat"
          inline
          wide
          sections={defaultAddSections.map((section) => ({
            title: section.title,
            rows: section.rows.flatMap((item): MenuRow[] => {
              if (!tray && item.id === 'folder') {
                if (!apps.length) return [];
                const AppLogo = apps[0].Logo;
                return [
                  {
                    id: 'apps',
                    label: 'Connect apps',
                    description: connectedApps.length
                      ? `${connectedApps.length} connected`
                      : undefined,
                    icon: <AppLogo />,
                  },
                ];
              }
              const Icon = item.Icon;
              return [
                {
                  id: item.id,
                  label: item.label,
                  description:
                    item.id === 'plan' && planMode
                      ? 'Turn off plan mode'
                      : item.description,
                  icon: <Icon />,
                  checked: item.id === 'plan' ? planMode : undefined,
                },
              ];
            }),
          }))}
          anchor={addBtnRef}
          container={bodyRef}
          onPick={handleAddPick}
          onClose={closeAndRestore(addBtnRef)}
        />
        <Menu
          open={openMenu === 'approval'}
          label="How should actions be approved?"
          head={
            <Fragment>
              <span>How should actions be approved?</span>
              <button
                type="button"
                className="ui-ccc__menu-link"
                onClick={onLearnMore}
              >
                Learn more
              </button>
            </Fragment>
          }
          width={468}
          align="start"
          sections={[
            {
              rows: approvalOptions.map((option): MenuRow => {
                const Icon = option.Icon;
                return {
                  id: option.id,
                  label: option.label,
                  description: option.description,
                  icon: <Icon />,
                  tone: option.tone,
                  checked: option.id === approvalMode,
                };
              }),
            },
          ]}
          anchor={approvalBtnRef}
          container={bodyRef}
          onPick={(id) => selectApproval(id as ApprovalMode)}
          onClose={closeAndRestore(approvalBtnRef)}
        />
        {model && (
          <Menu
            open={openMenu === 'model'}
            label="Select a model"
            sections={[
              {
                rows: models.map((option): MenuRow => {
                  const Logo = option.Logo;
                  return {
                    id: option.id,
                    label: option.name,
                    description: option.description,
                    icon: Logo ? <Logo /> : undefined,
                    checked: option.id === model.id,
                  };
                }),
              },
            ]}
            anchor={modelBtnRef}
            container={bodyRef}
            onPick={(id) =>
              selectModel(models.find((option) => option.id === id) ?? model)
            }
            onClose={closeAndRestore(modelBtnRef)}
          />
        )}
        {tray && !foot && folders.length > 0 && (
          <Menu
            open={openMenu === 'folder'}
            label="Work in a folder"
            align="start"
            sections={[
              {
                title: 'Work in a folder',
                rows: folders.map((name): MenuRow => ({
                  id: name,
                  label: name,
                  icon: <FolderIcon />,
                  checked: name === activeFolder,
                })),
              },
            ]}
            anchor={folderBtnRef}
            container={bodyRef}
            onPick={selectFolder}
            onClose={closeAndRestore(folderBtnRef)}
          />
        )}
        {onThinkingChange && (
          <Menu
            open={openMenu === 'thinking'}
            label="Thinking"
            align="start"
            sections={[
              {
                title: 'Thinking',
                rows: THINKING_OPTIONS.map((option): MenuRow => ({
                  id: option.id,
                  label: option.label,
                  description: option.description,
                  icon: <PlanIcon />,
                  checked: option.id === thinking,
                })),
              },
            ]}
            anchor={thinkingBtnRef}
            container={bodyRef}
            onPick={(id) => selectThinking(id as ThinkingMode)}
            onClose={closeAndRestore(thinkingBtnRef)}
          />
        )}
        {(!tray || !foot) && apps.length > 0 && (
          <Menu
            open={openMenu === 'apps'}
            role="menu"
            label="Apps"
            align={tray ? undefined : 'start'}
            sections={[
              {
                title: 'Apps',
                rows: apps.map((app): MenuRow => {
                  const AppLogo = app.Logo;
                  return {
                    id: app.id,
                    label: app.name,
                    icon: <AppLogo />,
                    checked: connectedApps.includes(app.id),
                  };
                }),
              },
            ]}
            anchor={tray ? appsBtnRef : addBtnRef}
            container={bodyRef}
            onPick={toggleApp}
            onClose={closeAndRestore(tray ? appsBtnRef : addBtnRef)}
          />
        )}
      </section>
      <p className="ui-ccc__sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}

function getVisibleBounds(container: HTMLElement) {
  for (
    let element = container.parentElement;
    element && element !== document.body;
    element = element.parentElement
  ) {
    const { overflowX, overflowY } = getComputedStyle(element);
    if (overflowX !== 'visible' || overflowY !== 'visible') {
      const rect = element.getBoundingClientRect();
      return {
        top: Math.max(rect.top, 0),
        left: Math.max(rect.left, 0),
        right: Math.min(rect.right, window.innerWidth),
        bottom: Math.min(rect.bottom, window.innerHeight),
      };
    }
  }
  return {
    top: 0,
    left: 0,
    right: window.innerWidth,
    bottom: window.innerHeight,
  };
}

function Menu({
  open,
  role = 'listbox',
  label,
  head,
  sections,
  anchor,
  container,
  align = 'end',
  width = 260,
  wide = false,
  inline = false,
  onPick,
  onClose,
}: MenuProps) {
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rows = sections.flatMap((section) => section.rows);
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState<Placement>({
    top: 0,
    left: 0,
    width,
    up: true,
    fromTop: 0,
    fromLeft: 0,
    fromRadius: 0,
  });
  const [fill, setFill] = useState({ y: 0, h: 0, glide: false });
  const [showFocus, setShowFocus] = useState(false);
  const previousUpRef = useRef(false);
  const [shown, setShown] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [hidden, setHidden] = useState(true);

  const checkMore = () => {
    const panel = panelRef.current;
    if (!panel) return;
    setHasMore(panel.scrollTop + panel.clientHeight < panel.scrollHeight - 2);
  };

  useLayoutEffect(() => {
    if (!open) {
      setShown(false);
      const timeout = window.setTimeout(() => setHidden(true), 320);
      return () => clearTimeout(timeout);
    }
    if (hidden) {
      setHidden(false);
      return;
    }
    if (!anchor.current || !container.current || !panelRef.current) return;
    const anchorRect = anchor.current.getBoundingClientRect();
    const containerRect = container.current.getBoundingClientRect();
    const bounds = getVisibleBounds(container.current);
    const scale =
      containerRect.width /
        (container.current.offsetWidth || containerRect.width) || 1;
    const menuWidth = Math.min(
      wide ? container.current.offsetWidth : width,
      (bounds.right - bounds.left) / scale - 16,
    );
    panelRef.current.style.width = `${menuWidth}px`;
    panelRef.current.style.maxHeight = '';
    const scaledWidth = menuWidth * scale;
    const menuHeight = panelRef.current.offsetHeight * scale;
    const gap = 8 * scale;
    const topShift = wide ? -6 * scale : 0;
    const inset = 8 * scale;
    const origin = wide ? containerRect : anchorRect;
    const aboveSpace = origin.top + topShift - (bounds.top + inset);
    const belowSpace = bounds.bottom - inset - (origin.bottom + gap);
    const opensUp = wide
      ? aboveSpace >= Math.min(menuHeight, 160 * scale) ||
        aboveSpace >= belowSpace
      : aboveSpace >= menuHeight || aboveSpace >= belowSpace;
    const maxHeight = Math.min(
      menuHeight,
      Math.max(0, opensUp ? aboveSpace : belowSpace),
    );
    const clamp = (max: number, min: number, value: number) =>
      Math.max(min, Math.min(max, value));
    const top = clamp(
      opensUp ? origin.top + topShift - maxHeight : origin.bottom + gap,
      bounds.top + inset,
      bounds.bottom - inset - maxHeight,
    );
    const left = clamp(
      wide
        ? containerRect.left
        : align === 'start'
          ? anchorRect.left
          : anchorRect.right - scaledWidth,
      bounds.left + inset,
      bounds.right - inset - scaledWidth,
    );
    const fromLeft = clamp(anchorRect.left - left, 0, scaledWidth - 1) / scale;
    const fromTop =
      (opensUp ? clamp(maxHeight - anchorRect.height, 0, maxHeight - 1) : 0) /
      scale;
    panelRef.current.style.maxHeight = `${maxHeight / scale}px`;
    setPlacement({
      top: (top - containerRect.top) / scale,
      left: (left - containerRect.left) / scale,
      width: menuWidth,
      up: opensUp,
      fromTop,
      fromLeft,
      fromRadius: 6,
    });
    setActive(
      Math.max(
        0,
        rows.findIndex((row) => row.checked),
      ),
    );
    setShowFocus(false);
    setPlacing(true);
  }, [open, hidden]);

  useLayoutEffect(() => {
    if (open && !shown && panelRef.current) {
      getComputedStyle(panelRef.current).getPropertyValue('clip-path');
      setPlacing(false);
      setShown(true);
    }
  }, [placement]);

  useEffect(() => {
    if (shown) {
      panelRef.current?.focus({ preventScroll: true });
      if (panelRef.current?.matches(':focus-visible')) setShowFocus(true);
    }
    checkMore();
  }, [shown]);

  useLayoutEffect(() => {
    const row = rowRefs.current[active];
    if (row) {
      setFill({
        y: row.offsetTop,
        h: row.offsetHeight,
        glide: previousUpRef.current && placement.up,
      });
    }
    const panel = panelRef.current;
    if (row && panel && open) {
      if (row.offsetTop < panel.scrollTop) {
        panel.scrollTop = row.offsetTop - 4;
      } else if (
        row.offsetTop + row.offsetHeight >
        panel.scrollTop + panel.clientHeight
      ) {
        panel.scrollTop =
          row.offsetTop + row.offsetHeight - panel.clientHeight + 4;
      }
    }
    previousUpRef.current = placement.up;
  }, [active, open, placement.up]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target as Node;
      if (
        panelRef.current?.contains(target) ||
        anchor.current?.contains(target)
      ) {
        return;
      }
      onClose(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, onClose, anchor]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const onPanel = event.target === panelRef.current;
    const link = panelRef.current?.querySelector<HTMLElement>(
      '.ui-ccc__menu-head :is(a, button)',
    );
    if (event.key === 'Tab' && link && onPanel !== event.shiftKey) {
      event.preventDefault();
      (onPanel ? link : panelRef.current)?.focus({ preventScroll: true });
      return;
    }
    if (!onPanel && event.key !== 'Tab' && event.key !== 'Escape') return;
    const last = rows.length - 1;
    const next: Record<string, number> = {
      ArrowDown: Math.min(last, active + 1),
      ArrowUp: Math.max(0, active - 1),
      Home: 0,
      End: last,
    };
    if (event.key in next) {
      event.preventDefault();
      setActive(next[event.key]);
      setShowFocus(true);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onPick(rows[active].id);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose(true);
    } else if (event.key === 'Tab') {
      anchor.current?.focus({ preventScroll: true });
      onClose(false);
    }
  };

  let index = -1;

  return (
    <div
      className="ui-ccc__menu"
      data-open={shown}
      data-placing={placing}
      data-up={placement.up}
      data-inline={inline || undefined}
      data-above={(wide && placement.up) || undefined}
      style={
        {
          display: hidden ? 'none' : undefined,
          top: placement.top,
          left: placement.left,
          width: placement.width,
          '--from-top': `${placement.fromTop}px`,
          '--from-left': `${placement.fromLeft}px`,
          '--from-bottom': placement.up
            ? '0px'
            : `calc(100% - ${placement.fromRadius * 2}px)`,
          '--from-radius': `${placement.fromRadius}px`,
        } as CSSProperties
      }
      inert={!shown}
    >
      <div
        ref={panelRef}
        className="ui-ccc__menu-panel"
        role={role}
        tabIndex={-1}
        aria-label={label}
        aria-activedescendant={`${id}-${active}`}
        onKeyDown={handleKeyDown}
        onPointerLeave={() => setShowFocus(false)}
        onScroll={checkMore}
        data-more={hasMore || undefined}
      >
        <span
          className="ui-ccc__menu-fill"
          aria-hidden="true"
          data-glide={fill.glide}
          style={{
            transform: `translateY(${fill.y}px)`,
            height: fill.h,
            opacity: +!!showFocus,
          }}
        />
        {head && <div className="ui-ccc__menu-head">{head}</div>}
        {sections.map((section, sectionIndex) => (
          <div
            key={sectionIndex}
            className="ui-ccc__menu-section"
            role="group"
            aria-label={section.title}
          >
            {section.title && (
              <div className="ui-ccc__menu-title" aria-hidden="true">
                {section.title}
              </div>
            )}
            {section.rows.map((row) => {
              const rowIndex = ++index;
              return (
                <div
                  key={row.id}
                  ref={(element) => {
                    rowRefs.current[rowIndex] = element;
                  }}
                  id={`${id}-${rowIndex}`}
                  role={
                    role === 'listbox'
                      ? 'option'
                      : row.checked === undefined
                        ? 'menuitem'
                        : 'menuitemcheckbox'
                  }
                  aria-selected={role === 'listbox' ? !!row.checked : undefined}
                  aria-checked={
                    role === 'menu' && row.checked !== undefined
                      ? row.checked
                      : undefined
                  }
                  data-checked={row.checked || undefined}
                  data-tone={row.tone}
                  className="ui-ccc__option"
                  onPointerEnter={() => {
                    setActive(rowIndex);
                    setShowFocus(true);
                  }}
                  onClick={() => onPick(row.id)}
                >
                  <span className="ui-ccc__option-logo" aria-hidden="true">
                    {row.icon}
                  </span>
                  <span className="ui-ccc__option-text">
                    <span
                      className="ui-ccc__option-name"
                      title={row.label}
                      dir="auto"
                    >
                      {row.label}
                    </span>
                    {row.description && (
                      <span className="ui-ccc__option-desc" dir="auto">
                        {row.description}
                      </span>
                    )}
                  </span>
                  <span className="ui-ccc__option-check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function AddIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2.5c.28 0 .5.22.5.5v4.5H13a.5.5 0 0 1 0 1H8.5V13a.5.5 0 0 1-1 0V8.5H3a.5.5 0 0 1 0-1h4.5V3c0-.28.22-.5.5-.5Z" />
    </svg>
  );
}

function ApproveIcon() {
  return (
    <svg viewBox="0 0 24 24" {...strokeIcon} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5L10.8 14.8L15.5 9.8" />
    </svg>
  );
}

function AttachIcon() {
  return (
    <svg viewBox="0 0 24 24" {...strokeIcon} aria-hidden="true">
      <path d="M19.5 12.5L12.6 19.4C10.6 21.4 7.4 21.4 5.4 19.4C3.4 17.4 3.4 14.2 5.4 12.2L12.8 4.8C14.1 3.5 16.2 3.5 17.6 4.8C18.9 6.2 18.9 8.3 17.6 9.6L10.4 16.8C9.7 17.5 8.6 17.5 7.9 16.8C7.2 16.1 7.2 15 7.9 14.3L14.5 7.7" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" {...strokeIcon} aria-hidden="true">
      <path d="M3 7.5C3 6.1 4.1 5 5.5 5H9.2C9.9 5 10.5 5.3 11 5.8L12.2 7H18.5C19.9 7 21 8.1 21 9.5V16.5C21 17.9 19.9 19 18.5 19H5.5C4.1 19 3 17.9 3 16.5V7.5Z" />
      <path d="M3 10H21" />
    </svg>
  );
}

function GoalIcon() {
  return (
    <svg viewBox="0 0 24 24" {...strokeIcon} aria-hidden="true">
      <path d="M21 12A9 9 0 1 1 12 3" />
      <path d="M17 12A5 5 0 1 1 12 7" />
      <path d="M12 12L19 5M16 4.5V8H19.5" />
    </svg>
  );
}

function PlanIcon() {
  return (
    <svg viewBox="0 0 24 24" {...strokeIcon} aria-hidden="true">
      <path d="M9 18H15M10 21H14M12 3C8.7 3 6 5.6 6 8.9C6 11.1 7.2 12.6 8.4 13.8C9 14.4 9.4 15.2 9.4 16V16.5H14.6V16C14.6 15.2 15 14.4 15.6 13.8C16.8 12.6 18 11.1 18 8.9C18 5.6 15.3 3 12 3Z" />
    </svg>
  );
}

function SkillIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="8.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="4.6" fill="currentColor" />
    </svg>
  );
}

function DrawIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      {...strokeIcon}
      stroke="#14b8a6"
      aria-hidden="true"
    >
      <path d="M4 15C6 10 8.5 6 10 6.5C12 7.2 6 15 8 16C10 17 13.5 9 15.5 10C17.3 10.9 13 16 14.8 16.8C16 17.3 18 15 20 13" />
      <path d="M4 20H12" />
    </svg>
  );
}

function DocIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6.5 2.5H14L19.5 8V19.5C19.5 20.6 18.6 21.5 17.5 21.5H6.5C5.4 21.5 4.5 20.6 4.5 19.5V4.5C4.5 3.4 5.4 2.5 6.5 2.5Z"
        fill={color}
      />
      <path
        d="M14 2.5V6.5C14 7.3 14.7 8 15.5 8H19.5"
        fill="#fff"
        fillOpacity="0.45"
      />
      <path
        d="M8 13H16M8 16.5H13.5"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HandIcon() {
  return (
    <svg viewBox="0 0 68.155 68.155" fill="none" aria-hidden="true">
      <path
        d="M52.5305 32.6557V24.8463C52.5305 22.1016 54.7555 19.8766 57.5001 19.8766C60.2448 19.8766 62.4698 22.1016 62.4698 24.8463V42.027C62.4698 53.3194 53.3154 62.4735 42.0233 62.4735H34.2388M22.7127 39.7552L15.94 31.8537C14.8314 30.5602 13.2129 29.8159 11.5094 29.8159H11.1235C8.11379 29.8159 5.67395 32.2558 5.67395 35.2655C5.67395 36.3412 5.99241 37.393 6.58919 38.2881L16.4118 53.0221C20.3482 58.9269 26.9753 62.4735 34.0719 62.4735"
        stroke="currentColor"
        strokeWidth="4.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M52.534 24.1378V16.3284C52.534 13.5837 50.3091 11.3588 47.5644 11.3588C44.8197 11.3588 42.5948 13.5837 42.5948 16.3284V29.8174"
        stroke="currentColor"
        strokeWidth="4.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42.5958 29.8198V10.6513C42.5958 7.90661 40.3708 5.68163 37.6262 5.68163C34.8815 5.68163 32.6565 7.90661 32.6565 10.6513V28.4"
        stroke="currentColor"
        strokeWidth="4.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32.6576 28.3975V16.3284C32.6576 13.5837 30.4326 11.3588 27.6879 11.3588C24.9433 11.3588 22.7183 13.5837 22.7183 16.3284V39.7567"
        stroke="currentColor"
        strokeWidth="4.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 66.543 66.543" fill="none" aria-hidden="true">
      <path
        d="M33.2482 22.1795V33.27"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33.5966 43.67H33.2501M33.9432 43.67C33.9432 44.0529 33.633 44.3631 33.2501 44.3631C32.8672 44.3631 32.5569 44.0529 32.5569 43.67C32.5569 43.2871 32.8672 42.9768 33.2501 42.9768C33.633 42.9768 33.9432 43.2871 33.9432 43.67Z"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M58.202 31.0087V22.9595C58.202 18.4124 58.202 16.1389 57.0816 14.6555C55.9612 13.1722 53.4278 12.452 48.3612 11.0118C44.8995 10.0278 41.848 8.84228 39.41 7.76002C36.0859 6.28445 34.4237 5.54666 33.2484 5.54666C32.0728 5.54666 30.4109 6.28445 27.0868 7.76002C24.6487 8.84228 21.5973 10.0278 18.1357 11.0118C13.069 12.452 10.5356 13.1722 9.4152 14.6555C8.29475 16.1389 8.29475 18.4124 8.29475 22.9595V31.0087C8.29475 46.605 22.3319 55.9626 29.3498 59.6666C31.0331 60.5549 31.8748 60.9991 33.2484 60.9991C34.622 60.9991 35.4635 60.5549 37.1467 59.6666C44.1648 55.9626 58.202 46.605 58.202 31.0087Z"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 6.5C7 4.01472 9.01472 2 11.5 2C13.9853 2 16 4.01472 16 6.5V11.5C16 13.9853 13.9853 16 11.5 16C9.01472 16 7 13.9853 7 11.5V6.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 19H11.0828C7.57267 19 4.57706 16.4623 4 13M11.5 19H11.9172C15.4273 19 18.4229 16.4623 19 13M11.5 19V22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" />
    </svg>
  );
}

function ArrowUpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 5.5V19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 11C18 11 13.5811 5.00001 12 5C10.4188 4.99999 6 11 6 11"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FolderColorIcon() {
  return (
    <svg viewBox="0 0 67 67" fill="none" aria-hidden="true">
      <path
        d="M11.17 15.35v15.36h44.67v-6.98c0-3.86-3.13-6.98-6.98-6.98H33.5l-3.93-5.89a5.58 5.58 0 0 0-4.64-2.49h-6.78c-3.86 0-6.98 3.13-6.98 6.98Z"
        fill="#00A1FF"
      />
      <path
        d="M33.5 16.75l-3.93-5.89a5.58 5.58 0 0 0-4.64-2.49h-6.78c-3.86 0-6.98 3.13-6.98 6.98v15.36h44.67v-6.98c0-3.86-3.13-6.98-6.98-6.98H33.5Zm0 0h-9.77"
        stroke="#00A1FF"
        strokeWidth="4.19"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.59 42.38c-1.05-5.26-1.57-7.89-.08-9.67l.31-.34c1.66-1.66 4.59-1.66 10.45-1.66h32.46c5.86 0 8.79 0 10.45 1.66l.31.34c1.49 1.78.97 4.41-.08 9.67-1.51 7.56-2.26 11.34-5.1 13.66l-.6.46c-3.01 2.13-7.23 2.13-15.66 2.13h-11.1c-8.43 0-12.64 0-15.66-2.13l-.6-.46c-2.84-2.32-3.6-6.1-5.1-13.66Z"
        fill="#3CC7FF"
        stroke="#3CC7FF"
        strokeWidth="4.19"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" {...strokeIcon} strokeWidth={2} aria-hidden="true">
      <path d="M5 14L8.5 17.5L19 6.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" {...strokeIcon} aria-hidden="true">
      <path d="M18 6L6.00081 17.9992M17.9992 18L6 6.00085" />
    </svg>
  );
}

function ClaudeIcon() {
  return (
    <svg viewBox="0 0 1200 1200" aria-hidden="true">
      <path
        fill="#D97757"
        d="M 233.959793 800.214905 L 468.644287 668.536987 L 472.590637 657.100647 L 468.644287 650.738403 L 457.208069 650.738403 L 417.986633 648.322144 L 283.892639 644.69812 L 167.597321 639.865845 L 54.926208 633.825623 L 26.577238 627.785339 L 3.3e-05 592.751709 L 2.73832 575.27533 L 26.577238 559.248352 L 60.724873 562.228149 L 136.187973 567.382629 L 249.422867 575.194763 L 331.570496 580.026978 L 453.261841 592.671082 L 472.590637 592.671082 L 475.328857 584.859009 L 468.724915 580.026978 L 463.570557 575.194763 L 346.389313 495.785217 L 219.543671 411.865906 L 153.100723 363.543762 L 117.181267 339.060425 L 99.060455 316.107361 L 91.248367 266.01355 L 123.865784 230.093994 L 167.677887 233.073853 L 178.872513 236.053772 L 223.248367 270.201477 L 318.040283 343.570496 L 441.825592 434.738342 L 459.946411 449.798706 L 467.194672 444.64447 L 468.080597 441.020203 L 459.946411 427.409485 L 392.617493 305.718323 L 320.778564 181.932983 L 288.80542 130.630859 L 280.348999 99.865845 C 277.369171 87.221436 275.194641 76.590698 275.194641 63.624268 L 312.322174 13.20813 L 332.8591 6.604126 L 382.389313 13.20813 L 403.248352 31.328979 L 434.013519 101.71814 L 483.865753 212.537048 L 561.181274 363.221497 L 583.812134 407.919434 L 595.892639 449.315491 L 600.40271 461.959839 L 608.214783 461.959839 L 608.214783 454.711609 L 614.577271 369.825623 L 626.335632 265.61084 L 637.771851 131.516846 L 641.718201 93.745117 L 660.402832 48.483276 L 697.530334 24.000122 L 726.52356 37.852417 L 750.362549 72 L 747.060486 94.067139 L 732.886047 186.201416 L 705.100708 330.52356 L 686.979919 427.167847 L 697.530334 427.167847 L 709.61084 415.087341 L 758.496704 350.174561 L 840.644348 247.490051 L 876.885925 206.738342 L 919.167847 161.71814 L 946.308838 140.29541 L 997.61084 140.29541 L 1035.38269 196.429626 L 1018.469849 254.416199 L 965.637634 321.422852 L 921.825562 378.201538 L 859.006714 462.765259 L 819.785278 530.41626 L 823.409424 535.812073 L 832.75177 534.92627 L 974.657776 504.724915 L 1051.328979 490.872559 L 1142.818848 475.167786 L 1184.214844 494.496582 L 1188.724854 514.147644 L 1172.456421 554.335693 L 1074.604126 578.496765 L 959.838989 601.449829 L 788.939636 641.879272 L 786.845764 643.409485 L 789.261841 646.389343 L 866.255127 653.637634 L 899.194702 655.409424 L 979.812134 655.409424 L 1129.932861 666.604187 L 1169.154419 692.537109 L 1192.671265 724.268677 L 1188.724854 748.429688 L 1128.322144 779.194641 L 1046.818848 759.865845 L 856.590759 714.604126 L 791.355774 698.335754 L 782.335693 698.335754 L 782.335693 703.731567 L 836.69812 756.885986 L 936.322205 846.845581 L 1061.073975 962.81897 L 1067.436279 991.490112 L 1051.409424 1014.120911 L 1034.496704 1011.704712 L 924.885986 929.234924 L 882.604126 892.107544 L 786.845764 811.48999 L 780.483276 811.48999 L 780.483276 819.946289 L 802.550415 852.241699 L 919.087341 1027.409424 L 925.127625 1081.127686 L 916.671204 1098.604126 L 886.469849 1109.154419 L 853.288696 1103.114136 L 785.073914 1007.355835 L 714.684631 899.516785 L 657.906067 802.872498 L 650.979858 806.81897 L 617.476624 1167.704834 L 601.771851 1186.147705 L 565.530212 1200 L 535.328857 1177.046997 L 519.302124 1139.919556 L 535.328857 1066.550537 L 554.657776 970.792053 L 570.362488 894.68457 L 584.536926 800.134277 L 592.993347 768.724976 L 592.429626 766.630859 L 585.503479 767.516968 L 514.22821 865.369263 L 405.825531 1011.865906 L 320.053711 1103.677979 L 299.516815 1111.812256 L 263.919525 1093.369263 L 267.221497 1060.429688 L 287.114136 1031.114136 L 405.825531 880.107361 L 477.422913 786.52356 L 523.651062 732.483276 L 523.328918 724.671265 L 520.590698 724.671265 L 205.288605 929.395935 L 149.154434 936.644409 L 124.993355 914.01355 L 127.973183 876.885986 L 139.409409 864.80542 L 234.201385 799.570435 L 233.879227 799.8927 Z"
      />
    </svg>
  );
}
