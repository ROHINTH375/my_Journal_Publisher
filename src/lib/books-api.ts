"use client";

import { useEffect, useState } from "react";
import { API_URL } from "./site";

export const BOOK_CATEGORIES = [
  "E-Book",
  "Research Monograph",
  "Academic Textbook",
  "Reference Book",
  "Edited Volume",
] as const;

export const BOOK_FORMATS = [
  "E-Book (PDF)",
  "E-Book (EPUB)",
  "E-Book (PDF & EPUB)",
  "Print & E-Book",
] as const;

export type BookAuthor = {
  name: string;
  role: "Author" | "Editor" | "Contributor";
  affiliation: string;
};

export type Book = {
  _id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  authors: BookAuthor[];
  isbn: string;
  edition: string;
  publicationYear: number;
  publishedDate: string;
  pages: number | null;
  language: string;
  subjects: string[];
  synopsis: string;
  tableOfContents: string[];
  format: string;
  openAccess: boolean;
  license: string;
  licenseUrl: string;
  price: string;
  coverUrl: string | null;
  ebookUrl: string | null;
  epubUrl: string | null;
  status?: "draft" | "published";
  createdAt?: string;
  updatedAt?: string;
};

export type EditorSession = {
  _id: string;
  name: string;
  email: string;
  role: string;
};

const TOKEN_STORAGE_KEY = "cf_publisher_admin_token";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  else window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}

export async function adminFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const isFormData = options.body instanceof FormData;
  const token = getStoredToken();
  return fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { "x-auth-token": token } : {}),
      ...options.headers,
    },
  });
}

export async function getCurrentEditor(): Promise<EditorSession | null> {
  const res = await adminFetch("/api/auth/me");
  if (!res.ok) return null;
  return res.json();
}

export function useEditorSession(): EditorSession | null | undefined {
  const [editor, setEditor] = useState<EditorSession | null | undefined>(undefined);
  useEffect(() => {
    let cancelled = false;
    getCurrentEditor()
      .then((res) => {
        if (!cancelled) setEditor(res);
      })
      .catch(() => {
        if (!cancelled) setEditor(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return editor;
}

export async function fetchPublishedBooks(): Promise<Book[]> {
  const res = await fetch(`${API_URL}/api/books`);
  if (!res.ok) throw new Error("Failed to load books catalog");
  return res.json();
}

export async function fetchPublishedBookBySlug(slug: string): Promise<Book | null> {
  const res = await fetch(`${API_URL}/api/books/${encodeURIComponent(slug)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load book details");
  return res.json();
}
