import { useState, useEffect, useRef, useCallback } from "react";
import type { KeyboardEvent, SyntheticEvent } from "react";
import type { PhotoViewerProps } from "./PhotoViewer.types";
import { useSwipe } from "./useSwipe";

function animatePhoto(image: HTMLImageElement, from: DOMRect) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const to = image.getBoundingClientRect();
  if (!to.width || !from.width) return;

  const x = from.left - to.left + (from.width - to.width) / 2;
  const y = from.top - to.top + (from.height - to.height) / 2;
  const scale = from.width / to.width;

  return image.animate(
    [
      { transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})` },
      { transform: "translate3d(0, 0, 0) scale(1)" },
    ],
    { duration: 300, easing: "cubic-bezier(0.25, 0.1, 0.2, 1)" },
  );
}

export function usePhotoViewer(props: PhotoViewerProps) {
  const { photos, selectedPhoto, hasMore, isLoading, hasError, onLoadMore } =
    props;
  const [initialIndex] = useState(() =>
    photos.findIndex(photo => photo.id === selectedPhoto.id),
  );
  const [position, setPosition] = useState(initialIndex);
  const [isOpen, setIsOpen] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);
  const hasNavigatedRef = useRef(false);

  const count = photos.length;
  const canLoop = !hasMore && count > 1;
  const getIndex = (value: number) =>
    canLoop ? ((value % count) + count) % count : value;

  // Keep the last photo visible until the next page arrives.
  const current = canLoop ? position : Math.min(position, count - 1);
  const index = getIndex(current);
  const isLast = index === count - 1;

  useEffect(() => {
    if (isOpen && hasMore && !isLoading && !hasError && index >= count - 2) {
      onLoadMore();
    }
  }, [isOpen, hasMore, isLoading, hasError, index, count, onLoadMore]);

  const onMountPhoto = useCallback(
    (container: HTMLDivElement | null) => {
      if (!container) return;

      // Keep the grid filled while the original image is in the viewer.
      const { image } = selectedPhoto;
      const bounds = image.getBoundingClientRect();
      const thumbnail = image.cloneNode() as HTMLImageElement;
      image.replaceWith(thumbnail);
      container.append(image);
      const animation = hasNavigatedRef.current
        ? undefined
        : animatePhoto(image, bounds);

      return () => {
        animation?.cancel();
        thumbnail.replaceWith(image);
      };
    },
    [selectedPhoto],
  );

  const onAfterEnter = () => setIsExpanded(true);
  const onClose = () => setIsOpen(false);

  const onPhotoLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    if (image.naturalWidth) image.dataset.loaded = "true";
  };

  const onNavigate = (direction: -1 | 1) => {
    if (!canLoop && index === 0 && direction === -1) return;
    if (count === 1 && !hasMore) return;
    if (direction === 1 && isLast && hasError) onLoadMore();

    hasNavigatedRef.current = true;
    viewerRef.current?.focus({ preventScroll: true });
    setPosition(current + direction);
  };

  const onPrevious = () => onNavigate(-1);
  const onNext = () => onNavigate(1);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    if (event.key === "ArrowLeft") onPrevious();
    else onNext();
  };

  const swipe = useSwipe(onPrevious, onNext);

  // The outer slides move into view as the previews slide towards the center.
  const slides = [-2, -1, 0, 1, 2].map(offset => {
    const key = current + offset;
    const photo = photos[getIndex(key)];
    return { key, photo, offset, isSelected: key === initialIndex };
  });

  return {
    viewerRef,
    isOpen,
    isExpanded,
    index,
    slides,
    swipe,
    isLoading: isLast && isLoading,
    hasError: isLast && hasError,
    onMountPhoto,
    onAfterEnter,
    onPhotoLoad,
    onClose,
    onPrevious,
    onNext,
    onKeyDown,
  };
}
