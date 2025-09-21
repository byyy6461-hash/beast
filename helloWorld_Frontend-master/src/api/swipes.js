const API_BASE = "http://localhost:8060/api";

/**
 * Get authorization headers if token exists
 */
function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { "Authorization": `Bearer ${token}` } : {};
}

export async function fetchSwipes(userId) {
  const response = await fetch(`${API_BASE}/swipes?userId=${userId}`, {
    headers: getAuthHeaders()
  });
  if (!response.ok) {
    throw new Error('Failed to fetch swipes');
  }
  return await response.json();
}

export async function swipePost({ postId, userId, direction, swipedAt }) {
  const params = new URLSearchParams({
    userId: userId.toString(),
    postId: postId.toString(),
    direction: direction,
  });
  
  if (swipedAt) {
    params.append('swipedAt', swipedAt);
  }

  const response = await fetch(`${API_BASE}/swipes?${params.toString()}`, {
    method: "POST",
    headers: getAuthHeaders()
  });
  
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to save swipe: ${response.status} ${response.statusText} - ${errorText}`);
  }
  return await response.json();
}

export async function getRightSwipedPosts(userId) {
  const response = await fetch(`${API_BASE}/swipes/inbox?userId=${userId}`, {
    headers: getAuthHeaders()
  });
  if (!response.ok) {
    throw new Error('Failed to fetch right swiped posts');
  }
  return await response.json();
}
