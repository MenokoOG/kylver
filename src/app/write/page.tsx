import type { Metadata } from "next";

import scene from "@/ui/scene/Scene.module.css";
import { Writer } from "@/ui/writing/Writer";

import { content } from "../../../content";

export const metadata: Metadata = { title: "Write in runes · Kylver" };

export default function WritePage() {
  return (
    <main className={scene.scene}>
      <h1>Write in runes</h1>
      <Writer runes={content.runes} />
    </main>
  );
}
