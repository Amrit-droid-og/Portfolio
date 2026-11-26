'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function ResumeActions() {
  const originalTitleRef = useRef<string>('Amrit — Resume');

  useEffect(() => {
    originalTitleRef.current = document.title;

    const handleAfterPrint = () => {
      document.title = originalTitleRef.current;
    };

    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, []);

  const handleDownloadPdf = () => {
    originalTitleRef.current = document.title;
    document.title = 'amrit-resume';
    window.print();
  };

  return (
    <nav className="action-bar" aria-label="Resume actions">
      <Link href="/" className="back-link">
        ← Back to Portfolio
      </Link>
      <button type="button" onClick={handleDownloadPdf} className="download-btn">
        Download PDF
      </button>
    </nav>
  );
}
