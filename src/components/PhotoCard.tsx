// src/components/PhotoCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import type { Photo } from '../types/picsum';

interface PhotoCardProps {
    photo: Photo;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo }) => {
    return (
        // Khi click vào card, điều hướng đến trang chi tiết 
        <Link to={`/photos/${photo.id}`} className="group block overflow-hidden rounded-lg shadow-lg bg-white">
            <img
                src={photo.download_url}
                alt={photo.author}
                // Tailwind class cho ảnh thumbnail
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="p-4">
                <p className="text-sm font-medium text-gray-700 truncate">
                    Tác giả: <span className="font-semibold">{photo.author}</span> {/*  */}
                </p>
            </div>
        </Link>
    );
};

export default PhotoCard;