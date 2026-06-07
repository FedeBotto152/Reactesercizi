import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import GithubUser from "./GithubUser";

describe("GithubUser", () => {
  it("renders github user data", async () => {
    global.fetch = vi.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve({
            name: "The Octocat",
            login: "octocat",
            avatar_url: "https://github.com/octocat.png",
          }),
      })
    );

    render(<GithubUser username="octocat" />);

    await waitFor(() => {
      expect(screen.getByText("The Octocat")).toBeTruthy();
      expect(screen.getByText("octocat")).toBeTruthy();
    });
  });
});