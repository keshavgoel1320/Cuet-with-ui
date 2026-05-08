'use client';

import { useEffect, useState } from 'react';
import styles from './ask.module.css';

export default function AskPage() {
  const [iframeSrc, setIframeSrc] = useState('http://localhost:8000');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setIframeSrc(`http://${window.location.hostname}:8000`);
    }
  }, []);

  return (
    <div className={styles.iframePage}>
      <iframe 
        src={iframeSrc} 
        className={styles.iframe}
        title="CUET RAG Webapp"
        allow="camera; microphone"
      />
    </div>
  );
}


