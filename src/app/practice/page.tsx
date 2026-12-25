import type { Metadata } from "next";

import { Practice } from "@/ui/practice/Practice";
import { ProgressNotice } from "@/ui/progress/ProgressNotice";
import scene from "@/ui/scene/Scene.module.css";

import { content } from "../../../content";

export const metadata: Metadata = { title: "Practice · Kylver" };

export default function PracticePage() {
  return (
    <>
      <ProgressNotice />
      <main className={scene.scene}>
        <h1>Practice</h1>
        <Practice runes={content.runes} />
      </main>
    </>
  );
}
