import { describe, it, expect } from "vitest";
import { dataMachine } from "../dataMachine";

describe("dataMachine", () => {
  const machine = dataMachine("test");

  it("should start in idle state", () => {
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
    const nextState = machine.transition({ success: "withData" }, "FETCH");
    expect(nextState.value).toBe("loading");
  });

  it("should transition from success to creating on CREATE", () => {
    const nextState = machine.transition({ success: "withData" }, "CREATE");
    expect(nextState.value).toBe("creating");
  });

  it("should transition from failure to loading on FETCH", () => {
    const nextState = machine.transition("failure", "FETCH");
    expect(nextState.value).toBe("loading");
  });

  it("should not transition from failure on CREATE (no valid transition)", () => {
    const nextState = machine.transition("failure", "CREATE");
    expect(nextState.value).toBe("failure");
  });

  it("hasData guard returns true when results exist", () => {
    const guard = machine.options.guards!.hasData;
    expect(guard({ results: [1, 2], pageData: {} }, {} as any, {} as any)).toBe(true);
  });

  it("hasData guard returns false when results are empty", () => {
    const guard = machine.options.guards!.hasData;
    expect(guard({ results: [], pageData: {} }, {} as any, {} as any)).toBe(false);
  });

  it("hasData guard returns false when results are undefined", () => {
    const guard = machine.options.guards!.hasData;
    expect(guard({ results: undefined, pageData: {} }, {} as any, {} as any)).toBe(false);
  });
});
