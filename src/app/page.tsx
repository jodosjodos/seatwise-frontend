import { Button } from '@/ui/Button';

export default function Home() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold tracking-tight text-primary-600 dark:text-primary-500">
          Seatwise Frontend
        </h1>
        <p className="text-lg text-center sm:text-left text-gray-700 dark:text-gray-300 max-w-2xl">
          Welcome to the new Next.js frontend scaffold. Pre-configured with Tailwind CSS, 
          TypeScript strict mode, ESLint, and Prettier.
        </p>
        
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <Button variant="primary" size="lg">Primary Action</Button>
          <Button variant="secondary" size="lg">Secondary Action</Button>
          <Button variant="outline" size="lg">Outline Action</Button>
        </div>
      </main>
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center text-sm text-gray-500">
        <p>© 2026 Seatwise</p>
      </footer>
    </div>
  );
}
