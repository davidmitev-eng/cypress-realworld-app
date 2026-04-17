import { describe, it, expect } from "vitest";
import { userOnboardingMachine } from "../userOnboardingMachine";

describe("userOnboardingMachine", () => {
  it("should start in stepOne", () => {
    expect(userOnboardingMachine.initialState.value).toBe("stepOne");
  });

  it("should transition stepOne -> stepTwo on NEXT", () => {
    const next = userOnboardingMachine.transition("stepOne", "NEXT");
    expect(next.value).toBe("stepTwo");
  });

  it("should transition stepTwo -> stepThree on NEXT", () => {
    const next = userOnboardingMachine.transition("stepTwo", "NEXT");
    expect(next.value).toBe("stepThree");
  });

  it("should transition stepThree -> done on NEXT", () => {
    const next = userOnboardingMachine.transition("stepThree", "NEXT");
    expect(next.value).toBe("done");
    expect(next.done).toBe(true);
  });

  it("should transition stepTwo -> stepOne on PREV", () => {
    const next = userOnboardingMachine.transition("stepTwo", "PREV");
    expect(next.value).toBe("stepOne");
  });

  it("should transition stepThree -> stepTwo on PREV", () => {
    const next = userOnboardingMachine.transition("stepThree", "PREV");
    expect(next.value).toBe("stepTwo");
  });

  it("should not transition stepOne on PREV (no valid transition)", () => {
    const next = userOnboardingMachine.transition("stepOne", "PREV");
    expect(next.value).toBe("stepOne");
  });

  it("should not allow transitions from done (final state)", () => {
    const next = userOnboardingMachine.transition("done", "NEXT");
    expect(next.value).toBe("done");
  });
});
