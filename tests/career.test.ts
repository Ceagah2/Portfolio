import { it, expect } from "vitest";
import { timeline, type Experience } from "@/lib/career";
import { tr } from "@/lib/portfolio";

it("preserva a ordem editorial e aceita experiências simultâneas", () => {
  const first: Experience = {
    id: "first",
    company: "Fixture A",
    start: 2022,
    end: 2025,
    role: tr("Função", "Role", "Función"),
    context: tr("Contexto", "Context", "Contexto"),
    lesson: tr("Lição", "Lesson", "Lección"),
  };
  const second = { ...first, id: "second", start: 2023, end: 2024 };

  expect(timeline([first, second])).toEqual([first, second]);
  expect(() => timeline([{ ...first, end: 2021 }])).toThrow(first.id);
  expect(() => timeline([first, first])).toThrow(first.id);
});
