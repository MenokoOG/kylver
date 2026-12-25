// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, test } from "vitest";

import { emptyProgress, MAX_PROGRESS_LENGTH, recordCarved, serializeProgress } from "@/domain/progress/progress";

import ProgressPage from "../../app/progress/page";
import { ProgressFile } from "./ProgressFile";
import { progressStore } from "./useProgress";

const KEY = "kylver.progress";
const two = serializeProgress(recordCarved(recordCarved(emptyProgress(), "fehu", 1), "uruz", 2));

function save(text: string) {
  window.localStorage.setItem(KEY, text);
  progressStore.reload();
}
function choose(text: string | Error, size = typeof text === "string" ? text.length : 1) {
  const file = { size, text: () => (typeof text === "string" ? Promise.resolve(text) : Promise.reject(text)) };
  fireEvent.change(screen.getByLabelText("Choose a progress file"), { target: { files: [file] } });
}
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

beforeEach(() => {
  window.localStorage.clear();
  progressStore.reload();
});
afterEach(cleanup);

test("the page waits for the browser before showing anything about progress", () => {
  expect(renderToStaticMarkup(<ProgressPage />)).toContain("Loading your progress.");
});

test("the download holds exactly what is saved", () => {
  save(two);
  render(<ProgressFile />);
  expect(screen.getByRole("status").textContent).toBe("2 of 24 runes carved. 0 reading tests taken.");
  const link = screen.getByRole("link", { name: "Download my progress" });
  expect(link.getAttribute("download")).toBe("kylver-progress.json");
  expect(decodeURIComponent(link.getAttribute("href")?.split(",")[1] ?? "")).toBe(two);
});

test("a good file replaces progress only after the learner agrees", async () => {
  render(<ProgressFile />);
  choose(two);
  await screen.findByText(/The file has 2 carved runes. This browser has 0./);
  expect(window.localStorage.getItem(KEY)).toBeNull();

  click("Use the file");
  expect(screen.getByRole("status").textContent).toBe("Progress restored from the file.");
  expect(window.localStorage.getItem(KEY)).toBe(two);
});

test("a file that is too large is refused without being read", async () => {
  save(two);
  render(<ProgressFile />);
  choose(new Error("must not be read"), MAX_PROGRESS_LENGTH + 1);
  expect((await screen.findByRole("alert")).textContent).toBe("That file is too large to be Kylver progress.");
  expect(window.localStorage.getItem(KEY)).toBe(two);
});

test("each kind of bad file gets its own message and changes nothing", async () => {
  save(two);
  render(<ProgressFile />);
  const cases: [string | Error, string][] = [
    ["not json", "That file isn't a Kylver progress file."],
    [JSON.stringify({ version: 99 }), "That file comes from a newer Kylver. Reload this page and try again."],
    [JSON.stringify({ version: 1, carved: ["fehu", "fehu"], reviews: {}, readingTests: [] }), "That file isn't a Kylver progress file, or it has been changed."],
    [new Error("unreadable"), "That file couldn't be read."],
  ];
  for (const [text, message] of cases) {
    choose(text);
    await waitFor(() => expect(screen.getByRole("alert").textContent).toBe(message));
  }
  expect(window.localStorage.getItem(KEY)).toBe(two);
  expect(screen.queryByRole("button", { name: "Use the file" })).toBeNull();
});

test("choosing no file clears the last message", async () => {
  render(<ProgressFile />);
  choose("not json");
  await screen.findByRole("alert");
  fireEvent.change(screen.getByLabelText("Choose a progress file"), { target: { files: [] } });
  await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
});

test("starting over asks first, and can be called off", () => {
  save(two);
  render(<ProgressFile />);
  click("Clear my progress");
  click("Keep my progress");
  expect(window.localStorage.getItem(KEY)).toBe(two);

  click("Clear my progress");
  click("Yes, clear everything");
  expect(screen.getByRole("status").textContent).toBe("Progress cleared.");
  expect(window.localStorage.getItem(KEY)).toBe(serializeProgress(emptyProgress()));
  expect(screen.getByRole("button", { name: "Clear my progress" })).toHaveProperty("disabled", true);
});

test("damaged progress is never written over from here", () => {
  save("{broken");
  render(<ProgressFile />);
  expect(screen.getByText(/has to be rescued first/)).toBeDefined();
  expect(screen.queryByLabelText("Choose a progress file")).toBeNull();
});
