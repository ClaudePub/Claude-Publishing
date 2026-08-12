import { NextResponse } from "next/server";
import { SHOWCASE_BOOKS, GENRES, type Genre } from "@/lib/books";

export const dynamic = "force-dynamic";

/**
 * GET /api/books?genre=Business
 * Returns the curated showcase catalogue, optionally filtered by genre.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get("genre") as Genre | null;

  if (genre && genre !== "All" && !GENRES.includes(genre as Genre | "All")) {
    return NextResponse.json(
      { error: "Unknown genre", valid: GENRES },
      { status: 400 }
    );
  }

  const books =
    !genre || genre === "All"
      ? SHOWCASE_BOOKS
      : SHOWCASE_BOOKS.filter((b) => b.genre === genre);

  return NextResponse.json({
    count: books.length,
    genres: GENRES,
    books,
  });
}
