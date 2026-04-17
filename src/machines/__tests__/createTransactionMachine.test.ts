import { describe, it, expect, vi } from "vitest";

vi.mock("../../utils/asyncUtils", () => ({
  httpClient: { post: vi.fn(), get: vi.fn(), patch: vi.fn() },
}));
vi.mock("../../utils/portUtils", () => ({ backendPort: 3001 }));
vi.mock("../../utils/historyUtils", () => ({
  history: { push: vi.fn(), location: { pathname: "/" } },
}));

import { createTransactionMachine } from "../createTransactionMachine";

describe("createTransactionMachine", () => {
  it("should start in stepOne", () => {
    expect(createTransactionMachine.initialState.value).toBe("stepOne");
  });

  it("should transition from stepOne to stepTwo on SET_USERS", () => {
    const nextState = createTransactionMachine.transition("stepOne", {
      type: "SET_USERS",
      sender: { id: "1" },
      receiver: { id: "2" },
    } as any);
    expect(nextState.value).toBe("stepTwo");
  });

  it("should transition from stepTwo to stepThree on CREATE", () => {
    const nextState = createTransactionMachine.transition("stepTwo", "CREATE");
    expect(nextState.value).toBe("stepThree");
  });

  it("should transition from stepThree to stepOne on RESET", () => {
    const nextState = createTransactionMachine.transition("stepThree", "RESET");
    expect(nextState.value).toBe("stepOne");
  });

  it("should not transition from stepOne on CREATE", () => {
    const nextState = createTransactionMachine.transition("stepOne", "CREATE");
    expect(nextState.value).toBe("stepOne");
  });

  it("should not transition from stepThree on SET_USERS", () => {
    const nextState = createTransactionMachine.transition("stepThree", "SET_USERS");
    expect(nextState.value).toBe("stepThree");
  });
});
