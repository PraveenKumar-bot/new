
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  console.error("API_BASE_URL is not defined in .env");
}

export const fetchPosts = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`);
    if (!response.ok) {
      throw new Error(`Error fetching posts: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    return data.posts;
  } catch (error) {
    console.error("Failed to fetch posts:", error);
    throw error;
  }
};
