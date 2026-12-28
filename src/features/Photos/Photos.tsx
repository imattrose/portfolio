"use client";

import styles from "./Photos.module.css";
import { usePhotos } from "./usePhotos";
import { Img } from "@/components/Img";
import { PhotoViewer } from "@/components/PhotoViewer";
import { Section, Title } from "@/components/Section";

export function Photos() {
  const {
    columns,
    viewer,
    onOpen,
    loadMoreRef,
    onLoadMore,
    isLoading,
    hasError,
    hasMore,
  } = usePhotos();

  return (
    <Section id="photos" className={styles.photos}>
      <div>
        <Title className={styles.title}>Photos</Title>

        <div className={styles.columns}>
          {columns.map((column, index) => (
            <div key={`column-${index}`} className={styles.column}>
              {column.map(photo => (
                <Img
                  key={photo.id}
                  photo={photo}
                  isExpanded={viewer?.selectedPhoto.id === photo.id}
                  onClick={onOpen}
                />
              ))}
            </div>
          ))}
        </div>

        {hasMore && (
          <div className={styles.pagination} aria-live="polite">
            {isLoading && <span>Loading photos…</span>}
            {hasError && <span>Couldn’t load photos. </span>}
            {!isLoading && (
              <button
                ref={loadMoreRef}
                type="button"
                className={styles.loadMore}
                onClick={onLoadMore}
              >
                {hasError ? "Try again" : "Load more photos"}
              </button>
            )}
          </div>
        )}
      </div>

      {viewer && <PhotoViewer {...viewer} />}
    </Section>
  );
}
