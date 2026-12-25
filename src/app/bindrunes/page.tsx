import type { Metadata } from "next";

import { BindruneBuilder } from "@/ui/bindrune/BindruneBuilder";
import { BindruneQuiz } from "@/ui/bindrune/BindruneQuiz";
import scene from "@/ui/scene/Scene.module.css";

import { content } from "../../../content";

export const metadata: Metadata = { title: "Bindrunes · Kylver" };

export default function BindrunesPage() {
  return (
    <main className={scene.scene}>
      <h1>Bindrunes</h1>
      <p>A bindrune joins two or more runes into one shape. Read a few, then build your own.</p>
      <p className={scene.meta}>Every bindrune on this page is made by Kylver or by you. None is a copy of a find.</p>
      <section>
        <h2>Read one</h2>
        <BindruneQuiz runes={content.runes} />
      </section>
      <section>
        <h2>Build one</h2>
        <BindruneBuilder runes={content.runes} />
      </section>
    </main>
  );
}
