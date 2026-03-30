import { Outlet } from 'react-router';
import { MagentaNavigation } from './components/MagentaNavigation';
import { MagentaFooter } from './components/MagentaFooter';

export function Root() {
  return (
    <div className="min-h-screen flex flex-col">
      <MagentaNavigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <MagentaFooter />
    </div>
  );
}