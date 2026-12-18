import { useState, useEffect } from 'react';

function useApiRequest(url) {
    const [state, setState] = useState({ loading: true });
    const [revision, setRevision] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        setState({ loading: true });
        fetch(url, { signal: controller.signal }).then(async response => {
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const data = await response.json();
            if (!controller.signal.aborted) setState({ data, response, loading: false });
        }).catch(error => {
            if (!controller.signal.aborted) setState({ error, loading: false });
        });
        return () => controller.abort();
    }, [url, revision]);
    return { ...state, refetch: () => setRevision(value => value + 1) };
}

export default useApiRequest;
