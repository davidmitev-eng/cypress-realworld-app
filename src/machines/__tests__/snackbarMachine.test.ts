import { describe, it, expect } from "vitest";
import { interpret } from "xstate";
import { snackbarMachine, Severities } from "../snackbarMachine";

describe("snackbarMachine", () => {
  it("should start in invisible state", () => {
    expect(snackbarMachine.initialState.value).toBe("invisible");
  });

  it("should transition to visible on SHOW", () => {
    const next = snackbarMachine.transition("invisible", "SHOW");
    expect(next.value).toBe("visible");
  });

  it("should transition to invisible on HIDE", () => {
    const next = snackbarMachine.transition("visible", "HIDE");
    expect(next.value).toBe("invisible");
  });

  it("should not transition from invisible on HIDE (no valid transition)", () => {
    const next = snackbarMachine.transition("invisible", "HIDE");
    expect(next.value).toBe("invisible");
  });

  it("should not transition from visible on SHOW (no valid transition)", () => {
    const next = snackbarMachine.transition("visible", "SHOW");
    expect(next.value).toBe("visible");
  });

  it("should set severity and message context on SHOW", () => {
    const service = interpret(snackbarMachine).start();
    service.send({
      type: "SHOW",
      severity: Severities.success,
      message: "Transaction complete",
    } as any);
    expect(service.state.context).toMatchObject({
      severity: Severities.success,
      message: "Transaction complete",
    });
    service.stop();
  });

  it("should reset context on entering invisible", () => {
    const service = interpret(snackbarMachine).start();
    service.send({
      type: "SHOW",
      severity: Severities.error,
      message: "Something failed",
    } as any);
    service.send({ type: "HIDE" });
    expect(service.state.context).toMatchObject({
      severity: undefined,
      message: undefined,
    });
    service.stop();
  });

  it("should have delayed transition configured for visible state", () => {
    const visibleState = snackbarMachine.states.visible;
    expect(visibleState.config.after).toBeDefined();
    expect(visibleState.config.after![3000]).toBe("invisible");
  });
});
