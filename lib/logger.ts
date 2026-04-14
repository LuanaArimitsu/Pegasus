type LogLevel = "info" | "warn" | "error";

export function logEvent(
  level: LogLevel,
  event: string,
  payload: Record<string, unknown> = {},
) {
  const message = JSON.stringify({
    level,
    event,
    payload,
    timestamp: new Date().toISOString(),
  });

  if (level === "error") {
    console.error(message);
    return;
  }

  if (level === "warn") {
    console.warn(message);
    return;
  }

  console.info(message);
}
