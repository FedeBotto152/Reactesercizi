import { useQuery } from "@tanstack/react-query";

async function fetchGithubUser(username) {
  const response = await fetch(`https://api.github.com/users/${username}`);

  if (!response.ok) {
    throw new Error("User not found");
  }

  return response.json();
}

function useGithubUser(username) {
  const { data, error, isLoading, refetch } = useQuery({
    queryKey: ["githubUser", username],
    queryFn: () => fetchGithubUser(username),
    enabled: username !== null,
  });

  return {
    user: data,
    error,
    loading: isLoading,
    refetch,
  };
}

export default useGithubUser;