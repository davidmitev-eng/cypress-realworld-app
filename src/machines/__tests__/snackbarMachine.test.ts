import { describe, it, expect } from "vitest";
import { snackbarMachine } from "../snackbarMachine";

describe("snackbarMachine", () => {
  it("should have initial state of 'invisible'", () => {
    expect(snackbarMachine.initialState.value).toBe("invisible");
  });

  it("should transition from invisible to visible on SHOW", () => {
    const nextState = snackbarMachine.transition("invisible", "SHOW");
    expect(nextState.value).toBe("visible");
  });

  it("should transition from visible to invisible on HIDE", () => {
    const nextState = snackbarMachine.transition("visible", "HIDE");
    expect(nextState.value).toBe("invisible");
  });

  it("should not transition from invisible on HIDE", () => {
    const nextState = snackbarMachine.transition("invisible", "HIDE");
    expect(nextState.value).toBe("invisible");
  });

  it("should not transition from visible on SHOW", () => {
    const nextState = snackbarMachine.transition("visible", "SHOW");
    expect(nextState.value).toBe("visible");
  });
});
