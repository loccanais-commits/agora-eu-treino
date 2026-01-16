import { BottomNav } from '@/components/BottomNav';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background pb-20">
      <main className="max-w-4xl mx-auto">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
