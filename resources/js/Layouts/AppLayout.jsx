import Sidebar from '../Components/common/Sidebar';
import Header from '../Components/common/Header';

export default function AppLayout({ children }) {
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-300"
    >
      <Sidebar />
      <div className="pr-72 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 pt-20">
          <div className="p-space-md lg:p-space-xl">{children}</div>
        </main>
      </div>
    </div>
  );
}