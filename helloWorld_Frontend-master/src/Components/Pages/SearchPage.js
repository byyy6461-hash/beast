import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const UserProfilePopup = ({ profile, onClose, onMessage }) => {
  if (!profile) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-8 max-w-md w-full mx-4 shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold"
        >
          ×
        </button>

        {/* Profile Image */}
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-full bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center text-white text-lg shadow-lg mb-6">
            {profile.profilePic ? (
              <img 
                src={profile.profilePic.startsWith('http') ? profile.profilePic : `http://localhost:8060${profile.profilePic}`} 
                alt={profile.firstName || profile.username} 
                className="w-full h-full object-cover rounded-full" 
              />
            ) : (
              <span className="text-3xl font-bold">{(profile.firstName || profile.username)[0]}</span>
            )}
          </div>

          {/* User Details */}
          <h2 className="text-3xl font-bold text-white mb-2">
            {profile.firstName && profile.lastName ? `${profile.firstName} ${profile.lastName}` : profile.username}
          </h2>
          {profile.designation && (
            <p className="text-green-400 font-medium mb-3 text-lg">{profile.designation}</p>
          )}
          {profile.bio && (
            <p className="text-gray-300 text-center mb-4 leading-relaxed">{profile.bio}</p>
          )}
          {profile.email && (
            <p className="text-gray-400 text-sm mb-2">📧 {profile.email}</p>
          )}
          {profile.location && (
            <p className="text-gray-400 text-sm mb-4">📍 {profile.location}</p>
          )}

          {/* Action Buttons */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => onMessage(profile)}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center"
            >
              💬 Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileCard = ({ profile, onClick }) => (
  <div 
    className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg flex flex-col items-center hover:border-green-400 transition cursor-pointer"
    onClick={() => onClick(profile)}
  >
    <div className="w-32 h-32 rounded-full bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center text-white text-lg shadow-lg mb-4">
      {profile.profilePic ? (
        <img 
          src={profile.profilePic.startsWith('http') ? profile.profilePic : `http://localhost:8060${profile.profilePic}`} 
          alt={profile.firstName || profile.username} 
          className="w-full h-full object-cover rounded-full" 
        />
      ) : (
        <span>{(profile.firstName || profile.username)[0]}</span>
      )}
    </div>
    <h1 className="text-2xl font-bold text-white mb-1">
      {profile.firstName && profile.lastName ? `${profile.firstName} ${profile.lastName}` : profile.username}
    </h1>
    <p className="text-green-400 font-medium mb-2">{profile.designation}</p>
    <p className="text-gray-300 text-center mb-4">{profile.bio}</p>
  </div>
);

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const res = await fetch("http://localhost:8060/api/profile/all");
        const data = await res.json();
        setProfiles(data);
      } catch {
        setProfiles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProfiles();
  }, []);

  const filtered = profiles.filter((p) =>
    ((p.firstName || "") + " " + (p.lastName || "") + " " + (p.username || "")).toLowerCase().includes(query.toLowerCase()) ||
    (p.designation || "").toLowerCase().includes(query.toLowerCase())
  );

  const handleProfileClick = (profile) => {
    setSelectedProfile(profile);
  };

  const handleClosePopup = () => {
    setSelectedProfile(null);
  };

  const handleMessageUser = (profile) => {
    const username = profile.username || profile.firstName;
    setSelectedProfile(null); // Close the popup
    navigate(`/chat?user=${encodeURIComponent(username)}`);
  };

  return (
    <div className="min-h-screen bg-black p-10">
      <div className="max-w-2xl mx-auto mb-8">
        <input
          type="text"
          placeholder="Search users by name or designation..."
          className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 text-lg"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {loading ? (
          <div className="text-gray-400 col-span-full text-center text-lg">Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="text-gray-400 col-span-full text-center text-lg">No profiles found.</div>
        ) : (
          filtered.map((profile) => (
            <ProfileCard 
              key={profile.username} 
              profile={profile} 
              onClick={handleProfileClick}
            />
          ))
        )}
      </div>

      {/* User Profile Popup */}
      {selectedProfile && (
        <UserProfilePopup
          profile={selectedProfile}
          onClose={handleClosePopup}
          onMessage={handleMessageUser}
        />
      )}
    </div>
  );
};

export default SearchPage;
