import { usePuck, type Data } from '@measured/puck';
import { useRef, useState, type ReactNode } from 'react';

type DragMode = 'width-r' | 'width-l' | 'height' | 'pad-top' | 'pad-bottom';

function patchBlockProps(data: Data, id: string, patch: Record<string, unknown>): Data {
  const nextContent = data.content.map((item) =>
    item.props?.id === id ? { ...item, props: { ...item.props, ...patch } } : item
  );
  const nextZones = data.zones
    ? Object.fromEntries(
        Object.entries(data.zones).map(([zoneKey, items]) => [
          zoneKey,
          items.map((item) => (item.props?.id === id ? { ...item, props: { ...item.props, ...patch } } : item)),
        ])
      )
    : undefined;
  return { ...data, content: nextContent, ...(nextZones ? { zones: nextZones } : {}) };
}

const snap8 = (n: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(n / 8) * 8));

export function ResizeFrame({
  id,
  puckProps,
  children,
}: {
  id: string;
  puckProps: Record<string, unknown>;
  children: ReactNode;
}) {
  const { appState, dispatch } = usePuck();
  const boxRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState<{ mode: DragMode; value: number } | null>(null);

  const isSelected = appState.ui.itemSelector?.index !== undefined &&
    (appState.data.content[appState.ui.itemSelector.index]?.props?.id === id || live !== null);

  const startDrag = (mode: DragMode, e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const el = boxRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = Number(puckProps.customWidthPx) || Math.round(rect.width);
    const startH = Number(puckProps.customHeightPx) || Math.round(rect.height);
    const startPT = Number(puckProps.padTopPx) || 0;
    const startPB = Number(puckProps.padBottomPx) || 0;

    let latestVal = 0;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (mode === 'width-r') latestVal = snap8(startW + dx * 2, 280, 1280);
      else if (mode === 'width-l') latestVal = snap8(startW - dx * 2, 280, 1280);
      else if (mode === 'height') latestVal = snap8(startH + dy, 80, 960);
      else if (mode === 'pad-top') latestVal = snap8(startPT + dy, 0, 160);
      else if (mode === 'pad-bottom') latestVal = snap8(startPB - dy, 0, 160);
      setLive({ mode, value: latestVal });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (latestVal > 0 || mode === 'pad-top' || mode === 'pad-bottom') {
        const key =
          mode === 'width-r' || mode === 'width-l'
            ? 'customWidthPx'
            : mode === 'height'
              ? 'customHeightPx'
              : mode === 'pad-top'
                ? 'padTopPx'
                : 'padBottomPx';
        dispatch({
          type: 'setData',
          data: patchBlockProps(appState.data, id, { [key]: latestVal }),
        });
      }
      setLive(null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const previewStyle: React.CSSProperties = {};
  if (live?.mode === 'width-r' || live?.mode === 'width-l') previewStyle.maxWidth = `${live.value}px`;
  if (live?.mode === 'height') previewStyle.minHeight = `${live.value}px`;
  if (live?.mode === 'pad-top') previewStyle.paddingTop = `${live.value}px`;
  if (live?.mode === 'pad-bottom') previewStyle.paddingBottom = `${live.value}px`;

  return (
    <div ref={boxRef} style={previewStyle} className={`group/resize relative mx-auto ${isSelected ? 'ring-1 ring-logo-teal/60' : ''}`}>
      {children}

      {live && (
        <div className="pointer-events-none fixed bottom-4 right-4 z-50 rounded-full bg-deep-navy px-3 py-1 font-mono text-xs font-bold text-white shadow-lg">
          {live.mode.startsWith('width') ? `Width: ${live.value}px` : live.mode === 'height' ? `Min Height: ${live.value}px` : `Padding: ${live.value}px`}
        </div>
      )}

      <button
        type="button"
        title="Drag to adjust top padding"
        onPointerDown={(e) => startDrag('pad-top', e)}
        className="absolute left-1/2 top-0.5 z-20 hidden -translate-x-1/2 cursor-ns-resize rounded-full bg-logo-teal/85 px-2 py-0.5 font-mono text-[9px] font-bold text-white opacity-0 shadow group-hover/resize:block group-hover/resize:opacity-100"
      >
        ↕ pad
      </button>

      <button
        type="button"
        title="Drag to resize min height"
        onPointerDown={(e) => startDrag('height', e)}
        className="absolute bottom-0.5 left-1/2 z-20 hidden -translate-x-1/2 cursor-ns-resize rounded-full bg-deep-navy/85 px-2.5 py-0.5 font-mono text-[9px] font-bold text-white opacity-0 shadow group-hover/resize:block group-hover/resize:opacity-100"
      >
        ↕ height
      </button>

      <button
        type="button"
        title="Drag to resize width"
        onPointerDown={(e) => startDrag('width-l', e)}
        className="absolute left-1 top-1/2 z-20 hidden h-8 w-2 -translate-y-1/2 cursor-ew-resize rounded-full bg-logo-teal/80 opacity-0 shadow group-hover/resize:block group-hover/resize:opacity-100"
      />

      <button
        type="button"
        title="Drag to resize width"
        onPointerDown={(e) => startDrag('width-r', e)}
        className="absolute right-1 top-1/2 z-20 hidden h-8 w-2 -translate-y-1/2 cursor-ew-resize rounded-full bg-logo-teal/80 opacity-0 shadow group-hover/resize:block group-hover/resize:opacity-100"
      />
    </div>
  );
}
