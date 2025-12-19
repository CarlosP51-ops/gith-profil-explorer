import React from 'react';
import { useQueryClient } from '@tanstack/react-query';

const UserProfile = ({ user }) => {
  const queryClient = useQueryClient();

  // Vérifie si les données sont du cache
  const isCached = () => {
    const queryCache = queryClient.getQueryCache();
    const queries = queryCache.findAll(['user', user.login]);
    return queries.some(q => q.state.data === user);
  };

  return (
    <div className={`user-profile ${isCached() ? 'cached' : ''}`}>
      <div className="profile-header">
        <img 
          src={user.avatar_url} 
          alt={`${user.login}'s avatar`} 
          className="avatar"
        />
        <div className="profile-info">
          <h2>{user.name || user.login}</h2>
          <p className="username">@{user.login}</p>
          {user.bio && <p className="bio">{user.bio}</p>}
          
          {user.location && (
            <p className="location">📍 {user.location}</p>
          )}
          
          {user.blog && (
            <p className="blog">
              <a href={user.blog} target="_blank" rel="noopener noreferrer">
                🌐 {user.blog}
              </a>
            </p>
          )}
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat">
          <span className="stat-number">{user.public_repos}</span>
          <span className="stat-label">Dépôts</span>
        </div>
        <div className="stat">
          <span className="stat-number">{user.followers}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat">
          <span className="stat-number">{user.following}</span>
          <span className="stat-label">Following</span>
        </div>
        <div className="stat">
          <span className="stat-number">{user.public_gists}</span>
          <span className="stat-label">Gists</span>
        </div>
      </div>

      <div className="cache-indicator">
        {isCached() ? '⚡ Données en cache' : '🔄 Données fraîches'}
      </div>
    </div>
  );
};

export default UserProfile;