// src/types/picsum.ts
export interface Photo {
    id: string;
    author: string;
    width: number;
    height: number;
    url: string; // URL trang của ảnh
    download_url: string; // URL ảnh
}