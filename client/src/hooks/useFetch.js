import { useCallback, useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';

export default function useFetch(url) {
  const [state, setState] = useState({});
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!url) return undefined;
    let active = true;
    api.get(url)
      .then((r) => active && setState({ url, data: r.data }))
      .catch((e) => active && setState({ url, error: errorMessage(e) }));
    return () => { active = false; };
  }, [url, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  return { ...(state.url === url ? state : {}), reload };
}
