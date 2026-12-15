import { useState } from 'react';
import Sidebar from '../Components/common/Sidebar';
import Header from '../Components/common/Header';

export default function AppLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);

  const toggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setDesktopOpen((prev) => !prev);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-300"
    >
      {/* Mobile/Tablet Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <Sidebar
        mobileOpen={mobileOpen}
        desktopOpen={desktopOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onToggleSidebar={toggleSidebar}
      />

      <div
        className={`flex flex-col min-h-screen transition-all duration-300 ${
          desktopOpen ? 'lg:pr-72' : 'lg:pr-0'
        }`}
      >
        <Header desktopOpen={desktopOpen} onToggleSidebar={toggleSidebar} />
        <main className="flex-1 pt-20">
          <div className="p-4 sm:p-6 lg:p-space-xl max-w-full overflow-x-hidden">{children}</div>
        </main>
      </div>
    </div>
  );
}
