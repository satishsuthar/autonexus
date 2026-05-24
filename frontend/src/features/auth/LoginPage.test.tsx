import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { LoginPage } from "./LoginPage";

vi.mock("./AuthProvider", () => ({
  useAuth: () => ({
    loginWithCredentials: vi.fn(),
    loginWithDemo: vi.fn(),
    error: null,
    isLoading: false
  })
}));

describe("LoginPage", () => {
  it("renders test login controls and demo login", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/email/i)).toHaveValue("admin@autonexus.demo");
    expect(screen.getByLabelText(/password/i)).toHaveValue("Demo@12345");
    expect(screen.getByRole("button", { name: /^login$/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /demo login/i })).toBeInTheDocument();
    expect(screen.getByText(/forgot password/i)).toBeInTheDocument();
  });
});
