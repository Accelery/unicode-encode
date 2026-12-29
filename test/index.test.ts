import { expect } from "chai";
import { atou, utoa } from "../index";

describe("Unicode-encode", () => {
  it("should encode-decode correctly", () => {
    const startString = "simple string";
    expect(atou(utoa(startString))).to.eql(startString);
  });

  it("encodes large strings without exceeding the argument limit", () => {
    const input = "a".repeat(1_000_000);
    expect(atou(utoa(input))).to.equal(input);
  });

  it("preserves multibyte sequences across byte chunk boundaries", () => {
    const input = "a" + "🌍".repeat(40_000);
    const encoded = utoa(input);
    expect(encoded).to.equal(Buffer.from(input, "utf8").toString("base64"));
    expect(atou(encoded)).to.equal(input);
  });
});
