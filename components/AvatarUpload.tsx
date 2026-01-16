'use client';

import { useState, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Camera, Loader2, X } from 'lucide-react';

interface AvatarUploadProps {
  userId: string;
  currentUrl?: string | null;
  name: string;
  onUploadComplete?: (url: string) => void;
  size?: 'sm' | 'md' | 'lg';
}

export default function AvatarUpload({ 
  userId, 
  currentUrl, 
  name,
  onUploadComplete,
  size = 'lg'
}: AvatarUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(currentUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-24 h-24'
  };

  const initials = name
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validação
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione uma imagem');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('A imagem deve ter no máximo 5MB');
      return;
    }

    setUploading(true);

    try {
      const supabase = createClient();
      
      // Gera nome único para o arquivo
      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}/${Date.now()}.${fileExt}`;

      // Faz upload para o bucket 'avatars'
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: true
        });

      if (uploadError) {
        console.error('Erro no upload:', uploadError);
        alert('Erro ao fazer upload. Tente novamente.');
        return;
      }

      // Obtém URL pública
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      // Atualiza perfil com a nova URL
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', userId);

      if (updateError) {
        console.error('Erro ao atualizar perfil:', updateError);
        alert('Erro ao salvar foto. Tente novamente.');
        return;
      }

      setAvatarUrl(publicUrl);
      onUploadComplete?.(publicUrl);
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro inesperado. Tente novamente.');
    } finally {
      setUploading(false);
    }
  }

  async function handleRemoveAvatar() {
    if (!avatarUrl) return;

    setUploading(true);

    try {
      const supabase = createClient();

      // Remove URL do perfil
      const { error } = await supabase
        .from('profiles')
        .update({ avatar_url: null })
        .eq('id', userId);

      if (error) {
        console.error('Erro ao remover foto:', error);
        alert('Erro ao remover foto');
        return;
      }

      setAvatarUrl(null);
      onUploadComplete?.('');
    } catch (error) {
      console.error('Erro:', error);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <Avatar className={`${sizeClasses[size]} border-4 border-primary/20`}>
          {avatarUrl ? (
            <AvatarImage src={avatarUrl} alt={name} />
          ) : null}
          <AvatarFallback className="bg-primary text-white font-bold text-xl">
            {initials}
          </AvatarFallback>
        </Avatar>
        
        {/* Botão de câmera */}
        <Button
          variant="secondary"
          size="icon"
          className="absolute -bottom-1 -right-1 rounded-full w-8 h-8 shadow-lg"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Camera className="w-4 h-4" />
          )}
        </Button>

        {/* Botão de remover (se tiver foto) */}
        {avatarUrl && !uploading && (
          <Button
            variant="destructive"
            size="icon"
            className="absolute -top-1 -right-1 rounded-full w-6 h-6 shadow-lg"
            onClick={handleRemoveAvatar}
          >
            <X className="w-3 h-3" />
          </Button>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={handleFileChange}
      />

      <p className="text-xs text-muted-foreground text-center">
        Toque na câmera para {avatarUrl ? 'trocar' : 'adicionar'} foto
      </p>
    </div>
  );
}
