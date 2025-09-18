function toBase64Url(str: string): string {
  let b64: string;
  if (typeof btoa !== "undefined") {
    b64 = btoa(unescape(encodeURIComponent(str)));
  } else {
    // @ts-ignore
    b64 = Buffer.from(str, "utf8").toString("base64");
  }
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export type InitOptions = {
  env: string; // environment public key
  baseUrl?: string; // defaults to window.location.origin
};

export type EvalOptions = {
  userId: string;
  context?: Record<string, unknown>;
};

export class Flagship {
  private env: string;
  private baseUrl: string;

  constructor(opts: InitOptions) {
    this.env = opts.env;
    this.baseUrl = opts.baseUrl || (typeof window !== "undefined" ? window.location.origin : "");
  }

  async get(flag: string, opts: EvalOptions) {
    const ctx = opts.context ? toBase64Url(JSON.stringify(opts.context)) : undefined;
    const url = new URL("/api/eval", this.baseUrl);
    url.searchParams.set("env", this.env);
    url.searchParams.set("flag", flag);
    url.searchParams.set("userId", opts.userId);
    if (ctx) url.searchParams.set("ctx", ctx);
    const res = await fetch(url.toString());
    if (!res.ok) return null;
    return (await res.json()) as { key: string; value: unknown } | null;
  }
}
