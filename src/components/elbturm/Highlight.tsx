import type { ReactNode } from "react";
import popups from "@/content/elbturm/popups.json";
import { mediaPath } from "@/lib/paths";
import HighlightButton from "./HighlightButton";

type PopupEntry = { title: string; text: string; image?: string };

type Props = {
  /** Key of the entry in src/content/elbturm/popups.json */
  popup: keyof typeof popups;
  children: ReactNode;
};

/** A highlighted word in the text that opens a popup. */
export default function Highlight({ popup, children }: Props) {
  const { title, text, image }: PopupEntry = popups[popup];
  return (
    <HighlightButton
      content={{
        id: popup,
        title,
        image: image && mediaPath("elbturm", image),
        // The texts are our own and contain simple HTML, such as links and line breaks.
        body: text ? <div dangerouslySetInnerHTML={{ __html: text }} /> : undefined,
      }}
    >
      {children}
    </HighlightButton>
  );
}
