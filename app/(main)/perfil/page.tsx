'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'framer-motion';
import { PWAInstallButton } from '@/components/animated';
import AvatarUpload from '@/components/AvatarUpload';
import { 
  User, 
  Target, 
  Calendar, 
  LogOut, 
  Scale, 
  Ruler, 
  HelpCircle, 
  MessageCircle,
  Sun,
  Moon,
  Monitor,
  Save,
  Edit3,
  Check,
  X,
  AlertCircle
} from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function PerfilPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // Estados de edição
  const [editingName, setEditingName] = useState(false);
  const [editingFrequency, setEditingFrequency] = useState(false);
  
  // Estados do formulário
  const [name, setName] = useState('');
  const [daysPerWeek, setDaysPerWeek] = useState(3);
  const [currentWeight, setCurrentWeight] = useState('');
  const [waist, setWaist] = useState('');
  const [chest, setChest] = useState('');
  const [arms, setArms] = useState('');
  const [legs, setLegs] = useState('');
  const [theme, setTheme] = useState('system');
  
  // Rastreia mudanças não salvas
  const [originalValues, setOriginalValues] = useState<any>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    loadProfile();
    
    // Carrega tema do localStorage
    const savedTheme = localStorage.getItem('app-theme') || 'system';
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  // Detecta mudanças não salvas
  useEffect(() => {
    if (!originalValues) return;
    
    const hasChanges = 
      name !== originalValues.name ||
      daysPerWeek !== originalValues.daysPerWeek ||
      currentWeight !== originalValues.currentWeight ||
      waist !== originalValues.waist ||
      chest !== originalValues.chest ||
      arms !== originalValues.arms ||
      legs !== originalValues.legs ||
      theme !== originalValues.theme;
    
    setHasUnsavedChanges(hasChanges);
  }, [name, daysPerWeek, currentWeight, waist, chest, arms, legs, theme, originalValues]);

  // Aviso ao sair com mudanças não salvas
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  async function loadProfile() {
    const supabase = createClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push('/login');
      return;
    }

    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileData) {
      setProfile(profileData);
      setName(profileData.name || '');
      setDaysPerWeek(profileData.days_per_week || 3);
      setCurrentWeight(profileData.current_weight?.toString() || '');
      
      // Busca última medida (sem .single() para evitar erro 406)
      const { data: measurementsData } = await supabase
        .from('user_measurements')
        .select('*')
        .eq('user_id', user.id)
        .order('measured_at', { ascending: false })
        .limit(1);

      const lastMeasurement = measurementsData?.[0] || null;

      const waistVal = lastMeasurement?.waist?.toString() || '';
      const chestVal = lastMeasurement?.chest?.toString() || '';
      const armsVal = lastMeasurement?.arms?.toString() || '';
      const legsVal = lastMeasurement?.legs?.toString() || '';

      setWaist(waistVal);
      setChest(chestVal);
      setArms(armsVal);
      setLegs(legsVal);

      // Salva valores originais para detectar mudanças
      setOriginalValues({
        name: profileData.name || '',
        daysPerWeek: profileData.days_per_week || 3,
        currentWeight: profileData.current_weight?.toString() || '',
        waist: waistVal,
        chest: chestVal,
        arms: armsVal,
        legs: legsVal,
        theme: localStorage.getItem('app-theme') || 'system',
      });
    }

    setLoading(false);
  }

  async function handleSave() {
    setSaving(true);
    const supabase = createClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Atualiza perfil
    await supabase
      .from('profiles')
      .update({
        name: name,
        days_per_week: daysPerWeek,
        current_weight: currentWeight ? parseFloat(currentWeight) : null,
      })
      .eq('id', user.id);

    // Se houver medidas, salva nova medição
    if (waist || chest || arms || legs) {
      await supabase
        .from('user_measurements')
        .insert({
          user_id: user.id,
          weight: currentWeight ? parseFloat(currentWeight) : null,
          waist: waist ? parseFloat(waist) : null,
          chest: chest ? parseFloat(chest) : null,
          arms: arms ? parseFloat(arms) : null,
          legs: legs ? parseFloat(legs) : null,
          measured_at: new Date().toISOString(),
        });
    }

    // Salva tema
    localStorage.setItem('app-theme', theme);
    applyTheme(theme);

    // Atualiza valores originais
    setOriginalValues({
      name,
      daysPerWeek,
      currentWeight,
      waist,
      chest,
      arms,
      legs,
      theme,
    });

    setHasUnsavedChanges(false);
    setEditingName(false);
    setEditingFrequency(false);
    setSaving(false);

    // Refresh para atualizar outros componentes
    router.refresh();
  }

  function applyTheme(selectedTheme: string) {
    const root = document.documentElement;
    root.classList.remove('dark');
    
    if (selectedTheme === 'dark') {
      root.classList.add('dark');
    } else if (selectedTheme === 'light') {
      // já removeu dark acima
    } else {
      // System
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (isDark) {
        root.classList.add('dark');
      }
    }
  }

  function handleThemeChange(newTheme: string) {
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem('app-theme', newTheme);
  }

  async function handleLogout() {
    if (hasUnsavedChanges) {
      if (!confirm('Você tem alterações não salvas. Deseja sair mesmo assim?')) {
        return;
      }
    }
    
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  }

  function openWhatsApp() {
    const phone = '5518997667880';
    const message = 'Olá! Gostaria de saber mais sobre treinamento personalizado.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner" />
      </div>
    );
  }

  if (!profile) return null;

  const goalLabels: Record<string, string> = {
    weight_loss: 'Emagrecer',
    muscle_gain: 'Ganhar Massa',
    conditioning: 'Condicionamento',
  };

  const initials = name
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto p-4">
          <h1 className="text-2xl font-bold text-foreground">Perfil</h1>
          <p className="text-sm text-muted-foreground">Suas informações e configurações</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* User Info */}
        <Card className="p-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            {/* Avatar com upload */}
            <AvatarUpload
              userId={profile.id}
              currentUrl={profile.avatar_url}
              name={profile.name}
              size="lg"
              onUploadComplete={(url) => {
                setProfile({ ...profile, avatar_url: url });
              }}
            />
            
            <div className="flex-1 text-center sm:text-left">
              {/* Nome editável */}
              {editingName ? (
                <div className="flex items-center gap-2">
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="text-xl font-bold"
                    autoFocus
                  />
                  <Button 
                    size="icon" 
                    variant="ghost"
                    onClick={() => setEditingName(false)}
                  >
                    <Check className="w-4 h-4 text-green-500" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-foreground">{name}</h2>
                  <Button 
                    size="icon" 
                    variant="ghost"
                    onClick={() => setEditingName(true)}
                  >
                    <Edit3 className="w-4 h-4 text-muted-foreground" />
                  </Button>
                </div>
              )}
              <p className="text-sm text-muted-foreground">{profile.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-muted">
              <Target className="w-5 h-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Objetivo</p>
                <p className="font-medium text-foreground">{goalLabels[profile.goal]}</p>
              </div>
            </div>

            {/* Frequência editável */}
            <div 
              className="flex items-center gap-3 p-3 rounded-xl bg-muted cursor-pointer hover:bg-muted/80 transition-colors"
              onClick={() => setEditingFrequency(!editingFrequency)}
            >
              <Calendar className="w-5 h-5 text-secondary" />
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">Frequência</p>
                <p className="font-medium text-foreground">{daysPerWeek}x/semana</p>
              </div>
              <Edit3 className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>

          {/* Seletor de frequência expandido */}
          <AnimatePresence>
            {editingFrequency && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 p-4 bg-muted/50 rounded-xl">
                  <p className="text-sm font-medium text-foreground mb-3">
                    Quantos dias por semana você pode treinar?
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {[3, 4, 5, 6].map((days) => (
                      <Button
                        key={days}
                        variant={daysPerWeek === days ? 'default' : 'outline'}
                        onClick={() => setDaysPerWeek(days)}
                        className="h-14 flex-col"
                      >
                        <span className="text-xl font-bold">{days}x</span>
                        <span className="text-xs opacity-70">semana</span>
                      </Button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    💡 Seu treino será ajustado automaticamente
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

        {/* Peso e Medidas */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Scale className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-foreground">Peso e Medidas</h3>
          </div>

          <div className="space-y-4">
            <div>
              <Label>Peso Atual (kg)</Label>
              <Input
                type="number"
                step="0.1"
                value={currentWeight}
                onChange={(e) => setCurrentWeight(e.target.value)}
                placeholder="70.5"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Cintura (cm)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={waist}
                  onChange={(e) => setWaist(e.target.value)}
                  placeholder="80"
                />
              </div>
              <div>
                <Label>Peito (cm)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={chest}
                  onChange={(e) => setChest(e.target.value)}
                  placeholder="95"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Braço (cm)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={arms}
                  onChange={(e) => setArms(e.target.value)}
                  placeholder="35"
                />
              </div>
              <div>
                <Label>Perna (cm)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={legs}
                  onChange={(e) => setLegs(e.target.value)}
                  placeholder="55"
                />
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              💡 Recomendamos medir a cada 15 dias para acompanhar sua evolução
            </p>
          </div>
        </Card>

        {/* Tema */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Monitor className="w-5 h-5 text-secondary" />
            <h3 className="font-bold text-foreground">Tema</h3>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Button
              variant={theme === 'light' ? 'default' : 'outline'}
              onClick={() => handleThemeChange('light')}
              className="flex-col h-auto py-4"
            >
              <Sun className="w-5 h-5 mb-2" />
              <span className="text-sm">Claro</span>
            </Button>

            <Button
              variant={theme === 'dark' ? 'default' : 'outline'}
              onClick={() => handleThemeChange('dark')}
              className="flex-col h-auto py-4"
            >
              <Moon className="w-5 h-5 mb-2" />
              <span className="text-sm">Escuro</span>
            </Button>

            <Button
              variant={theme === 'system' ? 'default' : 'outline'}
              onClick={() => handleThemeChange('system')}
              className="flex-col h-auto py-4"
            >
              <Monitor className="w-5 h-5 mb-2" />
              <span className="text-sm">Sistema</span>
            </Button>
          </div>
        </Card>

        {/* Instalar App */}
        <PWAInstallButton />

        {/* Ajuda */}
        <Card className="p-4">
          <h3 className="font-bold text-foreground mb-3">Precisa de Ajuda?</h3>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => alert('FAQ em breve!')}
            >
              <HelpCircle className="w-5 h-5 mr-2" />
              Perguntas Frequentes
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={openWhatsApp}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Falar com Personal (WhatsApp)
            </Button>
          </div>
        </Card>

        {/* Logout */}
        <Button
          onClick={handleLogout}
          variant="destructive"
          className="w-full"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Sair da Conta
        </Button>

        {/* Version */}
        <p className="text-center text-xs text-muted-foreground">
          Agora Eu Treino v3.0 - Janeiro 2026
        </p>
      </div>

      {/* Botão Salvar Fixo */}
      <AnimatePresence>
        {hasUnsavedChanges && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pt-8"
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-2 mb-3 justify-center">
                <AlertCircle className="w-4 h-4 text-amber-500" />
                <span className="text-sm text-amber-500 font-medium">
                  Alterações não salvas
                </span>
              </div>
              <Button
                onClick={handleSave}
                disabled={saving}
                className="w-full h-14 bg-primary hover:bg-primary/90 font-bold text-lg shadow-lg shadow-primary/30"
                size="lg"
              >
                <Save className="w-5 h-5 mr-2" />
                {saving ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
