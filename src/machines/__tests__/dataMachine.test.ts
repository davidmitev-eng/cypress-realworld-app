import { describe, it, expect } from "vitest";
import { dataMachine } from "../dataMachine";

describe("dataMachine", () => {
  const machine = dataMachine("testData");

  it("should have initial state of 'idle'", () => {
    expect(machine.initialState.value).toBe("idle");
  });

  it("should transition from idle to loading on FETCH", () => {
    const nextState = machine.transition("idle", "FETCH");
    expect(nextState.value).toBe("loading");
  });

  it("should transition from idle to creating on CREATE", () => {
    const nextState = machine.transition("idle", "CREATE");
    expect(nextState.value).toBe("creating");
  });

  it("should transition from idle to updating on UPDATE", () => {
    const nextState = machine.transition("idle", "UPDATE");
    expect(nextState.value).toBe("updating");
  });

  it("should transition from idle to deleting on DELETE", () => {
    const nextState = machine.transition("idle", "DELETE");
    expect(nextState.value).toBe("deleting");
  });

  it("should transition from success to loading on FETCH", () => {
    const nextState = machine.transition("success", "FETCH");
    expect(nextState.value).toBe("loading");
  });

  it("should transition from success to creating on CREATE", () => {
    const nextState = machine.transition("success", "CREATE");
    expect(nextState.value).toBe("creating");
  });

  it("should transition from failure to loading on FETCH", () => {
    const nextState = machine.transition("failure", "FETCH");
    expect(nextState.value).toBe("loading");
  });

  it("should evaluate hasData guard to withoutData when results are empty", () => {
    const config = machine.config;
    // @ts-ignore - accessing internal config for guard testing
    const guards = machine.options.guards;
    expect(guards).toBeDefined();

    const hasData = guards!.hasData;
    expect(hasData({ results: [], pageData: {}, message: undefined }, {} as any, {} as any)).toBe(
      false
    );
  });

  it("should evaluate hasData guard to withData when results are non-empty", () => {
    // @ts-ignore
    const guards = machine.options.guards;
    const hasData = guards!.hasData;
    expect(
      hasData({ results: [{ id: 1 }], pageData: {}, message: undefined }, {} as any, {} as any)
    ).toBe(true);
  });

  it("should evaluate hasData guard to withoutData when results are undefined", () => {
    // @ts-ignore
    const guards = machine.options.guards;
    const hasData = guards!.hasData;
    expect(
      hasData({ results: undefined, pageData: {}, message: undefined }, {} as any, {} as any)
    ).toBe(false);
  });
});
