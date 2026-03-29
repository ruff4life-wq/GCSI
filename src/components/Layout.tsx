import Navbar from './Navbar';
import { Footer } from './Footer';
import { TrustBar, UpcomingTraining, ReferColleague } from './FeatureSections';
import { useLocation, Outlet } from 'react-router-dom';

export function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
        {isHome && (
          <>
            <TrustBar />
            <UpcomingTraining />
            <ReferColleague />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
