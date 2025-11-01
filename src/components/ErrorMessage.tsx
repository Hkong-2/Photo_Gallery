// src/components/ErrorMessage.tsx
import React from 'react';
import { Link } from 'react-router-dom';

interface ErrorMessageProps {
    message: string;
    // Thêm một prop 'onRetry' (tùy chọn) nếu bạn muốn có nút "Thử lại"
    // onRetry?: () => void;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
    return (
        // Component này sẽ chiếm không gian, căn giữa nội dung
        <div className="flex flex-col items-center justify-center text-center py-12 px-6 bg-red-50 border border-red-200 rounded-lg shadow-md min-h-[40vh]">

            {/* Bạn có thể thêm icon SVG lỗi ở đây */}
            <div className="text-6xl text-red-500 mb-4">
                {/* Một icon "X" đơn giản */}
                &#x2717;
            </div>

            <h2 className="text-2xl font-bold text-red-800 mb-3">Đã xảy ra lỗi</h2>
            <p className="text-red-700 text-lg mb-8 max-w-md">
                {message}
            </p>

            <Link
                to="/photos" // Luôn điều hướng về trang danh sách
                className="px-5 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition-colors duration-200"
            >
                Quay về trang chính
            </Link>
        </div>
    );
};

export default ErrorMessage;