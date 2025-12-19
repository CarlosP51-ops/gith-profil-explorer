import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import SearchBar from './components/SearchBar';
import UserProfile from './components/UserProfile';
import ReposList from './components/ReposList';
import { fetchUserProfile, fetchUserRepos } from './services/githubApi';

const App = () => {
  const [username, setUsername] = useState('octocat'); // Valeur par défaut

  // Requête pour le profil utilisateur
  const { 
    data: user, 
    isLoading: isLoadingUser, 
    isError: isErrorUser, 
    error: userError 
  } = useQuery({
    queryKey: ['user', username],
    queryFn: () => fetchUserProfile(username),
    enabled: !!username, // Ne s'exécute que si username existe
  });

  // Requête pour les dépôts (dépendante du profil)
  const { 
    data: repos, 
    isLoading: isLoadingRepos 
  } = useQuery({
    queryKey: ['repos', username],
    queryFn: () => fetchUserRepos(username),
    enabled: !!user, // Ne s'exécute que si l'utilisateur existe
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🔍 GitHub Explorer</h1>
        <p>Découvrez les profils GitHub en temps réel</p>
      </header>

      <main className="app-main">
        <SearchBar 
          onSearch={setUsername} 
          isLoading={isLoadingUser}
          currentUsername={username}
        />

        <div className="profile-container">
          {isLoadingUser && (
            <div className="loading">
              <div className="spinner"></div>
              <p>Chargement du profil...</p>
            </div>
          )}

          {isErrorUser && (
            <div className="error-message">
              <h3>❌ Erreur</h3>
              <p>{userError?.message || 'Utilisateur non trouvé'}</p>
              <p>Essayez un autre nom d'utilisateur.</p>
            </div>
          )}

          {user && (
            <>
              <UserProfile user={user} />
              <ReposList 
                repos={repos || []} 
                isLoading={isLoadingRepos} 
                username={username}
              />
            </>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Propulsé par React Query • Données fournies par GitHub API</p>
      </footer>
    </div>
  );
};

export default App;