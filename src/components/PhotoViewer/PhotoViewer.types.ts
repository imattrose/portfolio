import type { Photo, SelectedPhoto } from "@/@types/photos";

export interface PhotoViewerProps {
  photos: Photo[];
  selectedPhoto: SelectedPhoto;
  total: number;
  isLoading: boolean;
  hasError: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onClose: () => void;
}
