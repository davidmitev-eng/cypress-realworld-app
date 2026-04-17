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

describe("createTransactionMachine", () => {
  it("should have initial state of 'stepOne'", async () => {
    const { createTransactionMachine } = await import("../createTransactionMachine");
    expect(createTransactionMachine.initialState.value).toBe("stepOne");
  });

  it("should transition from stepOne to stepTwo on SET_USERS", async () => {
    const { createTransactionMachine } = await import("../createTransactionMachine");
    const nextState = createTransactionMachine.transition("stepOne", "SET_USERS");
    expect(nextState.value).toBe("stepTwo");
  });

  it("should transition from stepTwo to stepThree on CREATE", async () => {
    const { createTransactionMachine } = await import("../createTransactionMachine");
    const nextState = createTransactionMachine.transition("stepTwo", "CREATE");
    expect(nextState.value).toBe("stepThree");
  });

  it("should transition from stepThree to stepOne on RESET", async () => {
    const { createTransactionMachine } = await import("../createTransactionMachine");
    const nextState = createTransactionMachine.transition("stepThree", "RESET");
    expect(nextState.value).toBe("stepOne");
  });

  it("should not transition from stepOne on invalid event CREATE", async () => {
    const { createTransactionMachine } = await import("../createTransactionMachine");
    const nextState = createTransactionMachine.transition("stepOne", "CREATE");
    expect(nextState.value).toBe("stepOne");
  });

  it("should not transition from stepThree on SET_USERS", async () => {
    const { createTransactionMachine } = await import("../createTransactionMachine");
    const nextState = createTransactionMachine.transition("stepThree", "SET_USERS");
    expect(nextState.value).toBe("stepThree");
  });
});
