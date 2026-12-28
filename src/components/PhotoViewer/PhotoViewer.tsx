"use client";

import Image from "next/image";
import { Dialog, Transition } from "@headlessui/react";
import type { CSSProperties } from "react";
import styles from "./PhotoViewer.module.css";
import type { PhotoViewerProps } from "./PhotoViewer.types";
import { usePhotoViewer } from "./usePhotoViewer";
import { Icon } from "@/components/Icon";
import { PHOTO_SIZES } from "@/constants/images";

export function PhotoViewer(props: PhotoViewerProps) {
  const { photos, total, onLoadMore } = props;
  const {
    viewerRef,
    isOpen,
    isExpanded,
    index,
    slides,
    swipe,
    isLoading,
    hasError,
    onMountPhoto,
    onAfterEnter,
    onPhotoLoad,
    onClose,
    onPrevious,
    onNext,
    onKeyDown,
  } = usePhotoViewer(props);
  const { width, height } = photos[index];

  return (
    <Transition
      appear
      show={isOpen}
      enter={styles.enter}
      enterFrom={styles.opening}
      afterEnter={onAfterEnter}
      afterLeave={props.onClose}
    >
      <Dialog
        ref={viewerRef}
        className={styles.viewer}
        aria-label="Photo viewer"
        onClose={onClose}
        onKeyDown={onKeyDown}
        style={{ "--aspect": width / height } as CSSProperties}
      >
        <button
          type="button"
          className={styles.close}
          aria-label="Close photo viewer"
          onClick={onClose}
          data-autofocus
        >
          <Icon name="Close" />
        </button>

        <div
          className={styles.track}
          style={{ "--drag": `${swipe.offset}px` } as CSSProperties}
          data-dragging={!!swipe.offset}
          onClick={event => {
            if (event.target === event.currentTarget) onClose();
          }}
          {...swipe.handlers}
        >
          {slides.map(({ key, photo, offset, isSelected }) => {
            if (!photo) return null;

            return (
              <div
                key={key}
                className={styles.slide}
                data-offset={offset}
                style={
                  { "--ratio": photo.width / photo.height } as CSSProperties
                }
              >
                {isSelected ? (
                  <div ref={onMountPhoto} aria-hidden={offset !== 0} />
                ) : (
                  <Image
                    src={photo.preview}
                    width={photo.width}
                    height={photo.height}
                    sizes={PHOTO_SIZES.thumbnail}
                    loading="eager"
                    draggable={false}
                    className={styles.photo}
                    onLoad={onPhotoLoad}
                    alt={offset === 0 ? photo.alt : ""}
                  />
                )}
                {isExpanded && Math.abs(offset) <= 1 && (
                  <Image
                    fill
                    src={photo.preview}
                    sizes={PHOTO_SIZES.expanded}
                    loading="eager"
                    draggable={false}
                    className={styles.photo}
                    onLoad={onPhotoLoad}
                    alt=""
                  />
                )}
                {Math.abs(offset) === 1 && (
                  <button
                    type="button"
                    className={styles.preview}
                    aria-label={offset < 0 ? "Previous photo" : "Next photo"}
                    onClick={offset < 0 ? onPrevious : onNext}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.counter} aria-live="polite" aria-atomic="true">
          {hasError && (
            <button type="button" onClick={onLoadMore}>
              Couldn’t load photos. Try again
            </button>
          )}
          {isLoading && <span>Loading photos…</span>}
          {!hasError && !isLoading && (
            <span key={index}>
              {index + 1} <span className={styles.separator}>/</span> {total}
            </span>
          )}
        </div>
      </Dialog>
    </Transition>
  );
}
