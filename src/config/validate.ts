export function validate(d: Record<string, unknown>): boolean {
  const s = (k: string) => (typeof d[k] === "string" ? (d[k] as string).trim() : "");
  return s("name").length > 1 && /^\S+@\S+\.\S+$/.test(s("email")) && s("service").length > 0 && s("message").length >= 10 && s("message").length <= 3000;
}
