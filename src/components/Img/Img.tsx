"use client";

import Image from "next/image";
import styles from "./Img.module.css";
import type { ImgProps } from "./Img.types";
import { useImg } from "./useImg";
import { PHOTO_SIZES } from "@/constants/images";

export function Img(props: ImgProps) {
  const { photo, isExpanded } = props;
  const { alt, preview, width, height, color } = photo;
  const { imageRef, onOpen } = useImg(props);

  return (
    <button
      type="button"
      className={styles.wrapper}
      aria-haspopup="dialog"
      aria-expanded={isExpanded}
      style={{ aspectRatio: width / height }}
      onClick={onOpen}
    >
      <Image
        ref={imageRef}
        src={preview}
        width={width}
        height={height}
        sizes={PHOTO_SIZES.thumbnail}
        draggable={false}
        style={{ backgroundColor: color || undefined }}
        alt={alt}
      />
    </button>
  );
}
