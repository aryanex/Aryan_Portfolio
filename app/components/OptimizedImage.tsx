// components/OptimizedImage.tsx
import React from "react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const OptimizedImage = ({ src, alt, width, height }: OptimizedImageProps) => (
  <img
    src={src}
    alt={alt}
    width={width}
    height={height}
    loading="lazy"
    decoding="async"
    className={`w-[${width}px] h-[${height}px] object-contain`}
  />
);

export default OptimizedImage;