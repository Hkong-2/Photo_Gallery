// src/pages/PhotoDetailPage.tsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPhotoDetails } from '../services/api';
import type { Photo } from '../types/picsum';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const PhotoDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>(); // Lấy id từ URL 
    const [photo, setPhoto] = useState<Photo | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        const getDetails = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const data = await fetchPhotoDetails(id);
                setPhoto(data);
            } catch (err) {
                setError("Không tìm thấy thông tin ảnh.");
            } finally {
                setIsLoading(false);
            }
        };

        getDetails();
    }, [id]);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error) {
        // Hiển thị component lỗi toàn trang
        return <ErrorMessage message={error} />;
    }

    if (!photo) {
        return <p className="text-center">Không có dữ liệu ảnh.</p>;
    }

    // Ghi chú: API của Picsum (endpoint /info) không cung cấp "title" hoặc "description".
    // Chúng ta sẽ dùng placeholder theo yêu cầu. 

    return (
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
            <Link to="/photos" className="inline-block p-4 text-blue-600 hover:underline">
                &larr; Quay lại danh sách
            </Link>

            {/* Ảnh kích thước đầy đủ  */}
            <img
                src={photo.download_url}
                alt={photo.author}
                className="w-full h-auto max-h-[70vh] object-contain"
            />

            <div className="p-6">
                {/* Tên tác giả  */}
                <h2 className="text-3xl font-bold mb-2">Tác giả: {photo.author}</h2>

                {/* Tiêu đề (Placeholder)  */}
                <p className="text-xl text-gray-700 mb-4">
                    Tiêu đề: <span className="italic text-gray-500">(Không có tiêu đề)</span>
                </p>

                {/* Mô tả (Placeholder)  */}
                <p className="text-gray-600 mb-4">
                    <span className="font-semibold">Mô tả:</span>
                    <span className="italic text-gray-500"> (Không có mô tả từ API. Đây là ảnh được chụp bởi {photo.author} với kích thước {photo.width} x {photo.height}.)</span>
                </p>

                <a
                    href={photo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                >
                    Xem trên trang Picsum
                </a>
            </div>
        </div>
    );
};

export default PhotoDetailPage;