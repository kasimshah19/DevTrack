import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | DevTrack` : 'DevTrack — Developer Issue & Bug Tracker';
  }, [title]);
}
