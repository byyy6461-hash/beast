const API_BASE = "http://localhost:8060/api/posts";

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { "Authorization": `Bearer ${token}` } : {};
}

export async function createPost(postData, authorId) {
  console.log('Creating post with data:', postData);
  console.log('Author ID:', authorId);
  
  try {
    const res = await fetch(`${API_BASE}?authorId=${authorId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders()
      },
      body: JSON.stringify(postData),
    });
    
    const text = await res.text();
    console.log('Response text:', text);

    if (!res.ok) {
      console.error('Server error:', {
        status: res.status,
        statusText: res.statusText,
        responseText: text
      });
      throw new Error(`Failed to create post: ${res.status} ${res.statusText} - ${text}`);
    }

    try {
      const data = JSON.parse(text);
      console.log('Successfully created post:', data);
      return data;
    } catch (e) {
      console.error('Failed to parse response as JSON:', e);
      throw new Error('Invalid response format from server');
    }
  } catch (error) {
    console.error('Error in createPost:', error);
    throw error;
  }
}

export async function fetchPosts() {
  const res = await fetch(API_BASE);
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to fetch posts: ${res.status} ${res.statusText} - ${errorText}`);
  }
  return res.json();
}

export async function fetchFilteredPosts(userId) {
  const res = await fetch(`${API_BASE}/feed?userId=${userId}`, {
    headers: getAuthHeaders()
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to fetch filtered posts: ${res.status} ${res.statusText} - ${errorText}`);
  }
  return res.json();
}

export async function fetchUserPosts(userId) {
  const res = await fetch(`${API_BASE}/user/${userId}`, {
    headers: getAuthHeaders()
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Failed to fetch user posts: ${res.status} ${res.statusText} - ${errorText}`);
  }
  return res.json();
}
