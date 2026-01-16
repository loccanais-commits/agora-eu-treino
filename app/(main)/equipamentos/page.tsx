'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card } from '@/components/ui/card';
import { VideoPlayer } from '@/components/VideoPlayer';
import { Play, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { EquipmentVideo } from '@/types';

export default function EquipamentosPage() {
  const [videos, setVideos] = useState<EquipmentVideo[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<EquipmentVideo | null>(null);
  const supabase = createClient();

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    const { data } = await supabase
      .from('equipment_videos')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true });

    if (data) {
      setVideos(data);
    }
  };

  return (
    <>
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/home">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Regulagem de Equipamentos
            </h1>
            <p className="text-sm text-muted-foreground">
              Aprenda a ajustar cada equipamento corretamente
            </p>
          </div>
        </div>

        {/* Grid de vídeos */}
        <div className="grid gap-4">
          {videos.map((video) => {
            const thumbnailUrl = video.video_thumbnail || 
              `https://img.youtube.com/vi/${video.video_url}/mqdefault.jpg`;

            return (
              <Card
                key={video.id}
                className="overflow-hidden cursor-pointer hover:border-primary/50 transition-all"
                onClick={() => setSelectedVideo(video)}
              >
                <div className="flex gap-4 p-4">
                  {/* Thumbnail */}
                  <div className="relative shrink-0 w-32 h-24 rounded-lg overflow-hidden bg-muted">
                    <Image
                      src={thumbnailUrl}
                      alt={video.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 hover:bg-black/60 transition-colors flex items-center justify-center">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground line-clamp-2">
                      {video.title}
                    </h3>
                    {video.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                        {video.description}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}

          {videos.length === 0 && (
            <Card className="p-8 text-center text-muted-foreground">
              Nenhum vídeo disponível no momento
            </Card>
          )}
        </div>
      </div>

      {/* Video Player Modal */}
      {selectedVideo && (
        <VideoPlayer
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
          videoId={selectedVideo.video_url}
          title={selectedVideo.title}
        />
      )}
    </>
  );
}
