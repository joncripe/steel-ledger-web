import { expect, test, vi } from "vitest";
import { ApiError, apiFetch } from "./api.ts";

test("requests the path on the configured API and returns the response", async () => {
  const response = new Response();
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchMock);
  const init = { method: "POST" };

  await expect(apiFetch("/members", init)).resolves.toBe(response);
  expect(fetchMock).toHaveBeenCalledWith("https://api.test/members", init);
});

test("throws an ApiError carrying the response when the API reports failure", async () => {
  const response = new Response(null, { status: 401 });
  vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(response));

  const error: unknown = await apiFetch("/members").catch(
    (reason: unknown) => reason,
  );

  expect(error).toBeInstanceOf(ApiError);
  expect(error).toHaveProperty("response", response);
});
