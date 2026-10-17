"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence } from "framer-motion";
import EventFocus from "./EventFocus";
import { getEvent, type EventRef } from "@/lib/connections";
import { scrollToElement } from "@/lib/smooth-scroll";

interface FocusApi {
  /** The event currently in the reading panel, if any. */
  focused: EventRef | null;
  /**
   * Opens an event in the reading panel. Pass the originating surface's rect
   * (and element, for focus return) to have the panel travel out of it.
   */
  open: (ref: EventRef, rect?: DOMRect | null, origin?: HTMLElement | null) => void;
}

const FocusContext = createContext<FocusApi>({ focused: null, open: () => {} });

export const useEventFocus = () => useContext(FocusContext);

interface Session {
  current: EventRef;
  /** Where the panel was opened from — it returns there only if still showing it. */
  opener: EventRef;
  rect: DOMRect | null;
  origin: HTMLElement | null;
}

const sameRef = (a: EventRef | null, b: EventRef | null) =>
  !!a && !!b && a.eraId === b.eraId && a.index === b.index;

/**
 * Owns the single reading panel for the whole page. Lives above every era so
 * the panel can step from one era into the next, and so a connection link
 * can open its target event directly instead of just scrolling near it.
 */
export default function EventFocusProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  // `panelOpen` drives AnimatePresence; the session clears only after the
  // exit completes so the originating card stays hidden under the panel.
  const [panelOpen, setPanelOpen] = useState(false);

  const open = useCallback<FocusApi["open"]>((ref, rect = null, origin = null) => {
    setSession({ current: ref, opener: ref, rect, origin });
    setPanelOpen(true);
  }, []);

  const navigate = useCallback((ref: EventRef) => {
    setSession((s) => (s ? { ...s, current: ref } : s));
  }, []);

  const close = useCallback(() => setPanelOpen(false), []);

  const onExitComplete = useCallback(() => {
    setSession((s) => {
      if (s) {
        const returned = sameRef(s.current, s.opener);
        if (returned) {
          s.origin?.focus({ preventScroll: true });
        } else {
          // The reader travelled elsewhere in the thread: land the page on
          // wherever that event lives (its chronicle row, else its era).
          const { eraId, index } = s.current;
          const target =
            document.querySelector<HTMLElement>(`[data-event="${eraId}:${index}"]`) ??
            document.getElementById(`era-${eraId}`);
          if (target) scrollToElement(target, -120);
        }
      }
      return null;
    });
  }, []);

  const api = useMemo<FocusApi>(
    () => ({ focused: panelOpen && session ? session.current : null, open }),
    [panelOpen, session, open]
  );

  // The opener card stays hidden only while the panel is showing it (or
  // returning into it); once the reader moves on, the card reappears.
  const resolved = session ? getEvent(session.current) : null;

  return (
    <FocusContext.Provider value={api}>
      {children}
      <AnimatePresence onExitComplete={onExitComplete}>
        {panelOpen && session && resolved && (
          <EventFocus
            key="event-focus"
            current={session.current}
            era={resolved.era}
            event={resolved.event}
            originRect={sameRef(session.current, session.opener) ? session.rect : null}
            onNavigate={navigate}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </FocusContext.Provider>
  );
}
