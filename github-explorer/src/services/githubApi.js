import axios from 'axios';

const GITHUB_API = 'https://api.github.com';

// Configuration d'Axios
const githubApi = axios.create({
  baseURL: GITHUB_API,
  headers: {
    'Accept': 'application/vnd.github.v3+json',
  },
});

// Fonctions pour récupérer les données
export const fetchUserProfile = async (username) => {
  if (!username) return null;
  
  const { data } = await githubApi.get(`/users/${username}`);
  return data;
};

export const fetchUserRepos = async (username) => {
  if (!username) return [];
  
  const { data } = await githubApi.get(`/users/${username}/repos`, {
    params: {
      sort: 'updated',
      per_page: 10,
    },
  });
  return data;
};

export const prefetchUserData = async (username, queryClient) => {
  await queryClient.prefetchQuery(
    ['user', username],
    () => fetchUserProfile(username)
  );
};