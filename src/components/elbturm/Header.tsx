"use client";

import Link from "next/link";
import { links } from "@/content/elbturm/links";
import { useOpenPopup, type PopupContent } from "./PopupProvider";
import styles from "@/styles/elbturm/bars.module.css";

const external = { target: "_blank", rel: "noopener noreferrer" };

const items: PopupContent[] = [
  {
    id: "about",
    title: "about",
    body: (
      <>
        <p>
          Elbturm is a diploma project by Lida Freudenreich and Kaspar Zilian. It was formulated in the span
          of a year at ETH Zurich.
        </p>
        <p>
          It was supervised at the Chair of Tom Emerson, Charlotte Malterre-Barthes and Olaf Gravert. Special
          thanks to Lorenza Donati (ALIAS) and Lucio Crignola (CRRA) who supported us in the project.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "contact",
    body: (
      <>
        <p>
          <a href="https://www.instagram.com/lida_freu/" {...external}>
            Lida Freudenreich
          </a>
          , born in 2000, loves steel trade routes and the arctic.{" "}
          <a href="https://www.instagram.com/kasparzilian/" {...external}>
            Kaspar Zilian
          </a>
          , born in 1998, loves overcomplicated analogies and ornaments. Together they are working on a free
          diploma on burdens.
        </p>
        <p>
          Maybe send us a mail at{" "}
          <a href="mailto:zilianfreudenreich@gmail.com">zilianfreudenreich@gmail.com</a>
        </p>
      </>
    ),
  },
  {
    id: "links",
    title: "links",
    body: (
      <ul>
        {links.map(({ name, url }) => (
          <li key={url}>
            <a href={url} {...external}>
              {name}
            </a>
          </li>
        ))}
      </ul>
    ),
  },
];

export default function Header() {
  const openPopup = useOpenPopup();

  return (
    <header className={styles.header}>
      <h1>Elbturm</h1>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/" prefetch={false}>
          home
        </Link>
        {items.map((item) => (
          <button key={item.id} type="button" onClick={() => openPopup({ ...item, variant: "header" })}>
            {item.title}
          </button>
        ))}
      </nav>
    </header>
  );
}
