import { describe, it, expect, vi } from "vitest";

vi.mock("../../utils/asyncUtils", () => ({
  httpClient: {
    post: vi.fn(),
    get: vi.fn(),
    patch: vi.fn(),
  },
}));

vi.mock("../../utils/historyUtils", () => ({
  history: {
    push: vi.fn(),
    location: { pathname: "/" },
  },
}));

vi.mock("../../utils/portUtils", () => ({
  backendPort: 3001,
}));

describe("authMachine", () => {
  it("should have initial state of 'unauthorized'", async () => {
    const { authMachine } = await import("../authMachine");
    expect(authMachine.initialState.value).toBe("unauthorized");
  });

  it("should transition from unauthorized to loading on LOGIN", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("unauthorized", "LOGIN");
    expect(nextState.value).toBe("loading");
  });

  it("should transition from unauthorized to signup on SIGNUP", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("unauthorized", "SIGNUP");
    expect(nextState.value).toBe("signup");
  });

  it("should transition from unauthorized to google on GOOGLE", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("unauthorized", "GOOGLE");
    expect(nextState.value).toBe("google");
  });

  it("should transition from unauthorized to auth0 on AUTH0", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("unauthorized", "AUTH0");
    expect(nextState.value).toBe("auth0");
  });

  it("should transition from unauthorized to okta on OKTA", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("unauthorized", "OKTA");
    expect(nextState.value).toBe("okta");
  });

  it("should transition from unauthorized to cognito on COGNITO", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("unauthorized", "COGNITO");
    expect(nextState.value).toBe("cognito");
  });

  it("should transition from authorized to updating on UPDATE", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("authorized", "UPDATE");
    expect(nextState.value).toBe("updating");
  });

  it("should transition from authorized to refreshing on REFRESH", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("authorized", "REFRESH");
    expect(nextState.value).toBe("refreshing");
  });

  it("should transition from authorized to logout on LOGOUT", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("authorized", "LOGOUT");
    expect(nextState.value).toBe("logout");
  });

  it("should not transition from unauthorized on invalid event", async () => {
    const { authMachine } = await import("../authMachine");
    const nextState = authMachine.transition("unauthorized", "UPDATE" as any);
    expect(nextState.value).toBe("unauthorized");
  });
});
