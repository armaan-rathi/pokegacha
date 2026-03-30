import { useLocalStorage } from './useLocalStorage';
import { STARTING_COINS } from '../data/constants';

export function useAuth() {
  const [currentUser, setCurrentUser] = useLocalStorage('poke-gacha-current-user', null);
  const [users, setUsers] = useLocalStorage('poke-gacha-users', {});

  function login(username) {
    const trimmed = username.trim().toLowerCase();
    if (!trimmed) return false;

    setUsers(prev => {
      if (!prev[trimmed]) {
        return {
          ...prev,
          [trimmed]: {
            username: trimmed,
            coins: STARTING_COINS,
            collection: {},
            totalPulls: 0,
          },
        };
      }
      return prev;
    });

    setCurrentUser(trimmed);
    return true;
  }

  function logout() {
    setCurrentUser(null);
  }

  const userData = currentUser ? users[currentUser] : null;

  function updateUserData(updater) {
    setUsers(prev => {
      const current = prev[currentUser];
      if (!current) return prev;
      return {
        ...prev,
        [currentUser]: updater(current),
      };
    });
  }

  return {
    currentUser,
    userData,
    users,
    login,
    logout,
    updateUserData,
    isLoggedIn: !!currentUser,
  };
}
