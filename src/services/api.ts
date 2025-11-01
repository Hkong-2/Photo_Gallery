// src/services/api.ts
import axios from 'axios';
import type { Photo } from '../types/picsum';

const BASE_URL = 'https://picsum.photos/v2';
const DETAIL_URL = 'https://picsum.photos/id';

// Lấy danh sách ảnh (cho trang chính và infinite scroll) 
export const fetchPhotos = async (page: number, limit: number = 9): Promise<Photo[]> => {
    try {
        const response = await axios.get(`${BASE_URL}/list`, {
            params: {
                page: page,
                limit: limit,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching photos:", error);
        throw error;
    }
};

// Lấy chi tiết một ảnh 
export const fetchPhotoDetails = async (id: string): Promise<Photo> => {
    try {
        const response = await axios.get(`${DETAIL_URL}/${id}/info`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching details for photo ${id}:`, error);
        throw error;
    }
};