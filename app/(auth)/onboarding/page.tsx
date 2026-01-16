'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Calendar, Zap, Loader2 } from 'lucide-react';

const frequencies = [
  { 
    value: 3, 
    label: '3x por semana', 
    description: 'Segunda, Quarta, Sexta',
    emoji: '🏃'
  },
  { 
    value: 4, 
    label: '4x por semana', 
    description: 'Segunda a Quinta',
    emoji: '💪'
  },
  { 
    value: 5, 
    label: '5x por semana', 
    description: 'Segunda a Sexta',
    emoji: '🔥'
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [daysPerWeek, setDaysPerWeek] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const progress = (step / 2) * 100;

  const handleComplete = async () => {
    if (!daysPerWeek) return;

    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push('/login');
      return;
    }

    const { error } = await supabase
      .from('profiles')
      .update({
        days_per_week: daysPerWeek,
        onboarding_completed: true,
      })
      .eq('id', user.id);

    if (error) {
      console.error('Erro ao salvar perfil:', error);
      setLoading(false);
      return;
    }

    router.push('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-violet-50 via-white to-purple-50">
      <div className="w-full max-w-2xl space-y-6">
        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-slate-600">
            <span>Passo {step} de 2</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step 1: Frequência */}
        {step === 1 && (
          <Card className="p-8 md:p-12 space-y-8 bg-white/80 backdrop-blur-xl border-2 border-purple-100 shadow-2xl">
            <div className="text-center space-y-4">
              <div className="text-6xl mb-4">🏋️</div>
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                Quantos dias por semana?
              </h2>
              <p className="text-slate-600 text-lg">
                Consistência é mais importante que volume
              </p>
            </div>

            <div className="grid gap-4">
              {frequencies.map((item) => (
                <button
                  key={item.value}
                  onClick={() => setDaysPerWeek(item.value)}
                  className={`
                    p-6 rounded-2xl border-2 transition-all text-left
                    hover:scale-[1.02] hover:shadow-lg
                    ${daysPerWeek === item.value
                      ? 'border-violet-500 bg-gradient-to-br from-violet-50 to-purple-50 shadow-lg'
                      : 'border-slate-200 bg-white hover:border-violet-200'
                    }
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div className={`
                      text-4xl w-16 h-16 rounded-2xl flex items-center justify-center
                      ${daysPerWeek === item.value ? 'bg-violet-500/10' : 'bg-slate-50'}
                    `}>
                      {item.emoji}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-xl text-slate-900">
                        {item.label}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        {item.description}
                      </p>
                    </div>
                    {daysPerWeek === item.value && (
                      <Zap className="w-6 h-6 text-violet-500" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            <Button
              onClick={() => setStep(2)}
              disabled={!daysPerWeek}
              className="w-full h-14 text-lg bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
              size="lg"
            >
              Continuar
            </Button>
          </Card>
        )}

        {/* Step 2: Welcome */}
        {step === 2 && (
          <Card className="p-8 md:p-12 space-y-8 bg-white/80 backdrop-blur-xl border-2 border-purple-100 shadow-2xl">
            <div className="text-center space-y-6">
              <div className="text-7xl mb-4">🎉</div>
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                Tudo pronto!
              </h2>
              <p className="text-slate-600 text-xl">
                Seu plano de treino está preparado. Vamos começar sua jornada fitness!
              </p>
            </div>

            <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 border-2 border-violet-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-violet-600" />
                  <span className="text-slate-700 font-medium">Frequência:</span>
                </div>
                <span className="text-2xl font-bold text-violet-600">
                  {daysPerWeek}x por semana
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={() => setStep(1)} 
                className="flex-1 h-14 text-lg border-2"
              >
                Voltar
              </Button>
              <Button
                onClick={handleComplete}
                disabled={loading}
                className="flex-1 h-14 text-lg bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Finalizando...
                  </>
                ) : (
                  'Começar Agora'
                )}
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
