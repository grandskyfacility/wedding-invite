export interface ParsedYouTubeTrack {
  videoId: string;
  startSeconds: number;
}

export function parseYouTubeVideoId(url: string): string | null {
  if (!url) {
    return null;
  }

  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) {
        return v;
      }

      const embedMatch = parsed.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
      if (embedMatch) {
        return embedMatch[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function formatSecondsAsTimestamp(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function shouldSeekToStart(currentTime: number, startSeconds: number): boolean {
  if (!Number.isFinite(currentTime) || currentTime < 0) {
    return true;
  }
  return currentTime < startSeconds - 1;
}

export function buildYouTubeWatchUrl(videoId: string, startSeconds: number): string {
  const safeStart = Math.max(0, Math.floor(startSeconds));
  return `https://www.youtube.com/watch?v=${videoId}&t=${safeStart}s`;
}
