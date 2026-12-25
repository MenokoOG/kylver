import { content } from "../../../content";
import { voiceConfig } from "../voice/config";
import type { TutorDeps } from "./handle";
import { anthropicTutor } from "./model";

/** The real parts, read from the environment on each request. The settings are the rune voices' own. */
export function tutorDeps(): TutorDeps {
  return {
    config: voiceConfig(process.env),
    model: () => anthropicTutor(),
    content,
    now: () => new Date(),
    report: (problem) => console.error(`tutor: ${problem}`),
  };
}
