
export type AspectRatio = '16:9' | '9:16' | '1:1';
export type ImageSize = '1K' | '2K' | '4K';

export interface ThumbnailData {
  title: string;
  imageFile: File | null; // Deprecated in favor of multi-base64
  base64Images: string[];
  aspectRatio: AspectRatio;
  imageSize: ImageSize;
  useThinking: boolean;
  useSearch: boolean;
}

export interface GenerationResult {
  imageUrls: string[];
  timestamp: number;
  aspectRatio: AspectRatio;
  analysis?: string;
  sources?: { title: string; uri: string }[];
}
