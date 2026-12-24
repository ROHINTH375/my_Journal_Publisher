import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const STATIC_ROUTES = ["", "journals", "books", "books/publish", "services", "contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return STATIC_ROUTES.map((route) => ({
    url: absoluteUrl(route),
    changeFrequency: route === "" || route === "books" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
