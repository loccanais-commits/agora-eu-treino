'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  UserPlus, 
  Copy, 
  Check, 
  Flame, 
  Dumbbell, 
  Trophy,
  Heart,
  MessageCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function AmigosPage() {
  const [profile, setProfile] = useState<any>(null);
  const [friends, setFriends] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [inviteCode, setInviteCode] = useState('');
  const [friendCode, setFriendCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const supabase = createClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Busca perfil
    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileData) {
      setProfile(profileData);
      setInviteCode(profileData.invite_code);
    }

    // Busca amigos
    const { data: friendshipsData } = await supabase
      .from('friendships')
      .select(`
        *,
        friend:profiles!friendships_friend_id_fkey(*)
      `)
      .eq('user_id', user.id)
      .eq('status', 'accepted');

    if (friendshipsData) {
      setFriends(friendshipsData.map((f: any) => f.friend));
    }

    // Busca atividades dos amigos
    const friendIds = friendshipsData?.map((f: any) => f.friend_id) || [];
    
    if (friendIds.length > 0) {
      const { data: activitiesData } = await supabase
        .from('activity_feed')
        .select(`
          *,
          user:profiles(name)
        `)
        .in('user_id', friendIds)
        .order('created_at', { ascending: false })
        .limit(20);

      if (activitiesData) {
        setActivities(activitiesData);
      }
    }

    setLoading(false);
  }

  async function handleAddFriend() {
    if (!friendCode) {
      alert('Digite o código do amigo');
      return;
    }

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Busca amigo pelo código
    const { data: friendProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('invite_code', friendCode.toUpperCase())
      .single();

    if (!friendProfile) {
      alert('Código inválido!');
      return;
    }

    if (friendProfile.id === user.id) {
      alert('Você não pode adicionar você mesmo!');
      return;
    }

    // Cria amizade
    const { error } = await supabase
      .from('friendships')
      .insert({
        user_id: user.id,
        friend_id: friendProfile.id,
        status: 'accepted', // Por enquanto aceita automaticamente
      });

    if (error) {
      if (error.code === '23505') {
        alert('Você já é amigo desta pessoa!');
      } else {
        alert('Erro ao adicionar amigo');
      }
      return;
    }

    alert('Amigo adicionado com sucesso! 🎉');
    setFriendCode('');
    loadData();
  }

  function copyInviteCode() {
    navigator.clipboard.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const activityIcons: Record<string, any> = {
    workout_completed: Dumbbell,
    achievement_unlocked: Trophy,
    personal_record: Flame,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto p-4">
          <h1 className="text-2xl font-bold text-foreground">Amigos</h1>
          <p className="text-sm text-muted-foreground">Motivação em grupo</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Meu Código de Convite */}
        <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <div className="flex items-center gap-2 mb-3">
            <UserPlus className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-foreground">Convide Amigos</h3>
          </div>
          
          <p className="text-sm text-muted-foreground mb-4">
            Compartilhe seu código para seus amigos te adicionarem
          </p>

          <div className="flex gap-2">
            <div className="flex-1 bg-card rounded-xl px-4 py-3 border border-border">
              <p className="text-xs text-muted-foreground mb-1">Seu código:</p>
              <p className="text-2xl font-bold text-primary font-mono tracking-wider">
                {inviteCode}
              </p>
            </div>
            <Button
              onClick={copyInviteCode}
              className="h-auto px-6"
              variant={copied ? 'default' : 'outline'}
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5 mr-2" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5 mr-2" />
                  Copiar
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Adicionar Amigo */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-secondary" />
            <h3 className="font-bold text-foreground">Adicionar Amigo</h3>
          </div>

          <div className="flex gap-2">
            <Input
              value={friendCode}
              onChange={(e) => setFriendCode(e.target.value.toUpperCase())}
              placeholder="Digite o código do amigo"
              className="flex-1 font-mono uppercase"
              maxLength={8}
            />
            <Button onClick={handleAddFriend} className="px-6">
              Adicionar
            </Button>
          </div>
        </Card>

        {/* Meus Amigos */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">Meus Amigos ({friends.length})</h3>
          </div>

          {friends.length > 0 ? (
            <div className="space-y-3">
              {friends.map((friend) => {
                const initials = friend.name
                  .split(' ')
                  .map((n: string) => n[0])
                  .join('')
                  .toUpperCase()
                  .slice(0, 2);

                return (
                  <div 
                    key={friend.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted hover:bg-muted/80 transition-all"
                  >
                    <Avatar className="w-12 h-12 border-2 border-primary">
                      <AvatarFallback className="bg-primary text-white font-bold">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground">{friend.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {friend.days_per_week}x/semana
                      </p>
                    </div>
                    <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                      Ativo
                    </Badge>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <Users className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-30" />
              <p className="text-muted-foreground">Nenhum amigo ainda</p>
              <p className="text-sm text-muted-foreground mt-1">
                Adicione amigos para se motivarem juntos!
              </p>
            </div>
          )}
        </Card>

        {/* Feed de Atividades */}
        <Card className="p-6">
          <h3 className="font-bold text-foreground mb-4">Atividades dos Amigos</h3>

          {activities.length > 0 ? (
            <div className="space-y-4">
              {activities.map((activity) => {
                const Icon = activityIcons[activity.activity_type] || Dumbbell;
                const data = activity.activity_data;
                const timeAgo = format(new Date(activity.created_at), "d 'de' MMM 'às' HH:mm", { locale: ptBR });

                return (
                  <div 
                    key={activity.id}
                    className="p-4 rounded-xl border border-border hover:bg-muted/50 transition-all"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground">
                          <span className="font-bold">{activity.user?.name}</span>
                          {activity.activity_type === 'workout_completed' && ' completou um treino'}
                          {activity.activity_type === 'achievement_unlocked' && ' desbloqueou uma conquista'}
                          {activity.activity_type === 'personal_record' && ' bateu um recorde pessoal'}
                        </p>
                        <p className="text-sm text-muted-foreground">{timeAgo}</p>
                      </div>
                    </div>

                    {data && (
                      <div className="ml-13 flex items-center gap-4 text-sm text-muted-foreground">
                        {data.duration && (
                          <span>⏱️ {Math.round(data.duration / 60)} min</span>
                        )}
                        {data.exercises_count && (
                          <span>💪 {data.exercises_count} exercícios</span>
                        )}
                      </div>
                    )}

                    <div className="ml-13 mt-3 flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                        <Heart className="w-4 h-4 mr-1" />
                        Curtir
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        Comentar
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <Flame className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-30" />
              <p className="text-muted-foreground">Nenhuma atividade ainda</p>
              <p className="text-sm text-muted-foreground mt-1">
                {friends.length === 0 
                  ? 'Adicione amigos para ver as atividades deles'
                  : 'Seus amigos ainda não treinaram hoje'
                }
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
