import { useEffect } from 'react';
import { useProgress } from '../context/ProgressContext.jsx';

export function useRememberLab(href, label) {
  const { setLast } = useProgress();
  useEffect(() => {
    setLast({ kind: 'lab', href, label });
  }, [href]);
}
