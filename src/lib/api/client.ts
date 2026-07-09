import { z } from "zod";

interface FetchJsonOptions extends RequestInit {
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function getApiBaseUrl(): string {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
}

export async function fetchJson<TSchema extends z.ZodType>(
  path: string,
  schema: TSchema,
  options: FetchJsonOptions = {},
): Promise<z.infer<TSchema>> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, options);

  if (!response.ok) {
    throw new ApiError(`Request failed with status ${response.status}`, response.status);
  }

  const json: unknown = await response.json();
  const parsed = schema.safeParse(json);

  if (!parsed.success) {
    throw new ApiError("The product API returned an unexpected response shape.");
  }

  return parsed.data;
}
