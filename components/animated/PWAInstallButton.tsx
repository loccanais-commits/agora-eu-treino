'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Download, 
  Smartphone, 
  X, 
  Share, 
  PlusSquare,
  Check
} from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function PWAInstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Detecta iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);

    // Verifica se já está instalado
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    // Evento do Chrome/Android
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // Detecta instalação
    window.addEventListener('appinstalled', () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSGuide(true);
      return;
    }

    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    
    setDeferredPrompt(null);
  };

  if (isInstalled) {
    return (
      <Card className="p-4 border-green-500/30 bg-green-500/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
            <Check className="w-5 h-5 text-green-500" />
          </div>
          <div>
            <h4 className="font-bold text-foreground">App Instalado!</h4>
            <p className="text-sm text-muted-foreground">
              O app está na sua tela inicial
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <>
      <Card className="p-4 border-primary/30">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-bold text-foreground">Instalar App</h4>
            <p className="text-sm text-muted-foreground">
              Adicione à tela inicial para acesso rápido
            </p>
          </div>
        </div>

        <Button 
          onClick={handleInstallClick}
          className="w-full"
          variant="default"
        >
          <Download className="w-4 h-4 mr-2" />
          {isIOS ? 'Como Instalar' : 'Instalar Agora'}
        </Button>
      </Card>

      {/* iOS Installation Guide Modal */}
      <AnimatePresence>
        {showIOSGuide && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 flex items-end justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowIOSGuide(false)}
          >
            <motion.div
              className="bg-card w-full max-w-md rounded-t-3xl p-6"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-foreground">
                  Instalar no iPhone/iPad
                </h3>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setShowIOSGuide(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-6">
                {/* Passo 1 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-bold text-primary">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Toque no botão Compartilhar
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Na barra inferior do Safari, toque em
                    </p>
                    <div className="mt-2 p-3 bg-muted rounded-lg inline-flex items-center gap-2">
                      <Share className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium">Compartilhar</span>
                    </div>
                  </div>
                </div>

                {/* Passo 2 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-bold text-primary">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Adicionar à Tela de Início
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Role para baixo e toque em
                    </p>
                    <div className="mt-2 p-3 bg-muted rounded-lg inline-flex items-center gap-2">
                      <PlusSquare className="w-5 h-5 text-primary" />
                      <span className="text-sm font-medium">Adicionar à Tela de Início</span>
                    </div>
                  </div>
                </div>

                {/* Passo 3 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-bold text-primary">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Confirme a instalação
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Toque em "Adicionar" no canto superior direito
                    </p>
                  </div>
                </div>
              </div>

              <Button 
                className="w-full mt-6" 
                onClick={() => setShowIOSGuide(false)}
              >
                Entendi!
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
