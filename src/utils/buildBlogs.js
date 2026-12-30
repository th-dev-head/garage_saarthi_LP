/* global process */
import { API_URL } from "@/src/config/env";

/**
 * Fetch all published blogs from the backend API during static build.
 * In PROD builds (non-localhost API_URL or STRICT_BLOG_BUILD=true), fails the
 * build if the API errors or returns zero blogs so the existing live dist/ is preserved.
 */
export async function fetchPublishedBlogsForBuild(contextLabel) {
  const isLocalApi =
    API_URL.includes("localhost") || API_URL.includes("127.0.0.1");
  const isNoIndexEnv = process.env.NEXT_PUBLIC_NO_INDEX === "true";
  const requireBlogApi =
    process.env.STRICT_BLOG_BUILD === "true" || (!isLocalApi && !isNoIndexEnv);

  try {
    const res = await fetch(`${API_URL}/blogs?limit=all&nocache=1&t=${Date.now()}`, {
      headers: { "x-lp-build": "1" },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const json = await res.json();
    if (!json?.success || !Array.isArray(json.data) || json.data.length === 0) {
      throw new Error("Blog API returned empty or invalid data");
    }
    return json.data;
  } catch (err) {
    if (requireBlogApi) {
      throw new Error(
        `[Build Aborted] ${contextLabel} failed to fetch blogs from ${API_URL}/blogs?limit=all: ${err.message}`
      );
    }
    console.warn(
      `[Local Build] ${contextLabel} using seed fallback (${err.message})`
    );
    return null;
  }
}
