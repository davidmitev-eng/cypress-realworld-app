import { describe, it, expect } from "vitest";
import { interpret } from "xstate";
import { transactionFiltersMachine } from "../transactionFiltersMachine";

describe("transactionFiltersMachine", () => {
  it("should start with both filters in none state", () => {
    const initialState = transactionFiltersMachine.initialState;
    expect(initialState.value).toEqual({
      dateRange: "none",
      amountRange: "none",
    });
  });

  it("should transition dateRange to filter on DATE_FILTER", () => {
    const nextState = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      {
        type: "DATE_FILTER",
        dateRangeStart: "2024-01-01",
        dateRangeEnd: "2024-12-31",
      }
    );
    expect(nextState.value).toEqual({
      dateRange: "filter",
      amountRange: "none",
    });
  });

  it("should transition dateRange back to none on DATE_RESET", () => {
    let state = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      { type: "DATE_FILTER", dateRangeStart: "2024-01-01", dateRangeEnd: "2024-12-31" }
    );
    state = transactionFiltersMachine.transition(state, { type: "DATE_RESET" });
    expect(state.value).toEqual({
      dateRange: "none",
      amountRange: "none",
    });
  });

  it("should transition amountRange to filter on AMOUNT_FILTER", () => {
    const nextState = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      { type: "AMOUNT_FILTER", amountMin: "0", amountMax: "1000" }
    );
    expect(nextState.value).toEqual({
      dateRange: "none",
      amountRange: "filter",
    });
  });

  it("should transition amountRange back to none on AMOUNT_RESET", () => {
    let state = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      { type: "AMOUNT_FILTER", amountMin: "0", amountMax: "1000" }
    );
    state = transactionFiltersMachine.transition(state, { type: "AMOUNT_RESET" });
    expect(state.value).toEqual({
      dateRange: "none",
      amountRange: "none",
    });
  });

  it("should allow re-filtering amount while already in filter state", () => {
    let state = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      { type: "AMOUNT_FILTER", amountMin: "0", amountMax: "500" }
    );
    state = transactionFiltersMachine.transition(state, {
      type: "AMOUNT_FILTER",
      amountMin: "100",
      amountMax: "2000",
    });
    expect(state.value).toEqual({
      dateRange: "none",
      amountRange: "filter",
    });
  });

  it("should allow both filters to be active simultaneously", () => {
    let state = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      { type: "DATE_FILTER", dateRangeStart: "2024-01-01", dateRangeEnd: "2024-12-31" }
    );
    state = transactionFiltersMachine.transition(state, {
      type: "AMOUNT_FILTER",
      amountMin: "0",
      amountMax: "1000",
    });
    expect(state.value).toEqual({
      dateRange: "filter",
      amountRange: "filter",
    });
  });

  it("should set context values on DATE_FILTER", () => {
    const service = interpret(transactionFiltersMachine).start();
    service.send({
      type: "DATE_FILTER",
      dateRangeStart: "2024-01-01",
      dateRangeEnd: "2024-12-31",
    } as any);
    expect(service.state.context).toMatchObject({
      dateRangeStart: "2024-01-01",
      dateRangeEnd: "2024-12-31",
    });
    service.stop();
  });

  it("should clear context values on DATE_RESET", () => {
    const service = interpret(transactionFiltersMachine).start();
    service.send({
      type: "DATE_FILTER",
      dateRangeStart: "2024-01-01",
      dateRangeEnd: "2024-12-31",
    } as any);
    service.send({ type: "DATE_RESET" });
    expect(service.state.context).toMatchObject({
      dateRangeStart: undefined,
      dateRangeEnd: undefined,
    });
    service.stop();
  });
});
