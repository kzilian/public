"use client";

import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { useOpenPopup, type PopupContent } from "./PopupProvider";
import styles from "@/styles/elbturm/page.module.css";

const GAP = 10; // pixels between the word and its popup
const POPUP_WIDTH = 400;

type Props = { content: PopupContent; children: ReactNode };

export default function HighlightButton({ content, children }: Props) {
  const openPopup = useOpenPopup();

  const open = (event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => {
    const word = event.currentTarget.getBoundingClientRect();
    const maxLeft = document.documentElement.clientWidth - POPUP_WIDTH - GAP;
    openPopup({
      ...content,
      variant: "inline",
      position: {
        top: word.bottom + window.scrollY + GAP,
        left: Math.max(GAP, Math.min(word.left, maxLeft)),
      },
    });
  };

  // A real <button> cannot wrap over two lines like the text around it.
  return (
    <span
      role="button"
      tabIndex={0}
      className={styles.highlight}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        open(event);
      }}
    >
      {children}
    </span>
  );
}
