"use client";

import { useState, type PointerEvent } from "react";
import { motion, useDragControls } from "framer-motion";
import { useDialogFocus } from "@/hooks/useDialogFocus";
import type { Popup } from "./PopupProvider";
import styles from "@/styles/elbturm/popup.module.css";

const START_SIZE = 400;
const MIN_WIDTH = 200;
const MIN_HEIGHT = 150;

type Props = { popup: Popup; onClose: () => void };

/** A window that can be dragged around and resized, with tabs for image and text. */
export default function DesktopPopup({ popup, onClose }: Props) {
  const { title, image, body, variant, position } = popup;
  const ref = useDialogFocus<HTMLDivElement>();
  const dragControls = useDragControls();
  const [tab, setTab] = useState<"image" | "text">(image ? "image" : "text");
  const [size, setSize] = useState({ width: START_SIZE, height: START_SIZE });

  const resize = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const { movementX, movementY } = event;
    setSize(({ width, height }) => ({
      width: Math.max(MIN_WIDTH, width + movementX),
      height: Math.max(MIN_HEIGHT, height + movementY),
    }));
  };

  const tabs = [
    ...(image ? [{ id: "image" as const, label: image.split("/").at(-1) }] : []),
    ...(body ? [{ id: "text" as const, label: title }] : []),
  ];

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-label={title}
      tabIndex={-1}
      className={`${styles.window} ${styles[variant]}`}
      style={{ ...position, ...size }}
      drag
      dragListener={false}
      dragControls={dragControls}
      dragTransition={{ power: 0.3, timeConstant: 500 }}
      onPointerDown={(event) => dragControls.start(event)}
    >
      <div className={styles.titleBar}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          ×
        </button>
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={styles.tab}
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        {tab === "image" ? (
          <img className={styles.image} src={image} alt={title} draggable={false} />
        ) : (
          <div className={styles.text}>{body}</div>
        )}
      </div>

      <div
        className={styles.resizeHandle}
        onPointerDown={(event) => {
          event.stopPropagation();
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={resize}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M0 10L10 10L10 0" fill="none" stroke="currentColor" />
        </svg>
      </div>
    </motion.div>
  );
}
