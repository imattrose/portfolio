import type { Image } from "@/@types/image";

export const PHOTO_SIZES = {
  thumbnail: "(max-width: 768px) 33vw, 200px",
  expanded: "76vw",
};

export const AVATAR: Image = {
  src: "avatars/matt",
  width: 640,
  height: 640,
  alt: "Matthew Rose",
};

export const PROJECTS: Record<string, Image> = {
  WEESH: {
    src: "projects/weesh",
    width: 640,
    height: 480,
    alt: "Weesh",
  },
  GIT_EXPO: {
    src: "projects/gitexpo",
    width: 640,
    height: 480,
    alt: "Git explorer",
  },
};

export const IMAGES = {
  AVATAR,
  PROJECTS,
};
