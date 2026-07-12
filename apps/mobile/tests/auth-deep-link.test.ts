import { describe, expect, it } from "vitest";

import { parseAuthDeepLink } from "../src/lib/auth-deep-link";

describe("parseAuthDeepLink", () => {
  it("extracts an implicit recovery session from a fragment", () => {
    expect(
      parseAuthDeepLink(
        "mis-cosas-demo://update-password#access_token=access&refresh_token=refresh&type=recovery",
      ),
    ).toEqual({
      error: null,
      payload: { accessToken: "access", refreshToken: "refresh", type: "recovery" },
    });
  });

  it("combines query and fragment parameters used by Expo links", () => {
    expect(
      parseAuthDeepLink(
        "exp://host/--/update-password?source=email#access_token=a&refresh_token=r",
      ).payload,
    ).toEqual({ accessToken: "a", refreshToken: "r", type: null });
  });

  it("returns a safe structured error without executing URL content", () => {
    expect(
      parseAuthDeepLink(
        "mis-cosas-demo://auth?error_code=otp_expired&error_description=Link+expired",
      ),
    ).toEqual({
      error: { code: "otp_expired", description: "Link expired" },
      payload: null,
    });
  });

  it("ignores unrelated links", () => {
    expect(parseAuthDeepLink("mis-cosas-demo://home")).toEqual({
      error: null,
      payload: null,
    });
  });
});
