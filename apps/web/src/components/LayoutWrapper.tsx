'use client';

import { usePathname } from 'next/navigation';
import Sidebar from './Sidebar';

/** Routes where the sidebar should be hidden (e.g. login page) */
const NO_SIDEBAR_ROUTES = ['/login'];

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const showSidebar = !NO_SIDEBAR_ROUTES.includes(pathname);

  return (
    <div className="app-container">
      {showSidebar && <Sidebar />}
      <main className={showSidebar ? 'main-content' : ''} style={!showSidebar ? { flex: 1, width: '100%' } : undefined}>{children}</main>
    </div>
  );
}
