'use client';

import dynamic from 'next/dynamic';

const CustomCursor = dynamic(() => import('./CustomCursor'), { ssr: false });
const AuraBackground = dynamic(() => import('./AuraBackground'), { ssr: false });

export default function ClientDecor() {
  return (
    <>
      <CustomCursor />
      <AuraBackground />
    </>
  );
}
