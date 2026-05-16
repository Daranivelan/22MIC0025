const LOG_API = "http://4.224.186.213/evaluation-service/logs";

type Stack = "backend" | "frontend";
type Level = "debug" | "info" | "warn" | "error" | "fatal";
type Package =
  | "cache"
  | "controller"
  | "cron_job"
  | "db"
  | "domain"
  | "handler"
  | "repository"
  | "route"
  | "service"
  | "api"
  | "component"
  | "hook"
  | "page"
  | "state"
  | "style"
  | "auth"
  | "config"
  | "middleware"
  | "utils";

interface LogResponse {
  logID: string;
  message: string;
}

async function Log(
  stack: Stack,
  level: Level,
  pkg: Package,
  message: string,
): Promise<LogResponse | null> {
  const body = {
    stack,
    level,
    package: pkg,
    message,
  };

  const response = await fetch(LOG_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJkYXJhbml2ZWxhbi52YTIwMjJAdml0c3R1ZGVudC5hYy5pbiIsImV4cCI6MTc3ODkzMzMzOSwiaWF0IjoxNzc4OTMyNDM5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMDdlNDAyNDctZTA0Ni00ZGNhLTlhOTktZTY4ODlhN2RkZDA4IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiZGFyYW5pdmVsYW4gdiBhIiwic3ViIjoiYTNhZDQxNWEtMzc5Yy00MGM1LWFmNGMtMjUyMjMwNWMxZTBmIn0sImVtYWlsIjoiZGFyYW5pdmVsYW4udmEyMDIyQHZpdHN0dWRlbnQuYWMuaW4iLCJuYW1lIjoiZGFyYW5pdmVsYW4gdiBhIiwicm9sbE5vIjoiMjJtaWMwMDI1IiwiYWNjZXNzQ29kZSI6IlNmRnVXZyIsImNsaWVudElEIjoiYTNhZDQxNWEtMzc5Yy00MGM1LWFmNGMtMjUyMjMwNWMxZTBmIiwiY2xpZW50U2VjcmV0IjoielhNVGNBVEdRc1VnclpTcSJ9.c4iCLgq8w4y_z_JM-98dMhQO-dWW2U0yoEvV2IX51zA`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    console.error(
      `Log API returned ${response.status}: ${await response.text()}`,
    );
    return null;
  }

  const data: LogResponse = await response.json();
  return data;
}

export { Log, Stack, Level, Package, LogResponse };
