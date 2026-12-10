"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useDialogFocus } from "@/hooks/useDialogFocus";
import type { Popup } from "./PopupProvider";
import styles from "@/styles/elbturm/popup.module.css";

const DISMISS_AT = 0.3; // share of the screen width to swipe before it closes

type Props = { popup: Popup; onClose: () => void };

/** A sheet that slides up from below. Swiping it to the left closes it. */
export default function MobilePopup({ popup, onClose }: Props) {
  const { title, image, body } = popup;
  const ref = useDialogFocus<HTMLDivElement>();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0], [-5, 0]);

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={styles.sheet}
        style={{ x, rotate, transformOrigin: "bottom left" }}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.8, right: 0 }}
        onDragEnd={(_, { offset }) => {
          if (offset.x < -window.innerWidth * DISMISS_AT) onClose();
        }}
      >
        <div className={styles.sheetHeader}>
          <h2>{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className={styles.sheetContent}>
          {image && <img className={styles.sheetImage} src={image} alt={title} draggable={false} />}
          {body && <div className={styles.text}>{body}</div>}
        </div>
      </motion.div>
    </>
  );
}
