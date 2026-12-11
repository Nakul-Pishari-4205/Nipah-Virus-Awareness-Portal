import { useState } from 'react';
import { Microscope } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
}

export function SafeImage({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="shade-stage w-full">
      <div
        className={`relative w-full overflow-hidden rounded-xl border bg-slate-100 dark:bg-slate-900 ${aspectClass} ${className}`}
        style={{ borderColor: 'var(--pt-card-border)' }}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
            <div className="pt-tint-box pt-accent-text flex h-12 w-12 items-center justify-center rounded-xl">
              <Microscope className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="max-w-xs text-sm font-medium text-slate-700 dark:text-slate-200">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
