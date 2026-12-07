import React, { useEffect, useRef, useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';

interface NativeVideoPlayerProps {
  src?: string;
  driveFileId?: string;
  poster?: string;
  title: string;
  autoPlay?: boolean;
  onEnded?: () => void;
  className?: string;
}

type PlayerMode = 'native' | 'blob' | 'drive' | 'error';

export const NativeVideoPlayer: React.FC<NativeVideoPlayerProps> = ({
  src,
  driveFileId,
  poster,
  title,
  autoPlay = false,
  onEnded,
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const cancelledRef = useRef<boolean>(false);

  const [mode, setMode] = useState<PlayerMode>(src ? 'native' : driveFileId ? 'drive' : 'error');
  const [activeSrc, setActiveSrc] = useState<string | undefined>(src);
  const [isBuffering, setIsBuffering] = useState<boolean>(Boolean(src));
  const [retryCount, setRetryCount] = useState<number>(0);

  const revokeBlob = () => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
  };

  useEffect(() => {
    cancelledRef.current = false;
    revokeBlob();
    if (src) {
      setMode('native');
      setActiveSrc(src);
      setIsBuffering(true);
    } else if (driveFileId) {
      setMode('drive');
      setActiveSrc(undefined);
      setIsBuffering(false);
    } else {
      setMode('error');
      setActiveSrc(undefined);
      setIsBuffering(false);
    }

    return () => {
      cancelledRef.current = true;
      revokeBlob();
    };
  }, [src, driveFileId, retryCount]);

  useEffect(() => {
    if ((mode === 'native' || mode === 'blob') && videoRef.current && activeSrc) {
      videoRef.current.load();
      if (autoPlay) {
        videoRef.current.play().catch(() => {
          // Ignore autoplay restriction if user has not interacted yet
        });
      }
    }
  }, [mode, activeSrc, autoPlay]);

  const tryBlobFallback = async () => {
    if (!src) {
      setMode(driveFileId ? 'drive' : 'error');
      setIsBuffering(false);
      return;
    }

    setIsBuffering(true);
    try {
      const response = await fetch(src, { credentials: 'include' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('text/html')) {
        throw new Error('Video response not playable');
      }
      const blob = await response.blob();
      if (!blob || blob.size < 1024) {
        throw new Error('Empty video payload');
      }
      if (cancelledRef.current) return;
      revokeBlob();
      const objectUrl = URL.createObjectURL(blob);
      blobUrlRef.current = objectUrl;
      setActiveSrc(objectUrl);
      setMode('blob');
    } catch {
      if (cancelledRef.current) return;
      if (driveFileId) {
        setMode('drive');
        setIsBuffering(false);
      } else {
        setMode('error');
        setIsBuffering(false);
      }
    }
  };

  useEffect(() => {
    if (mode !== 'native' || !isBuffering) return;
    const timer = window.setTimeout(() => {
      const el = videoRef.current;
      if (el && el.readyState < 2) {
        void tryBlobFallback();
      }
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [mode, isBuffering, activeSrc]);

  const handleVideoError = () => {
    if (mode === 'native') {
      void tryBlobFallback();
    } else if (mode === 'blob') {
      if (driveFileId) {
        setMode('drive');
      } else {
        setMode('error');
      }
      setIsBuffering(false);
    } else {
      setMode('error');
      setIsBuffering(false);
    }
  };

  if (mode === 'drive' && driveFileId) {
    return (
      <div className={`relative h-full w-full bg-black ${className}`}>
        <iframe
          key={`drive-${driveFileId}-${retryCount}`}
          src={`https://drive.google.com/file/d/${driveFileId}/preview`}
          title={title}
          className="h-full w-full border-0"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  if (mode === 'error') {
    return (
      <div className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-[#1a1714] p-6 text-center text-[#fbf4e4] ${className}`}>
        <p className="text-sm font-semibold">
          No se pudo cargar el video en este momento.
        </p>
        <button
          type="button"
          onClick={() => setRetryCount((c) => c + 1)}
          className="inline-flex items-center gap-2 rounded-md bg-[#F2B705] px-4 py-2 text-xs font-bold text-[#25211c] transition hover:bg-[#e0a904]"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reintentar carga</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`relative isolate h-full w-full bg-black ${className}`}>
      <video
        ref={videoRef}
        key={`${mode}-${activeSrc ?? title}`}
        src={activeSrc}
        poster={poster}
        controls
        autoPlay={autoPlay}
        playsInline
        preload="auto"
        aria-label={title}
        onLoadStart={() => setIsBuffering(true)}
        onLoadedMetadata={() => setIsBuffering(false)}
        onLoadedData={() => setIsBuffering(false)}
        onCanPlay={() => setIsBuffering(false)}
        onPlaying={() => setIsBuffering(false)}
        onWaiting={() => setIsBuffering(true)}
        onEnded={onEnded}
        onError={handleVideoError}
        className="h-full w-full bg-black object-contain"
      />

      {isBuffering && (
        <div className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-md bg-black/75 px-2.5 py-1 font-mono-tabular text-[11px] font-medium text-[#fbf4e4] backdrop-blur-sm">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#F2B705]" aria-hidden="true" />
          <span>Cargando video...</span>
        </div>
      )}
    </div>
  );
};
