import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

// Normalize image path: ensure it starts with / for public folder
function getImageSrc(item) {
    const raw = item?.image && String(item.image).trim();
    if (!raw) return null;
    return raw.startsWith('/') ? raw : `/${raw}`;
}

export default function ProductCardImage({ item, className, ...imgProps }) {
    const [failed, setFailed] = useState(false);
    const { t } = useTranslation();
    const src = getImageSrc(item);
    const showEmptyBox = failed || !src;

    if (showEmptyBox) {
        return (
            <div
                className={`${className || ''} relative flex items-center justify-center bg-gray-100 border-2 border-dashed border-gray-300 text-gray-400 overflow-hidden min-h-[140px]`.trim()}
                aria-hidden
            >
                <span className="text-sm font-medium text-center px-4">{t('no_image')}</span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={item?.name || 'Product'}
            className={className}
            loading="lazy"
            onError={() => setFailed(true)}
            {...imgProps}
        />
    );
}
