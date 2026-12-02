import { describe, expect, test } from "bun:test";
import { isCheesy } from "./cheese.ts";

describe("isCheesy", () => {
  test("returns false for missing or empty text", () => {
    expect(isCheesy(undefined)).toBe(false);
    expect(isCheesy("")).toBe(false);
  });

  test("matches the word cheese in any case", () => {
    expect(isCheesy("cheese")).toBe(true);
    expect(isCheesy("I love cheese")).toBe(true);
    expect(isCheesy("CHEESE")).toBe(true);
    expect(isCheesy("Cheese!")).toBe(true);
    expect(isCheesy("mac and Cheese please")).toBe(true);
  });

  test("matches longer words containing cheese", () => {
    expect(isCheesy("cheeses")).toBe(true);
    expect(isCheesy("cheeseburger")).toBe(true);
  });

  test("does not match unrelated text", () => {
    expect(isCheesy("please pass the salt")).toBe(false);
    expect(isCheesy("hello world")).toBe(false);
  });
});
