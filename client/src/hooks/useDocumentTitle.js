import { useEffect } from 'react';

export function useDocumentTitle(title, exact = false) {
  useEffect(() => {
    if (exact && title) {
      document.title = title;
      return;
    }
    document.title = title ? `${title} | DevTrack` : 'DevTrack | Issue & Bug Tracking for Software Teams';
  }, [title, exact]);
}
