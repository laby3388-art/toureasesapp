import React, { useEffect, useState } from 'react';
import { BODY } from './body';
import { run } from './tourease';

export function App() {
    const [err, setErr] = useState('');
    useEffect(() => {
        try { run(); } catch (e) { setErr(String(e && (e as Error).stack || e)); }
    }, []);
    return <>
        <div dangerouslySetInnerHTML={{ __html: BODY }} />
        {err ? <pre style={{ whiteSpace: 'pre-wrap', padding: 12, color: '#a00' }}>{err}</pre> : null}
    </>;
}
