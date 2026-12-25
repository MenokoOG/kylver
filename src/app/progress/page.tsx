import type { Metadata } from "next";

import { ProgressFile } from "@/ui/progress/ProgressFile";
import { ProgressNotice } from "@/ui/progress/ProgressNotice";
import scene from "@/ui/scene/Scene.module.css";

export const metadata: Metadata = { title: "Your progress · Kylver" };

export default function ProgressPage() {
  return (
    <>
      <ProgressNotice />
      <main className={scene.scene}>
        <h1>Your progress</h1>
        <ProgressFile />
      </main>
    </>
  );
}
