export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getAllUsers(token: string): Promise<User[]> {
  const short = token ? `${token.slice(0, 6)}...` : "no-token";
  console.info(`[userApi] getAllUsers START token=${short}`);
  try {
    const res = await fetch(`${API_URL}/user`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    if (!res.ok) {
      console.error(
        `[userApi] getAllUsers ERROR token=${short} status=${res.status}`,
        data
      );
      throw new Error(data.message || "Failed to fetch users");
    }
    console.info(
      `[userApi] getAllUsers SUCCESS token=${short} count=${
        Array.isArray(data.data) ? data.data.length : "unknown"
      }`
    );
    return data.data;
  } catch (err) {
    console.error(`[userApi] getAllUsers EXCEPTION token=${short}`, err);
    throw err;
  }
}

export async function getUserById(id: string, token: string): Promise<User> {
  const short = token ? `${token.slice(0, 6)}...` : "no-token";
  console.info(`[userApi] getUserById START id=${id} token=${short}`);
  try {
    const res = await fetch(`${API_URL}/user/${id}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    if (!res.ok) {
      console.error(
        `[userApi] getUserById ERROR id=${id} token=${short} status=${res.status}`,
        data
      );
      throw new Error(data.message || "Failed to fetch user");
    }
    console.info(`[userApi] getUserById SUCCESS id=${id} token=${short}`);
    return data.data;
  } catch (err) {
    console.error(
      `[userApi] getUserById EXCEPTION id=${id} token=${short}`,
      err
    );
    throw err;
  }
}

export async function createUser(
  name: string,
  email: string,
  token: string
): Promise<User> {
  const short = token ? `${token.slice(0, 6)}...` : "no-token";
  console.info(
    `[userApi] createUser START name=${name} email=${email} token=${short}`
  );
  try {
    const res = await fetch(`${API_URL}/user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, email }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error(
        `[userApi] createUser ERROR name=${name} email=${email} token=${short} status=${res.status}`,
        data
      );
      throw new Error(data.message || "Failed to create user");
    }
    console.info(
      `[userApi] createUser SUCCESS id=${data.data?.id} email=${email} token=${short}`
    );
    return data.data;
  } catch (err) {
    console.error(
      `[userApi] createUser EXCEPTION name=${name} email=${email} token=${short}`,
      err
    );
    throw err;
  }
}

export async function updateUser(
  id: string,
  name: string,
  email: string,
  token: string
): Promise<User> {
  const short = token ? `${token.slice(0, 6)}...` : "no-token";
  console.info(
    `[userApi] updateUser START id=${id} email=${email} token=${short}`
  );
  try {
    const res = await fetch(`${API_URL}/user/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ name, email }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error(
        `[userApi] updateUser ERROR id=${id} email=${email} token=${short} status=${res.status}`,
        data
      );
      throw new Error(data.message || "Failed to update user");
    }
    console.info(
      `[userApi] updateUser SUCCESS id=${id} email=${email} token=${short}`
    );
    return data.data;
  } catch (err) {
    console.error(
      `[userApi] updateUser EXCEPTION id=${id} email=${email} token=${short}`,
      err
    );
    throw err;
  }
}

export async function deleteUser(id: string, token: string): Promise<User> {
  const short = token ? `${token.slice(0, 6)}...` : "no-token";
  console.info(`[userApi] deleteUser START id=${id} token=${short}`);
  try {
    const res = await fetch(`${API_URL}/user/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    if (!res.ok) {
      console.error(
        `[userApi] deleteUser ERROR id=${id} token=${short} status=${res.status}`,
        data
      );
      throw new Error(data.message || "Failed to delete user");
    }
    console.info(`[userApi] deleteUser SUCCESS id=${id} token=${short}`);
    return data.data;
  } catch (err) {
    console.error(
      `[userApi] deleteUser EXCEPTION id=${id} token=${short}`,
      err
    );
    throw err;
  }
}
