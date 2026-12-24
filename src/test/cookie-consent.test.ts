import { describe, it, expect } from "vitest";
import { makeConsent, parseConsent } from "@/lib/cookie-consent";

describe("Cookie choices", () => {
  it("accept enables both optional categories", () => {
    expect(makeConsent(true, true)).toEqual({ necessary: true, statistics: true, marketing: true });
  });
  it("reject keeps necessary storage but disables optional categories", () => {
    expect(makeConsent(false, false)).toEqual({ necessary: true, statistics: false, marketing: false });
  });
  it("preferences save categories independently", () => {
    expect(parseConsent(JSON.stringify(makeConsent(true, false)))).toEqual({ necessary: true, statistics: true, marketing: false });
  });
  it("a first visit or invalid saved consent requires a new choice", () => {
    expect(parseConsent(null)).toBeNull();
    expect(parseConsent('{"necessary":false,"statistics":true,"marketing":true}')).toBeNull();
  });
});