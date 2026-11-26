'use client';

import { useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import type { GithubSnapshot } from '@/lib/github-shared';

const GithubRefresher = dynamic(() => import('./GithubRefresher'), {
  ssr: true,
  loading: () => null,
});

interface GithubIslandHostProps {
  snapshot: GithubSnapshot;
  children: ReactNode;
}

export default function GithubIslandHost({ snapshot, children }: GithubIslandHostProps) {
  const [liveData, setLiveData] = useState<GithubSnapshot | null>(null);

  return (
    <>
      {!liveData && children}
      <GithubRefresher
        snapshot={snapshot}
        liveData={liveData}
        onUpdate={setLiveData}
      />
    </>
  );
}
