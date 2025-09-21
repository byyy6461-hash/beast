import { useAppContext } from "../AppContext";
import { useAuth } from "../AuthContext";
import React, { useState, useEffect } from "react";
import "./Profile.css";

const Profile = () => {
  const { user, setUser, logout } = useAuth();
  const { userPosts, fetchUserPosts } = useAppContext();
  const [editOpen, setEditOpen] = useState(false);
  const [flippedCards, setFlippedCards] = useState(new Set());
  const [form, setForm] = useState({
    username: user?.username || "",
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    designation: user?.designation || "",
    bio: user?.bio || "",
    emailAddress: user?.emailAddress || "",
    profilePic: user?.profilePic || ""
  });

  useEffect(() => {
    // Fetch profile for current user
    if (!form.username) return;
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:8060/api/profile/${form.username}`, {
          headers: {
            ...(token ? { "Authorization": `Bearer ${token}` } : {})
          }
        });
        if (res.ok) {
          const data = await res.json();
          setForm(f => ({ ...f, ...data }));
        }
      } catch {}
    };
    fetchProfile();
  }, [form.username]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const handleEditPost = (postId) => {
    // TODO: Implement post editing functionality
    console.log("Editing post:", postId);
  };

  const handleDeletePost = (postId) => {
    // TODO: Implement post deletion functionality
    console.log("Deleting post:", postId);
  };

  const handleCardFlip = (postId, e) => {
    // Don't flip if clicking on buttons
    if (e.target.closest('.post-btn')) return;
    
    setFlippedCards(prev => {
      const newFlipped = new Set(prev);
      if (newFlipped.has(postId)) {
        newFlipped.delete(postId);
      } else {
        newFlipped.add(postId);
      }
      return newFlipped;
    });
  };

  // Posts are now fetched automatically in AppContext on user change

  return (
    <div className="profile-container">
      {/* Main section with left and right panels */}
      <div className="profile-main-section">
        {/* Left section - Profile Details */}
        <div className="profile-left-section">
          <div className="profile-horizontal-layout">
            <div className="profile-image-container">
              {form.profilePic ? (
                <img 
                  src={form.profilePic.startsWith('http') ? form.profilePic : `http://localhost:8060${form.profilePic}`} 
                  alt="Profile" 
                  className="profile-image" 
                />
              ) : (
                <div className="profile-image profile-placeholder">
                  {form.firstName ? form.firstName[0].toUpperCase() : "U"}
                </div>
              )}
            </div>
            <div className="profile-details">
              <div className="profile-header">
                <h1>{form.firstName} {form.lastName}</h1>
                <p className="profile-designation">{form.designation || "No designation"}</p>
                <div className="profile-bio">
                  <p>{form.bio || "No bio yet"}</p>
                </div>
                <div className="profile-stats">
                  <div>
                    <p className="stat-value">{userPosts.length}</p>
                    <p className="stat-label">Posts</p>
                  </div>
                  <div className="stat-divider" />
                  <div>
                    <p className="stat-value">0</p>
                    <p className="stat-label">Followers</p>
                  </div>
                  <div className="stat-divider" />
                  <div>
                    <p className="stat-value">0</p>
                    <p className="stat-label">Following</p>
                  </div>
                </div>
              </div>
              <div className="profile-info">
                <div className="profile-buttons">
                  <button
                    onClick={() => setEditOpen(true)}
                    className="edit-profile-btn"
                  >
                    Edit Profile
                  </button>
                  <button
                    onClick={logout}
                    className="logout-btn"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right section - Reserved for future use */}
        <div className="profile-right-section">
          {/* Content will be added later */}
        </div>
      </div>

      {/* Posts Section */}
      <div className="profile-posts-section">
        <h2 className="text-2xl font-bold mb-6 text-green-400">My Posts</h2>
        <div className="posts-grid">
          {userPosts.length === 0 ? (
            <div className="text-gray-400 col-span-full text-center text-lg">No posts yet.</div>
          ) : (
            userPosts.map((post) => (
              <div key={post.id} className="post-card-container">
                <div 
                  className={`post-card ${flippedCards.has(post.id) ? 'flipped' : ''}`}
                  onClick={(e) => handleCardFlip(post.id, e)}
                >
                  <div className="post-card-front">
                    <button 
                      className="post-close" 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeletePost(post.id);
                      }}
                      title="Delete post"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                    <div className="post-card-image">
                      {post.pimage ? (
                        <img 
                          src={`http://localhost:8060${post.pimage}`} 
                          alt={post.pname}
                        />
                      ) : (
                        <div className="post-placeholder"></div>
                      )}
                    </div>
                    <div className="post-header">
                      <h3 className="post-title" title={post.pname}>{post.pname}</h3>
                      <button 
                        className="post-btn post-edit-btn" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditPost(post.id);
                        }}
                        title="Edit post"
                      >
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>
                    </div>
                  </div>
                  <div className="post-card-back">
                    <p className="post-description">{post.pdescription || 'No description available.'}</p>
                    <button className="flip-back-btn" onClick={(e) => handleCardFlip(post.id, e)}>
                      Click to flip back
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-md shadow-xl relative">
            <button
              className="absolute top-4 right-4 text-white text-xl font-bold bg-transparent border-none cursor-pointer"
              onClick={() => setEditOpen(false)}
              aria-label="Close"
              style={{ background: 'none', border: 'none', padding: 0 }}
            >
              &#10005;
            </button>
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Edit Profile</h2>
            {error && <div className="text-green-500 mb-2 text-center">{error}</div>}
            <form
              onSubmit={async e => {
                e.preventDefault();
                setLoading(true);
                setError("");
                try {
                  const token = localStorage.getItem("token");
                  const res = await fetch("http://localhost:8060/api/profile/edit", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      ...(token ? { "Authorization": `Bearer ${token}` } : {})
                    },
                    body: JSON.stringify(form)
                  });
                  let saved = form;
                  if (res.ok) {
                    saved = await res.json();
                  }
                  setUser(saved);
                  setForm(f => ({ ...f, ...saved }));
                  setError("Profile updated");
                  setTimeout(() => {
                    setError("");
                    setEditOpen(false);
                  }, 1500);
                } finally {
                  setLoading(false);
                }
              }}
              className="flex flex-col gap-4"
            >
              <input
                type="text"
                placeholder="First Name"
                value={form.firstName}
                onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))}
                className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700"
                required
              />
              <input
                type="text"
                placeholder="Last Name"
                value={form.lastName}
                onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))}
                className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={form.emailAddress}
                onChange={e => setForm(f => ({ ...f, emailAddress: e.target.value }))}
                className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700"
                required
              />
              <input
                type="text"
                placeholder="Designation"
                value={form.designation}
                onChange={e => setForm(f => ({ ...f, designation: e.target.value }))}
                className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700"
              />
              <textarea
                placeholder="Bio"
                value={form.bio}
                onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700"
                rows={3}
              />
              <label className="text-gray-400 mb-1">Profile Image</label>
              <input
                type="file"
                accept="image/*"
                className="px-4 py-2 rounded bg-gray-800 text-white border border-gray-700"
                onChange={async e => {
                  const file = e.target.files[0];
                  if (!file) return;
                  setLoading(true);
                  setError("");
                  try {
                    const formData = new FormData();
                    formData.append("file", file);
                    const token = localStorage.getItem("token");
                    const res = await fetch("http://localhost:8060/api/images/upload", {
                      method: "POST",
                      headers: {
                        ...(token ? { "Authorization": `Bearer ${token}` } : {})
                      },
                      body: formData
                    });
                    if (!res.ok) throw new Error("Image upload failed");
                    const data = await res.json();
                    setForm(f => ({ ...f, profilePic: data.url || data.path || data.imageUrl || "" }));
                  } catch (err) {
                    setError("Image upload failed");
                  } finally {
                    setLoading(false);
                  }
                }}
              />
              <button
                type="submit"
                className="mt-4 px-6 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors"
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
