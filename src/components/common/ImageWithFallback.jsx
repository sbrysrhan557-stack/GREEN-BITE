import { useState } from 'react';
import { MdOutlineFastfood } from 'react-icons/md';

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackClassName = '',
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#E6F0EC] text-[#174D35] ${fallbackClassName || className}`}
      >
        <MdOutlineFastfood className="text-3xl text-[#174D35]/70 mb-1" />
        <span className="text-xs font-semibold">الصورة غير متاحة</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}