// Read this on the server. The demo credential stays in the backend environment.
export function isDemoMode(): boolean {
  return process.env.DEMO_MODE?.trim().toLowerCase() === "true";
}
