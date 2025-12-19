import React, { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { prefetchUserData } from '../services/githubApi';

const SearchBar = ({ onSearch, isLoading, currentUsername }) => {
  const [inputValue, setInputValue] = useState(currentUsername || '');
  const queryClient = useQueryClient();

  // Préchargement au survol
  const handleMouseEnter = (username) => {
    if (username && username !== currentUsername) {
      prefetchUserData(username, queryClient);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
    }
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <div className="search-input-group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Entrez un nom d'utilisateur GitHub..."
            className="search-input"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="search-button"
            disabled={isLoading}
          >
            {isLoading ? 'Recherche...' : '🔍 Rechercher'}
          </button>
        </div>
      </form>
      
      <div className="search-hints">
        <p>Exemples : 
          <span 
            className="hint-link"
            onMouseEnter={() => handleMouseEnter('octocat')}
            onClick={() => setInputValue('octocat')}
          >
            octocat
          </span>, 
          <span 
            className="hint-link"
            onMouseEnter={() => handleMouseEnter('facebook')}
            onClick={() => setInputValue('facebook')}
          >
            facebook
          </span>, 
          <span 
            className="hint-link"
            onMouseEnter={() => handleMouseEnter('vercel')}
            onClick={() => setInputValue('vercel')}
          >
            vercel
          </span>
        </p>
      </div>
    </div>
  );
};

export default SearchBar;