// import apiFetch from "./api";
import apiFetch from "./api";

export async function fetchProfile(token: string) {
  const short = token ? `${token.slice(0, 6)}...` : "no-token";
  console.info(`[profileApi] fetchProfile START token=${short}`);
  try {
    const data = await apiFetch("/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.info(`[profileApi] fetchProfile SUCCESS token=${short}`);
    return data; // { user }
  } catch (err) {
    console.error(`[profileApi] fetchProfile ERROR token=${short}`, err);
    throw err;
  }
}

export async function updateProfile(
  token: string,
  name: string,
  email: string,
  currentPassword?: string,
  newPassword?: string
) {
  const short = token ? `${token.slice(0, 6)}...` : "no-token";
  console.info(
    `[profileApi] updateProfile START token=${short} email=${email}`
  );

  try {
    const data = await apiFetch("/profile/me", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, email, currentPassword, newPassword }),
    });

    console.info(
      `[profileApi] updateProfile SUCCESS token=${short} email=${email}`
    );
    return data.data; // because backend wraps it under { status, message, data }
  } catch (err) {
    console.error(
      `[profileApi] updateProfile ERROR token=${short} email=${email}`,
      err
    );
    throw err;
  }
}
