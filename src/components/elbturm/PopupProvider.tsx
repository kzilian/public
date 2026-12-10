"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import DesktopPopup from "./DesktopPopup";
import MobilePopup from "./MobilePopup";

export type PopupContent = {
  id: string;
  title: string;
  /** Path of an image, shown in a tab of its own on desktop */
  image?: string;
  body?: ReactNode;
};

export type Popup = PopupContent & {
  /** "header": white window in the middle. "inline": black window below a highlighted word. */
  variant: "header" | "inline";
  /** Page coordinates, for the inline variant */
  position?: { top: number; left: number };
};

const OpenPopupContext = createContext<(popup: Popup) => void>(() => {});

export const useOpenPopup = () => useContext(OpenPopupContext);

/** Keeps track of the open popups: any number on desktop, one at a time on phones. */
export default function PopupProvider({ children }: { children: ReactNode }) {
  const [popups, setPopups] = useState<Popup[]>([]);
  const isMobile = useMediaQuery("(max-width: 768px)");
  const current = popups.at(-1);

  const open = useCallback((popup: Popup) => {
    setPopups((all) => [...all.filter(({ id }) => id !== popup.id), popup]);
  }, []);
  const close = useCallback((id: string) => {
    setPopups((all) => all.filter((popup) => popup.id !== id));
  }, []);
  const closeAll = useCallback(() => setPopups([]), []);

  const anyOpen = popups.length > 0;
  useEffect(() => {
    if (!anyOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPopups((all) => all.slice(0, -1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [anyOpen]);

  const lockScroll = isMobile && anyOpen;
  useEffect(() => {
    if (!lockScroll) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [lockScroll]);

  return (
    <OpenPopupContext value={open}>
      {children}
      {!isMobile &&
        popups.map((popup) => <DesktopPopup key={popup.id} popup={popup} onClose={() => close(popup.id)} />)}
      <AnimatePresence>
        {isMobile && current && <MobilePopup key="sheet" popup={current} onClose={closeAll} />}
      </AnimatePresence>
    </OpenPopupContext>
  );
}
