import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Welcome from "./Welcome";

describe("Welcome", () => {
  it("renders the name passed as prop", () => {
    render(<Welcome name="Federico" />);

    expect(
      screen.getByText("Welcome, Federico")
    ).toBeTruthy();
  });
});