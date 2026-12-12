import { render, screen } from "@testing-library/react";
import { it, expect } from "vitest";
import Home from "@/app/(root)/page";
it("identifica o portfólio na região principal", () => {
  render(<Home />);
  expect(
    screen
      .getByRole("main")
      .contains(
        screen.getByRole("heading", { level: 1, name: /ceagah\s*\.dev/ }),
      ),
  ).toBe(true);
});
