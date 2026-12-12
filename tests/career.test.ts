import { it, expect } from "vitest";
import { timeline, career } from "@/lib/career";
it("mantém experiências simultâneas em ordem decrescente", () => {
  const a = { ...career[0], start: 2024, id: "a" },
    b = { ...a, start: 2025, id: "b" };
  expect(timeline([a, b])).toEqual([b, a]);
  expect(() => timeline([{ ...a, end: 2023 }])).toThrow();
});
