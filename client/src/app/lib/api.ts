const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export default async function apiFetch(
  path: string,
  options: RequestInit = {}
) {
  const url = path.startsWith("http") ? path : `${BASE_URL}${path}`;

  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.message || "Something went wrong");
    }

    return res.json().then(data => data.data || data);
  } catch (err) {
    console.error("[apiFetch] EXCEPTION", err);
    throw err;
  }
}