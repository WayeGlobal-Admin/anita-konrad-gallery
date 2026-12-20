'use client';

import Image from 'next/image';
import { useCallback, useState } from 'react';

function ImageWithPlaceholder({ src, srcSet, alt, width, height, sizes, preload, loading, lang }) {
  const [status, setStatus] = useState('loading');
  const observeImage = useCallback((image) => {
    if (image?.complete && image.currentSrc) setStatus(image.naturalWidth ? 'ready' : 'error');
  }, []);
  const handlers = {
    ref: observeImage,
    onLoad: () => setStatus('ready'),
    onError: () => setStatus('error'),
  };

  return (
    <span className="artwork-image" data-image-state={status}>
      {srcSet ? (
        <img src={src} srcSet={srcSet} sizes={sizes} alt={alt} width={width} height={height}
          loading={loading || 'lazy'} decoding="async" {...handlers} />
      ) : width && height ? (
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes}
          preload={preload} loading={loading} unoptimized {...handlers} />
      ) : (
        <img src={src} alt={alt} loading={loading} {...handlers} />
      )}
      {status === 'loading' && <span className="artwork-skeleton" aria-hidden="true" />}
      {status === 'error' && <span className="artwork-image-error" role={alt ? 'status' : undefined} aria-hidden={alt ? undefined : true}>
        {alt ? lang === 'de' ? 'Bild nicht verfügbar' : 'Image unavailable' : '—'}
      </span>}
    </span>
  );
}

export default function ArtworkImage(props) {
  return <ImageWithPlaceholder key={props.src} {...props} />;
}
