import { useRef } from "react";
import type { ImgProps } from "./Img.types";

export function useImg(props: ImgProps) {
  const { photo, onClick } = props;
  const imageRef = useRef<HTMLImageElement>(null);

  const onOpen = () => {
    const image = imageRef.current;
    if (image) onClick({ id: photo.id, image });
  };

  return { imageRef, onOpen };
}
