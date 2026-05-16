import { Log } from "./index";

async function main() {
  await Log("backend", "info", "service", "application started successfully");

  await Log("backend", "debug", "db", "attempting to connect to database");

  await Log("backend", "info", "db", "database connection established");

  await Log("backend", "warn", "handler", "request payload missing optional field: userId");

  await Log("backend", "error", "handler", "received string, expected bool");

  await Log("backend", "fatal", "db", "critical database connection failure");

  await Log("backend", "info", "route", "GET /users route registered");

  await Log("backend", "info", "middleware", "auth middleware applied to protected routes");

  await Log("backend", "debug", "cache", "cache miss for key: user_profile_42");

  await Log("backend", "error", "repository", "failed to fetch user by id: record not found");
}

main();
