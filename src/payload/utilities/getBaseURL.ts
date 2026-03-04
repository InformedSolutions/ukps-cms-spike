export function getBaseURL(origin?: string | null) {
  return process.env.NEXTAUTH_URL || origin || "http://localhost:3000";
}
