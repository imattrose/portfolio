"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { isMobile } from "react-device-detect";
import unionBy from "lodash/unionBy";
import type { PhotosStatus } from "./Photos.types";
import type { Photo } from "@/@types/photos";
import { getPhotos } from "@/services/photos";
import { distributeArrayToColumns } from "@/utils";

export function usePhotos() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<PhotosStatus>("loading");
  const loadMoreRef = useRef<HTMLButtonElement>(null);

  const onLoadMore = () => {
    setStatus("loading");
  };

  useEffect(() => {
    if (status !== "loading") return;

    const controller = new AbortController();
    const { signal } = controller;

    const fetchPhotos = async () => {
      try {
        const result = await getPhotos(page, signal);
        if (signal.aborted) return;

        setPhotos(prevState => unionBy(prevState, result.data.photos, "id"));
        setPage(prevState => prevState + 1);
        setStatus(result.data.hasMore ? "ready" : "done");
      } catch {
        if (!signal.aborted) setStatus("error");
      }
    };

    fetchPhotos();

    return () => controller.abort();
  }, [page, status]);

  useEffect(() => {
    const button = loadMoreRef.current;
    if (status !== "ready" || !button || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && loadMoreRef.current === button) {
          onLoadMore();
        }
      },
      { rootMargin: "0px 0px 240px" },
    );

    observer.observe(button);

    return () => observer.disconnect();
  }, [status]);

  const columns = useMemo(
    () => distributeArrayToColumns(photos, isMobile ? 3 : 5),
    [photos],
  );

  return {
    columns,
    loadMoreRef,
    onLoadMore,
    isLoading: status === "loading",
    hasError: status === "error",
    hasMore: status !== "done",
  };
}
