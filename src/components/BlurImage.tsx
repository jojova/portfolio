import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface BlurImageProps {
  src: string;
  placeholder: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  fit?: 'cover' | 'contain';
}

/**
 * Progressive image loader with a blurred LQIP placeholder and pulse shimmer
 * until the full-resolution image finishes decoding.
 */
export default function BlurImage({
  src,
  placeholder,
  alt,
  className,
  wrapperClassName,
  loading = 'lazy',
  fetchPriority = 'auto',
  fit = 'cover',
}: BlurImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div className={cn('relative overflow-hidden', wrapperClassName)}>
      {!loaded && (
        <>
          <div
            aria-hidden="true"
            className={cn(
              'absolute inset-0 scale-110 bg-center bg-no-repeat blur-md',
              fit === 'contain' ? 'bg-contain' : 'bg-cover',
            )}
            style={{ backgroundImage: `url(${placeholder})` }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-surface-overlay/30"
          />
        </>
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
        onLoad={() => setLoaded(true)}
        className={cn(
          'relative z-10 h-full w-full select-none transition-opacity duration-300',
          fit === 'contain' ? 'object-contain' : 'object-cover',
          loaded ? 'opacity-100' : 'opacity-0',
          className,
        )}
      />
    </div>
  );
}
