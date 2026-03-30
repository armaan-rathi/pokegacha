import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { useCollection } from './hooks/useCollection';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import PullPage from './pages/PullPage';
import CollectionPage from './pages/CollectionPage';

function AuthenticatedApp({ auth }) {
  const { userData, updateUserData, currentUser, logout } = auth;
  const collectionHook = useCollection(userData, updateUserData);

  return (
    <Layout coins={collectionHook.coins} username={currentUser} onLogout={logout} onAddCoins={collectionHook.addCoins}>
      <Routes>
        <Route path="/pull" element={<PullPage collectionHook={collectionHook} />} />
        <Route path="/collection" element={<CollectionPage collectionHook={collectionHook} />} />
        <Route path="*" element={<Navigate to="/pull" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  const auth = useAuth();

  return (
    <BrowserRouter>
      {auth.isLoggedIn ? (
        <AuthenticatedApp auth={auth} />
      ) : (
        <Routes>
          <Route path="*" element={<LoginPage onLogin={auth.login} />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}
