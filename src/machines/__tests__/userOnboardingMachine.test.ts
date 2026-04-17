import { describe, it, expect } from "vitest";
import { userOnboardingMachine } from "../userOnboardingMachine";

describe("userOnboardingMachine", () => {
  it("should have initial state of 'stepOne'", () => {
    expect(userOnboardingMachine.initialState.value).toBe("stepOne");
  });

  it("should transition from stepOne to stepTwo on NEXT", () => {
    const nextState = userOnboardingMachine.transition("stepOne", "NEXT");
    expect(nextState.value).toBe("stepTwo");
  });

  it("should transition from stepTwo to stepThree on NEXT", () => {
    const nextState = userOnboardingMachine.transition("stepTwo", "NEXT");
    expect(nextState.value).toBe("stepThree");
  });

  it("should transition from stepThree to done on NEXT", () => {
    const nextState = userOnboardingMachine.transition("stepThree", "NEXT");
    expect(nextState.value).toBe("done");
  });

  it("should transition from stepTwo back to stepOne on PREV", () => {
    const nextState = userOnboardingMachine.transition("stepTwo", "PREV");
    expect(nextState.value).toBe("stepOne");
  });

  it("should transition from stepThree back to stepTwo on PREV", () => {
    const nextState = userOnboardingMachine.transition("stepThree", "PREV");
    expect(nextState.value).toBe("stepTwo");
  });

  it("should not transition from stepOne on PREV (stays in stepOne)", () => {
    const nextState = userOnboardingMachine.transition("stepOne", "PREV");
    expect(nextState.value).toBe("stepOne");
  });

  it("should have done as a final state", () => {
    const doneState = userOnboardingMachine.states.done;
    expect(doneState.type).toBe("final");
  });
});
