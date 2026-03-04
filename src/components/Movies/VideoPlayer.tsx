import ReactPlayer from 'react-player';
import { Card, Skeleton } from '@heroui/react';
import { useState } from 'react';

export default function VideoPlayer({ url }: { url: string }) {
  const [isReady, setIsReady] = useState(false);

  return (
    <Card className="relative w-full aspect-video bg-black overflow-hidden border-none shadow-2xl">
      {!isReady && (
        <Skeleton className="absolute inset-0 z-10 bg-zinc-900 animate-pulse" />
      )}
      
      <ReactPlayer
        src={url}
        width="100%"
        height="100%"
        controls={true}
        playing={false}
        onReady={() => setIsReady(true)}
        config={{
          youtube: {
            color: 'red',
          }
        }}
        style={{ position: 'absolute', top: 0, left: 0 }}
      />
    </Card>
  );
}
