import React from 'react';

const ReposList = ({ repos, isLoading, username }) => {
  if (isLoading) {
    return (
      <div className="repos-loading">
        <div className="spinner small"></div>
        <p>Chargement des dépôts...</p>
      </div>
    );
  }

  if (!repos || repos.length === 0) {
    return (
      <div className="repos-empty">
        <h3>📂 Dépôts publics</h3>
        <p>Aucun dépôt public trouvé pour {username}.</p>
      </div>
    );
  }

  return (
    <div className="repos-list">
      <h3>📂 Derniers dépôts ({repos.length})</h3>
      <div className="repos-grid">
        {repos.map((repo) => (
          <div key={repo.id} className="repo-card">
            <div className="repo-header">
              <a 
                href={repo.html_url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="repo-name"
              >
                {repo.name}
              </a>
              {repo.language && (
                <span className="repo-language">{repo.language}</span>
              )}
            </div>
            
            {repo.description && (
              <p className="repo-description">{repo.description}</p>
            )}
            
            <div className="repo-stats">
              <span className="repo-stat">⭐ {repo.stargazers_count}</span>
              <span className="repo-stat">🍴 {repo.forks_count}</span>
              <span className="repo-stat">
                📅 {new Date(repo.updated_at).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReposList;