// The only place in the client that knows about HTTP and security.
//
// - The session cookie (JSESSIONID) is HttpOnly: the browser sends it on its own,
//   so this code never touches a token.
// - For POST/PUT/DELETE, Spring requires the value of the XSRF-TOKEN cookie
//   to be echoed back in the X-XSRF-TOKEN header (CSRF protection).

export type User = { username: string };

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
};

/** An HTTP error from the server, with the message from its problem-details body. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

function readCookie(name: string): string | undefined {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

/** Returns the CSRF token, asking the server for one the first time. */
async function csrfToken(): Promise<string> {
  let token = readCookie("XSRF-TOKEN");
  if (!token) {
    await fetch("/api/auth/csrf"); // the server answers with a Set-Cookie: XSRF-TOKEN=...
    token = readCookie("XSRF-TOKEN");
  }
  return token ?? "";
}

type Method = "GET" | "POST" | "PUT" | "DELETE";

export async function api<T>(path: string, method: Method = "GET", body?: unknown): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (method !== "GET") headers["X-XSRF-TOKEN"] = await csrfToken();

  const res = await fetch(`/api${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!res.ok) {
    const problem = await res.json().catch(() => null);
    throw new ApiError(res.status, problem?.detail ?? res.statusText);
  }
  return res.status === 204 ? (undefined as T) : res.json();
}
