import { describe, it, expect } from "vitest";
import { transactionFiltersMachine } from "../transactionFiltersMachine";

describe("transactionFiltersMachine", () => {
  it("should have initial parallel state with dateRange:none and amountRange:none", () => {
    const initialState = transactionFiltersMachine.initialState;
    expect(initialState.value).toEqual({
      dateRange: "none",
      amountRange: "none",
    });
  });

  it("should transition dateRange from none to filter on DATE_FILTER", () => {
    const nextState = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      {
        type: "DATE_FILTER",
        dateRangeStart: "2023-01-01",
        dateRangeEnd: "2023-12-31",
      }
    );
    expect(nextState.value).toEqual({
      dateRange: "filter",
      amountRange: "none",
    });
  });

  it("should transition dateRange from filter back to none on DATE_RESET", () => {
    const filterState = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      {
        type: "DATE_FILTER",
        dateRangeStart: "2023-01-01",
        dateRangeEnd: "2023-12-31",
      }
    );
    const resetState = transactionFiltersMachine.transition(filterState, { type: "DATE_RESET" });
    expect(resetState.value).toEqual({
      dateRange: "none",
      amountRange: "none",
    });
  });

  it("should transition amountRange from none to filter on AMOUNT_FILTER", () => {
    const nextState = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      {
        type: "AMOUNT_FILTER",
        amountMin: "10",
        amountMax: "100",
      }
    );
    expect(nextState.value).toEqual({
      dateRange: "none",
      amountRange: "filter",
    });
  });

  it("should transition amountRange from filter back to none on AMOUNT_RESET", () => {
    const filterState = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      {
        type: "AMOUNT_FILTER",
        amountMin: "10",
        amountMax: "100",
      }
    );
    const resetState = transactionFiltersMachine.transition(filterState, {
      type: "AMOUNT_RESET",
    });
    expect(resetState.value).toEqual({
      dateRange: "none",
      amountRange: "none",
    });
  });

  it("should support both filters active simultaneously", () => {
    let state = transactionFiltersMachine.transition(transactionFiltersMachine.initialState, {
      type: "DATE_FILTER",
      dateRangeStart: "2023-01-01",
      dateRangeEnd: "2023-12-31",
    });
    state = transactionFiltersMachine.transition(state, {
      type: "AMOUNT_FILTER",
      amountMin: "10",
      amountMax: "100",
    });
    expect(state.value).toEqual({
      dateRange: "filter",
      amountRange: "filter",
    });
  });

  it("should set context values on DATE_FILTER", () => {
    const nextState = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      {
        type: "DATE_FILTER",
        dateRangeStart: "2023-01-01",
        dateRangeEnd: "2023-12-31",
      }
    );
    expect(nextState.context).toEqual(
      expect.objectContaining({
        dateRangeStart: "2023-01-01",
        dateRangeEnd: "2023-12-31",
      })
    );
  });

  it("should clear context values on DATE_RESET", () => {
    const filterState = transactionFiltersMachine.transition(
      transactionFiltersMachine.initialState,
      {
        type: "DATE_FILTER",
        dateRangeStart: "2023-01-01",
        dateRangeEnd: "2023-12-31",
      }
    );
    const resetState = transactionFiltersMachine.transition(filterState, { type: "DATE_RESET" });
    expect(resetState.context.dateRangeStart).toBeUndefined();
    expect(resetState.context.dateRangeEnd).toBeUndefined();
  });
});
