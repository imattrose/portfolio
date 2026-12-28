import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { createApi } from "unsplash-js";
import "whatwg-fetch";

const PHOTOS_PER_PAGE = 10;

const unsplash = createApi({
  accessKey: process.env.UNSPLASH_ACCESS_KEY!,
  fetch,
  next: { revalidate: 300 },
});

export const GET = async (request: NextRequest) => {
  const page = Number(request.nextUrl.searchParams.get("page") ?? 1);

  if (!Number.isSafeInteger(page) || page < 1) {
    return NextResponse.json({ error: "Invalid page" }, { status: 400 });
  }

  const photos = await unsplash.users.getPhotos({
    username: "mattrose",
    page,
    perPage: PHOTOS_PER_PAGE,
  });

  if (photos.type === "error") {
    return NextResponse.json(
      { error: "Unable to load photos" },
      { status: 502 },
    );
  }

  const { results, total } = photos.response;

  return NextResponse.json({
    total,
    hasMore: results.length > 0 && page * PHOTOS_PER_PAGE < total,
    photos: results.map(
      ({ id, alt_description, width, height, blur_hash, color, urls }) => ({
        id,
        alt: alt_description || "Photo by Matthew Rose",
        width,
        height,
        blurHash: blur_hash!,
        color,
        preview: urls.regular,
        src: urls.full,
      }),
    ),
  });
};
