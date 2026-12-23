import { ProgressNotice } from "@/ui/progress/ProgressNotice";
import { Stone } from "@/ui/stone/Stone";

import { content } from "../../content";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      <ProgressNotice />
      <main className={styles.main}>
        <h1>Kylver</h1>
        <p>Learn to read the Elder Futhark.</p>
        <Stone runes={content.runes} />
      </main>
    </>
  );
}
