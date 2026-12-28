"use client";

import { apiRequest } from "..";
import type { Photo } from "@/@types/photos";
import { API } from "@/constants/api";

export const getPhotos = async (page = 1, signal?: AbortSignal) => {
  return await apiRequest.get<{
    photos: Photo[];
    total: number;
    hasMore: boolean;
  }>(API.PHOTOS, { params: { page }, signal });
};
