import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { CartProvider } from './context/CartContext';
import { SiteProvider } from './context/SiteContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import MenuPage from './pages/MenuPage';
import OffersPage from './pages/OffersPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import './index.css';

const theme = createTheme({
  direction: 'rtl',
  typography: { fontFamily: "'Cairo', sans-serif" },
  palette: {
    primary: { main: '#2d5016', light: '#3d6b1e', dark: '#1a2e0a' },
    secondary: { main: '#e85d24', light: '#ff8c5a', dark: '#c94d1a' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { fontFamily: "'Cairo', sans-serif", textTransform: 'none', fontWeight: 700, borderRadius: 9999 },
      },
    },
    MuiCssBaseline: {
      styleOverrides: { body: { direction: 'rtl', fontFamily: "'Cairo', sans-serif" } },
    },
  },
});

function RequireAdmin({ children }) {
  const auth = localStorage.getItem('adminAuth');
  if (!auth) return <Navigate to="/admin/login" replace />;
  try {
    const { loggedIn, time } = JSON.parse(auth);
    if (!loggedIn || Date.now() - time > 8 * 60 * 60 * 1000) {
      localStorage.removeItem('adminAuth');
      return <Navigate to="/admin/login" replace />;
    }
  } catch {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

// PageTransition فقط لصفحات الموقع العامة — مش للأدمن
function PageTransition({ children }) {
  const location = useLocation();
  const ref       = useRef(null);
  const prevPath  = useRef(location.pathname);

  useEffect(() => {
    // فقط عند تغيير pathname حقيقي (انتقال بين صفحات)
    if (prevPath.current === location.pathname) return;
    prevPath.current = location.pathname;

    window.scrollTo({ top: 0, behavior: 'instant' });
    const el = ref.current;
    if (!el) return;
    el.style.opacity   = '0';
    el.style.transform = 'translateY(12px)';
    const raf = requestAnimationFrame(() => {
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      el.style.opacity    = '1';
      el.style.transform  = 'translateY(0)';
    });
    return () => cancelAnimationFrame(raf);
  }, [location.pathname]);

  return <div ref={ref}>{children}</div>;
}

function App() {
  const [adminLoggedIn, setAdminLoggedIn] = useState(() => {
    try {
      const auth = JSON.parse(localStorage.getItem('adminAuth') || '{}');
      return auth.loggedIn && Date.now() - auth.time < 8 * 60 * 60 * 1000;
    } catch { return false; }
  });

  const handleAdminLogin  = () => setAdminLoggedIn(true);
  const handleAdminLogout = () => setAdminLoggedIn(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SiteProvider>
        <Router>
          <Routes>
            {/* ===== مسارات الأدمن ===== */}
            <Route
              path="/admin/login"
              element={
                adminLoggedIn
                  ? <Navigate to="/admin" replace />
                  : <AdminLogin onLogin={handleAdminLogin} />
              }
            />
            <Route
              path="/admin"
              element={
                <RequireAdmin>
                  <AdminDashboard onLogout={handleAdminLogout} />
                </RequireAdmin>
              }
            />
            <Route
              path="/admin/:slug"
              element={
                <RequireAdmin>
                  <AdminDashboard onLogout={handleAdminLogout} />
                </RequireAdmin>
              }
            />

            {/* ===== مسارات الموقع ===== */}
            <Route
              path="/*"
              element={
                <CartProvider>
                  <div className="app-wrapper">
                    <Navbar />
                    <main>
                      <PageTransition>
                        <Routes>
                          <Route path="/"             element={<Navigate to="/menu" replace />} />
                          <Route path="/menu"         element={<MenuPage />} />
                          <Route path="/menu/:slug"   element={<MenuPage />} />
                          <Route path="/offers"       element={<OffersPage />} />
                          <Route path="/offers/:slug" element={<OffersPage />} />
                          <Route path="*"             element={<Navigate to="/menu" replace />} />
                        </Routes>
                      </PageTransition>
                    </main>
                    <Footer />
                  </div>
                </CartProvider>
              }
            />
          </Routes>
        </Router>
      </SiteProvider>
    </ThemeProvider>
  );
}

export default App;