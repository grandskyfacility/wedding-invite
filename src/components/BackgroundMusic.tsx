import { ExternalLink, Play, Pause, RotateCcw } from 'lucide-react';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { WEDDING_DATA } from '../data/wedding';
import {
  buildYouTubeWatchUrl,
  formatSecondsAsTimestamp,
  shouldSeekToStart,
} from '../utils/musicHelpers';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface BackgroundMusicHandle {
  playFromStart: () => void;
  toggle: () => void;
}

const YOUTUBE_API_SRC = 'https://www.youtube.com/iframe_api';

export const BackgroundMusic = forwardRef<BackgroundMusicHandle>(
  function BackgroundMusic(_props, ref) {
    const { videoId, startSeconds } = WEDDING_DATA.music;
    const containerRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayer | null>(null);
    const readyRef = useRef(false);
    const pendingPlayRef = useRef(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [showControls, setShowControls] = useState(false);

    const startPlayback = useCallback((restart = false) => {
      const player = playerRef.current;
      if (!player || !readyRef.current) {
        pendingPlayRef.current = true;
        return;
      }

      try {
        player.unMute();
        player.setVolume(75);
        const current = player.getCurrentTime?.() ?? 0;
        if (restart || shouldSeekToStart(current, startSeconds)) {
          player.seekTo(startSeconds, true);
        }
        player.playVideo();
        setIsPlaying(true);
        setHasError(false);
      } catch {
        setHasError(true);
      }
    }, [startSeconds]);

    const pausePlayback = useCallback(() => {
      pendingPlayRef.current = false;
      const player = playerRef.current;
      if (!player || !readyRef.current) {
        return;
      }
      try {
        player.pauseVideo();
        setIsPlaying(false);
      } catch {
        // Ignore transient iframe state error
      }
    }, []);

    const togglePlayback = useCallback(() => {
      if (isPlaying) {
        pausePlayback();
      } else {
        startPlayback(false);
      }
    }, [isPlaying, pausePlayback, startPlayback]);

    useImperativeHandle(
      ref,
      () => ({
        playFromStart: () => startPlayback(true),
        toggle: togglePlayback,
      }),
      [startPlayback, togglePlayback]
    );

    useEffect(() => {
      let isMounted = true;

      const mountPlayer = () => {
        if (!isMounted || !containerRef.current || !window.YT?.Player || playerRef.current) {
          return;
        }

        playerRef.current = new window.YT.Player(containerRef.current, {
          videoId,
          width: '200',
          height: '200',
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            start: startSeconds,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (!isMounted) {
                return;
              }
              readyRef.current = true;
              event.target.setVolume(75);
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                event.target.unMute();
                event.target.seekTo(startSeconds, true);
                event.target.playVideo();
                setIsPlaying(true);
              }
            },
            onStateChange: (event) => {
              if (!isMounted || !window.YT) {
                return;
              }
              if (event.data === window.YT.PlayerState.PLAYING) {
                setIsPlaying(true);
                setHasError(false);
              } else if (event.data === window.YT.PlayerState.PAUSED) {
                setIsPlaying(false);
              } else if (event.data === window.YT.PlayerState.ENDED) {
                // Loop cleanly back to 1:02
                event.target.seekTo(startSeconds, true);
                event.target.playVideo();
              }
            },
            onError: () => {
              if (!isMounted) {
                return;
              }
              setHasError(true);
              setIsPlaying(false);
            },
          },
        });
      };

      if (window.YT?.Player) {
        mountPlayer();
      } else {
        const previousCallback = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          previousCallback?.();
          mountPlayer();
        };

        const existingScript = document.querySelector(`script[src="${YOUTUBE_API_SRC}"]`);
        if (!existingScript) {
          const script = document.createElement('script');
          script.src = YOUTUBE_API_SRC;
          script.async = true;
          document.head.appendChild(script);
        }
      }

      return () => {
        isMounted = false;
        if (playerRef.current) {
          try {
            playerRef.current.destroy();
          } catch {
            // Ignore cleanup failure
          }
          playerRef.current = null;
          readyRef.current = false;
        }
      };
    }, [startSeconds, videoId]);

    const timestamp = formatSecondsAsTimestamp(startSeconds);
    const watchUrl = buildYouTubeWatchUrl(videoId, startSeconds);

    return (
      <>
        {/* Off-screen YouTube audio engine (kept mounted & sized for reliable playback) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -bottom-[400px] -left-[400px] h-[200px] w-[200px] opacity-0"
        >
          <div ref={containerRef} />
        </div>

        {/* Floating Royal Maroon & Gold Music Control */}
        <div
          className="fixed right-4 bottom-4 z-40 flex items-center gap-2 sm:right-6 sm:bottom-6"
          onMouseEnter={() => setShowControls(true)}
          onMouseLeave={() => setShowControls(false)}
        >
          {showControls && !hasError && (
            <button
              type="button"
              onClick={() => startPlayback(true)}
              aria-label={`Restart music from ${timestamp}`}
              className="hidden h-11 items-center gap-1.5 rounded-full border border-[#E5C168]/70 bg-[#3B0911]/95 px-3.5 font-sans text-xs font-medium tracking-wider uppercase text-[#FAF5EB] shadow-[0_10px_28px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-colors hover:bg-[#5B0E1A] sm:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#E5C168]" aria-hidden="true" />
              From {timestamp}
            </button>
          )}

          {hasError ? (
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open wedding music on YouTube starting at ${timestamp}`}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E5C168]/80 bg-[#4A0E17]/95 px-4 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF5EB] shadow-[0_12px_32px_rgba(40,6,11,0.42)] backdrop-blur-sm transition-transform duration-200 hover:scale-[1.03] hover:bg-[#641420]"
            >
              <span>Play on YouTube</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#E5C168]" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={togglePlayback}
              data-testid="music-toggle"
              data-playing={isPlaying ? 'true' : 'false'}
              aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
              className="inline-flex h-11 items-center gap-2.5 rounded-full border border-[#E5C168]/80 bg-[#4A0E17]/95 px-3.5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#FAF5EB] shadow-[0_12px_32px_rgba(40,6,11,0.42)] backdrop-blur-sm transition-transform duration-200 hover:scale-[1.03] hover:bg-[#641420] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C168] sm:h-12 sm:px-4"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 text-[#E5C168]" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px] text-[#E5C168]" aria-hidden="true" />
              )}

              <span className="hidden sm:inline">
                {isPlaying ? 'Music On' : 'Play Music'}
              </span>

              {isPlaying && (
                <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                  <span
                    className="eq-bar h-full w-[2.5px] rounded-full bg-[#E5C168]"
                    style={{ animationDelay: '0s' }}
                  />
                  <span
                    className="eq-bar h-full w-[2.5px] rounded-full bg-[#E5C168]"
                    style={{ animationDelay: '0.22s' }}
                  />
                  <span
                    className="eq-bar h-full w-[2.5px] rounded-full bg-[#E5C168]"
                    style={{ animationDelay: '0.44s' }}
                  />
                </span>
              )}
            </button>
          )}
        </div>
      </>
    );
  }
);
