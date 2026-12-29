import { env } from "@/app/lib/env";
import { ApiError } from "./errors";

type ApiRequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export async function apiClient<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const baseURL = env.API_URL;

  // Join base URL and API path
  const url = `${baseURL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;

  const headers = new Headers(options.headers);

  headers.set("Accept", "application/json");

  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;

  try {
    response = await fetch(url, {
      ...options,
      headers,
      body:
        options.body !== undefined
          ? JSON.stringify(options.body)
          : undefined,
    });
  } catch {
    throw new ApiError(
      0,
      "Network error. Unable to connect to the server."
    );
  }

  // Check whether the response was successful
  if (!response.ok) {
    let errorBody: unknown;

    try {
      const text = await response.text();

      if (text) {
        try {
          errorBody = JSON.parse(text);
        } catch {
          errorBody = text;
        }
      }
    } catch {
      errorBody = undefined;
    }

    const message =
      typeof errorBody === "object" &&
      errorBody !== null &&
      "message" in errorBody &&
      typeof errorBody.message === "string"
        ? errorBody.message
        : response.statusText || "API request failed";

    throw new ApiError(response.status, message, errorBody);
  }

  // Read successful JSON response
  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}