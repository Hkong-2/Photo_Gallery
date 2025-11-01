// src/pages/PhotoListPage.tsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { fetchPhotos } from '../services/api';
import type { Photo } from '../types/picsum';
import PhotoCard from '../components/PhotoCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage'; // Import component lỗi

const PhotoListPage: React.FC = () => {
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true); // Kiểm tra xem còn ảnh để tải không
    const [error, setError] = useState<string | null>(null);

    const loaderRef = useRef<HTMLDivElement>(null); // Ref cho phần tử "loader" ở cuối

    // Dùng useCallback để hàm loadMorePhotos không bị tạo lại mỗi lần render
    const loadMorePhotos = useCallback(async () => {
        if (isLoading || !hasMore) return; // Không tải nếu đang tải hoặc đã hết ảnh

        setIsLoading(true);
        setError(null); // Xóa lỗi cũ khi thử tải lại

        try {
            const newPhotos = await fetchPhotos(page);
            if (newPhotos.length === 0) {
                setHasMore(false); // Hết ảnh để tải
            } else {
                setPhotos((prevPhotos) => [...prevPhotos, ...newPhotos]);
                setPage((prevPage) => prevPage + 1);
            }
        } catch (err) {
            setError("Không thể tải ảnh. Vui lòng thử lại sau.");
        } finally {
            setIsLoading(false);
        }
    }, [page, isLoading, hasMore]);

    // useEffect để cài đặt IntersectionObserver cho infinite scroll
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                // Nếu phần tử loader (ở cuối trang) xuất hiện trên màn hình
                if (entries[0].isIntersecting) {
                    loadMorePhotos();
                }
            },
            { threshold: 0.1 } // Sửa lỗi: 0.1 thay vì 1.0
        );

        const currentLoader = loaderRef.current;
        if (currentLoader) {
            observer.observe(currentLoader);
        }

        // Cleanup
        return () => {
            if (currentLoader) {
                observer.unobserve(currentLoader);
            }
        };
    }, [loadMorePhotos]); // Phụ thuộc vào loadMorePhotos

    // Xử lý lỗi toàn trang (khi chưa có ảnh nào)
    if (error && photos.length === 0) {
        return <ErrorMessage message={error} />;
    }

    return (
        <div>
            {/* Grid ảnh, responsive (thêm lg:grid-cols-4) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {photos.map((photo) => (
                    <PhotoCard key={photo.id} photo={photo} />
                ))}
            </div>

            {/* Phần tử loader để trigger IntersectionObserver */}
            <div ref={loaderRef} />

            {/* Hiển thị loading hoặc thông báo lỗi (inline) */}
            {isLoading && <LoadingSpinner />}

            {/* Chỉ hiển thị lỗi inline nếu lỗi xảy ra khi tải thêm */}
            {error && photos.length > 0 && (
                <p className="text-center text-red-500 mt-4">
                    {error}
                </p>
            )}

            {!hasMore && photos.length > 0 && (
                <p className="text-center text-gray-500 mt-4">Bạn đã xem hết ảnh.</p>
            )}
        </div>
    );
};

export default PhotoListPage;