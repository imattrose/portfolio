import type { Photo, SelectedPhoto } from "@/@types/photos";

export interface ImgProps {
  photo: Photo;
  isExpanded: boolean;
  onClick: (photo: SelectedPhoto) => void;
}
