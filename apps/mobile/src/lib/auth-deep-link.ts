export interface AuthDeepLinkPayload {
  readonly accessToken: string;
  readonly refreshToken: string;
  readonly type: string | null;
}

export interface AuthDeepLinkError {
  readonly code: string | null;
  readonly description: string;
}

export function parseAuthDeepLink(
  url: string,
):
  | { readonly error: AuthDeepLinkError; readonly payload: null }
  | { readonly error: null; readonly payload: AuthDeepLinkPayload | null } {
  const hashStart = url.indexOf("#");
  const queryStart = url.indexOf("?");
  const query =
    queryStart >= 0
      ? url.slice(queryStart + 1, hashStart >= 0 ? hashStart : undefined)
      : "";
  const hash = hashStart >= 0 ? url.slice(hashStart + 1) : "";
  const params = new URLSearchParams([query, hash].filter(Boolean).join("&"));
  const errorDescription = params.get("error_description");

  if (errorDescription !== null) {
    return {
      error: {
        code: params.get("error_code"),
        description: errorDescription.replace(/\+/g, " "),
      },
      payload: null,
    };
  }

  const accessToken = params.get("access_token");
  const refreshToken = params.get("refresh_token");
  if (accessToken === null || refreshToken === null) {
    return { error: null, payload: null };
  }

  return {
    error: null,
    payload: {
      accessToken,
      refreshToken,
      type: params.get("type"),
    },
  };
}
