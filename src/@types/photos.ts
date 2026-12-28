export type Photo = {
  id: string;
  alt: string;
  width: number;
  height: number;
  blurHash?: string;
  color: string | null;
  preview: string;
  src: string;
};

export type SelectedPhoto = {
  id: string;
  image: HTMLImageElement;
};
