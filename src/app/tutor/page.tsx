import type { Metadata } from "next";

import styles from "@/ui/site/Site.module.css";
import { Tutor } from "@/ui/tutor/Tutor";

export const metadata: Metadata = { title: "Ask the tutor · Kylver" };

/** The page is prebuilt. Only a question needs the server, and the lessons never do. */
export default function TutorPage() {
  return (
    <main className={styles.page}>
      <h1>Ask the tutor</h1>
      <Tutor />
    </main>
  );
}
