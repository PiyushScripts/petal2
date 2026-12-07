import { Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { TemplatesProvider } from './context/TemplatesContext.jsx';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import { DesignsProvider } from './context/DesignsContext.jsx';
import { UIProvider } from './context/UIContext.jsx';
import Layout from './components/layout/Layout.jsx';
import ScrollToTop from './components/layout/ScrollToTop.jsx';
import AuthModal from './components/modals/AuthModal.jsx';
import TemplatePreviewModal from './components/modals/TemplatePreviewModal.jsx';
import HomePage from './pages/HomePage.jsx';
import ExplorePage from './pages/ExplorePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import MyDesigns from './pages/dashboard/MyDesigns.jsx';
import FavoritesList from './pages/dashboard/FavoritesList.jsx';
import RsvpPage from './pages/RsvpPage.jsx';
import EditorPage from './pages/EditorPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

/*
 * Component tree:
 *   Providers (Context API)  ->  Routes (React Router DOM)  ->  Pages  ->  reusable components
 *
 * Providers are nested because each one uses the ones above it
 * (e.g. FavoritesProvider needs the logged-in user from AuthProvider).
 */
export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <TemplatesProvider>
          <FavoritesProvider>
            <DesignsProvider>
              <UIProvider>
                <ScrollToTop />
                <div id="app-container">
                  <Routes>
                    {/* Pages with the navbar and footer: Layout renders them in its <Outlet /> */}
                    <Route element={<Layout />}>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/explore" element={<ExplorePage />} />
                      {/* Nested routes: /dashboard and /dashboard/favorites share the sidebar */}
                      <Route path="/dashboard" element={<DashboardPage />}>
                        <Route index element={<MyDesigns />} />
                        <Route path="favorites" element={<FavoritesList />} />
                      </Route>
                      <Route path="/rsvp" element={<RsvpPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Route>

                    {/* Full-screen editor, no navbar. :source is "template" or "design" */}
                    <Route path="/editor" element={<EditorPage />} />
                    <Route path="/editor/:source/:id" element={<EditorPage />} />
                  </Routes>

                  {/* Pop-ups shared by every page */}
                  <TemplatePreviewModal />
                  <AuthModal />
                </div>
              </UIProvider>
            </DesignsProvider>
          </FavoritesProvider>
        </TemplatesProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
