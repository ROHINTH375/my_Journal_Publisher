export const PUBLISHER_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://publishers.crossfieldjournal.org"
).replace(/\/+$/, "");

export const JOURNAL_URL = (
  process.env.NEXT_PUBLIC_JOURNAL_URL ?? "https://crossfieldjournal.org"
).replace(/\/+$/, "");

export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "https://my-journal-be-y94d.onrender.com"
).replace(/\/+$/, "");

export const PUBLISHER_NAME = "CrossField Publishers";
export const JOURNAL_FULL_TITLE = "Crossfield: A Journal of Interdisciplinary Research";
export const CONTACT_EMAIL = "editor@crossfieldjournal.org";
export const PUBLISHER_LOCATION = "Salem district, Tamil Nadu, India";
export const PUBLISHER_ESTABLISHED = "21 December 2026";
export const PUBLISHER_ACTIVITY =
  "Publishing of peer-reviewed scholarly journals, monographs, and academic books";

export function absoluteUrl(path: string = ""): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `${PUBLISHER_SITE_URL}/${trimmed}/` : `${PUBLISHER_SITE_URL}/`;
}

export function resolveFileUrl(fileUrl?: string | null): string | null {
  if (!fileUrl) return null;
  if (/^https?:\/\//i.test(fileUrl)) return fileUrl;
  if (!fileUrl.startsWith("/")) return null;
  return `${API_URL}${fileUrl}`;
}

export function safeExternalUrl(raw?: string | null): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
