// Calls to the Simetry backend, from the server only. Without `SIMETRY_API_URL`
// there is no backend to call.
import { readFile } from "node:fs/promises";
import { request } from "node:https";

type Call = {
  method?: "GET" | "POST";
  body?: string;
  language?: string;
};

export async function callSimetryApi(
  path: string,
  { method = "GET", body, language }: Call = {},
) {
  // Only the local stack needs this: it signs its own certificate.
  const caFile = process.env.SIMETRY_API_CA;
  const ca = caFile
    ? await readFile(/* turbopackIgnore: true */ caFile)
    : undefined;
  return new Promise<{ status: number; body: string }>((resolve, reject) => {
    const call = request(
      new URL(path, process.env.SIMETRY_API_URL),
      {
        method,
        ca,
        timeout: 8000,
        headers: {
          ...(body === undefined
            ? {}
            : {
                "Content-Type": "application/json",
                "Content-Length": Buffer.byteLength(body),
              }),
          ...(language ? { "Accept-Language": language } : {}),
        },
      },
      (response) => {
        const chunks: Buffer[] = [];
        response.on("data", (chunk: Buffer) => chunks.push(chunk));
        response.on("error", reject);
        response.on("end", () =>
          resolve({
            status: response.statusCode ?? 0,
            body: Buffer.concat(chunks).toString("utf8"),
          }),
        );
      },
    );
    call.on("timeout", () => call.destroy(new Error("timed out")));
    call.on("error", reject);
    call.end(body);
  });
}
