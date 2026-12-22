export class ApiError extends Error {
  readonly response: Response;

  constructor(response: Response) {
    super(`API responded ${response.status}`);
    this.name = "ApiError";
    this.response = response;
  }
}

export async function apiFetch(
  path: `/${string}`,
  init?: RequestInit,
): Promise<Response> {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}${path}`,
    init,
  );
  if (!response.ok) throw new ApiError(response);
  return response;
}
