'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface VideoPlayerProps {
  videoUrl?: string;
  videoId?: string;
  title: string;
  onClose: () => void;
  isOpen?: boolean;
}

export function VideoPlayer({ videoUrl, videoId, title, onClose, isOpen = true }: VideoPlayerProps) {
  // Usa videoId se fornecido, senão usa videoUrl
  const url = videoId || videoUrl || '';
  
  // Extrai apenas o ID do vídeo se for uma URL completa
  const extractVideoId = (url: string) => {
    // Se já é só o ID (11 caracteres), retorna direto
    if (url.length === 11 && !url.includes('/') && !url.includes('http')) {
      return url;
    }
    
    // Tenta extrair de URL do YouTube
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([^&\n?#]+)/);
    return match ? match[1] : url;
  };

  const cleanVideoId = extractVideoId(url);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-[95vw] p-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="relative w-full pb-[56.25%] bg-black rounded-b-lg overflow-hidden">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${cleanVideoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default VideoPlayer;
