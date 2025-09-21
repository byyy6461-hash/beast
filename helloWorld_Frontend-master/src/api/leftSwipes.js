const API_BASE = "http://localhost:8060/api";

/**
 * Get authorization headers if token exists
 */
function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { "Authorization": `Bearer ${token}` } : {};
}

export async function leftSwipePost({ postId, userId, timestamp }) {
  const res = await fetch(`${API_BASE}/left-swipes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders()
    },
    body: JSON.stringify({ postId, userId, timestamp }),
  });
  
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to save left swipe: ${res.status} ${res.statusText} - ${errorText}`);
  }
  return res.json();
}

export async function getLeftSwipedPostIds(userId) {
  const res = await fetch(`${API_BASE}/left-swipes/ids/${userId}`, {
    headers: getAuthHeaders()
  });
  
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to get left swiped post IDs: ${res.status} ${res.statusText} - ${errorText}`);
  }
  return res.json();
}