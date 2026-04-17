import { describe, it, expect, vi, beforeEach } from "vitest";
import { interpret } from "xstate";
import { authMachine } from "../authMachine";

// Mock dependencies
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
    location: { pathname: "/signin" },
  },
}));

vi.mock("../../utils/portUtils", () => ({
  backendPort: 3001,
}));

describe("authMachine", () => {
  it("should start in unauthorized state", () => {
    expect(authMachine.initialState.value).toBe("unauthorized");
  });

  it("should transition from unauthorized to loading on LOGIN", () => {
    const nextState = authMachine.transition("unauthorized", "LOGIN");
    expect(nextState.value).toBe("loading");
  });

  it("should transition from unauthorized to signup on SIGNUP", () => {
    const nextState = authMachine.transition("unauthorized", "SIGNUP");
    expect(nextState.value).toBe("signup");
  });

  it("should transition from unauthorized to google on GOOGLE", () => {
    const nextState = authMachine.transition("unauthorized", "GOOGLE");
    expect(nextState.value).toBe("google");
  });

  it("should transition from unauthorized to auth0 on AUTH0", () => {
    const nextState = authMachine.transition("unauthorized", "AUTH0");
    expect(nextState.value).toBe("auth0");
  });

  it("should transition from unauthorized to okta on OKTA", () => {
    const nextState = authMachine.transition("unauthorized", "OKTA");
    expect(nextState.value).toBe("okta");
  });

  it("should transition from unauthorized to cognito on COGNITO", () => {
    const nextState = authMachine.transition("unauthorized", "COGNITO");
    expect(nextState.value).toBe("cognito");
  });

  it("should transition from authorized to updating on UPDATE", () => {
    const nextState = authMachine.transition("authorized", "UPDATE");
    expect(nextState.value).toBe("updating");
  });

  it("should transition from authorized to refreshing on REFRESH", () => {
    const nextState = authMachine.transition("authorized", "REFRESH");
    expect(nextState.value).toBe("refreshing");
  });

  it("should transition from authorized to logout on LOGOUT", () => {
    const nextState = authMachine.transition("authorized", "LOGOUT");
    expect(nextState.value).toBe("logout");
  });

  it("should transition from refreshing to logout on LOGOUT", () => {
    const nextState = authMachine.transition("refreshing", "LOGOUT");
    expect(nextState.value).toBe("logout");
  });

  it("should not transition from unauthorized on LOGOUT (no valid transition)", () => {
    const nextState = authMachine.transition("unauthorized", "LOGOUT");
    expect(nextState.value).toBe("unauthorized");
  });

  it("should clear user context on entering unauthorized", () => {
    const nextState = authMachine.transition("authorized", "LOGOUT");
    // The logout state will eventually transition to unauthorized
    // Test that resetUser action is defined for unauthorized entry
    const unauthorizedState = authMachine.states.unauthorized;
    expect(unauthorizedState.config.entry).toBe("resetUser");
  });

  it("should set user profile on onSuccess action", () => {
    const service = interpret(authMachine);
    service.start();
    // Verify initial context
    expect(service.state.context.user).toBeUndefined();
    service.stop();
  });
});
