import { stat } from "fs";
import apiFetch from "./api";

export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  console.info(`[authApi] registerUser START email=${email}`);
  try {
    const data = await apiFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    console.info(`[authApi] registerUser SUCCESS email=${email}`);
    return data; // { user, token }
  } catch (err) {
    console.error(`[authApi] registerUser ERROR email=${email}`, err);
    throw err;
  }
}

export async function loginUser(email: string, password: string) {
  console.log("Login called: ", {
    email,
    password: "[REDACTED]",
  });

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  console.log("Login response status: ", res.status);

  const result = await res.json();
  console.log("Login response body: ", result);

  if (!res.ok) throw new Error(result.message || "Login failed");

  // Backend returns { user, token } at top level
  const user = result.user;
  const token = result.token;

  console.log("User from server: ", user);
  console.log("Token from server: ", token);

  return { user, token };
}

export async function logoutUser(token: string) {
  const short = token ? `${token.slice(0, 6)}...` : "no-token";
  console.info(`[authApi] logoutUser START token=${short}`);
  try {
    const res = await apiFetch("/auth/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    console.info(`[authApi] logoutUser SUCCESS token=${short}`);
    return res;
  } catch (err) {
    console.error(`[authApi] logoutUser ERROR token=${short}`, err);
    throw err;
  }
}
