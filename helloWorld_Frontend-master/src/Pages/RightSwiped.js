import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { getRightSwipedPosts } from "../api/swipes";
import "./RightSwiped.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const formatTime = (iso) => {
  const date = new Date(iso);
  return date.toLocaleString();
};

const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: 1000 },
  scales: {
    y: {
      beginAtZero: true,
      max: 12,
      grid: { color: 'rgba(255, 255, 255, 0.1)' },
      ticks: {
        color: '#ffffff',
        font: { size: 12 },
        stepSize: 1
      },
      title: { display: false }
    },
    x: {
      grid: { display: false },
      ticks: {
        color: '#ffffff',
        font: { size: 11 },
        maxRotation: 0,
        minRotation: 0
      },
      title: { display: false }
    }
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
      titleColor: '#ffffff',
      bodyColor: '#ffffff',
      borderColor: '#ffffff',
      borderWidth: 1,
      padding: 10,
      callbacks: {
        title: tooltipItems => tooltipItems[0].label,
        label: context => `Swipes: ${context.parsed.y}`
      }
    }
  }
};

const RightSwiped = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rightSwipedPosts, setRightSwipedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });

  const processChartData = (posts) => {
    const today = new Date();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dates = Array.from({length: 7}, (_, i) => {
      const date = new Date();
      date.setDate(today.getDate() - (6 - i));
      return date;
    });

    const swipesByDate = posts.reduce((acc, post) => {
      const postDate = new Date(post.swipedAt);
      const dateKey = postDate.toDateString();
      acc[dateKey] = (acc[dateKey] || 0) + 1;
      return acc;
    }, {});

    const dateLabels = dates.map(date => days[date.getDay()]);
    const swipeCounts = dates.map(date => {
      const dateKey = date.toDateString();
      return swipesByDate[dateKey] || 0;
    });

    return {
      labels: dateLabels,
      datasets: [{
        label: 'Number of Swipes',
        data: swipeCounts,
        backgroundColor: '#03b1fc',
        borderColor: '#03b1fc',
        borderWidth: 1
      }]
    };
  };

  useEffect(() => {
    const fetchRightSwipes = async () => {
      if (!user?.id) return;
      
      setLoading(true);
      setError(null);
      try {
        const posts = await getRightSwipedPosts(user.id);
        setRightSwipedPosts(posts);
        setChartData(processChartData(posts));
      } catch (err) {
        console.error("Failed to fetch right swiped posts:", err);
        setError("Failed to fetch right swiped posts.");
      }
      setLoading(false);
    };
    
    fetchRightSwipes();
  }, [user]);

  const openChatWithUser = username => {
    navigate(`/chat?user=${encodeURIComponent(username)}`);
  };

  const latestPostRef = React.useRef(null);

  useEffect(() => {
    if (!loading && rightSwipedPosts.length > 0 && latestPostRef.current) {
      latestPostRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' });
    }
  }, [loading, rightSwipedPosts]);

  return (
    <div className="right-swiped-container">
      <div className="small-divs-container">
        <div className="small-div">
          <h2 className="stats-heading">Statistics</h2>
          <div className="stats-wrapper">
            <div className="stats-container">
              <div className="text-white stats-text">
                <p className="stat-line">Total Right Swipes: {rightSwipedPosts.length}</p>
                <p className="stat-line">Latest Swipe: {rightSwipedPosts[0] ? formatTime(rightSwipedPosts[0].swipedAt) : 'N/A'}</p>
                <p className="stat-line">Swipes Left: {Math.floor(Math.random() * 50) + 10}</p>
              </div>
              <div className="pie-chart-container">
                <Pie
                  data={{
                    labels: ['Right Swipes', 'Remaining'],
                    datasets: [{
                      data: [rightSwipedPosts.length, 100 - rightSwipedPosts.length],
                      backgroundColor: ['#03b1fc', '#2a2a2a'],
                      borderColor: '#03b1fc',
                      borderWidth: 2,
                      cutout: '55%',
                      spacing: 0,
                      borderRadius: 0,
                      borderJoinStyle: 'round'
                    }]
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { 
                      legend: { display: false }
                    },
                    layout: {
                      padding: 20
                    },
                    elements: {
                      arc: {
                        borderWidth: 2
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="small-div">
          <h2 className="stats-heading">Swipe Activity</h2>
          <div className="chart-container">
            {chartData.datasets.length > 0 && (
              <Bar data={chartData} options={barChartOptions} />
            )}
          </div>
        </div>
      </div>

      <div className="main-content-div">
        <h3 className="stats-heading text-center">Right Swiped Posts</h3>
        
        {loading && <div className="text-center text-gray-400 py-4">Loading...</div>}
        {error && <div className="text-center text-red-400 py-4">{error}</div>}
        
        {!loading && rightSwipedPosts.length === 0 ? (
          <div className="text-center text-gray-400 py-4">No right swipes yet.</div>
        ) : (
          <div className="post-grid">
            {[...rightSwipedPosts]
              .sort((a, b) => new Date(a.swipedAt) - new Date(b.swipedAt))
              .map((post, idx) => {
                const swipedDate = post.swipedAt ? new Date(post.swipedAt) : new Date();
                const username = post.author?.username || post.username || "Unknown";
                const postTitle = post.pname || post.title || "Untitled";
                const isLatest = idx === rightSwipedPosts.length - 1;
                
                return (
                  <div
                    key={post.id || idx}
                    ref={isLatest ? latestPostRef : null}
                    className={`post-card ${isLatest ? 'latest-post' : ''}`}
                    onClick={() => openChatWithUser(username)}
                  >
                    <div className="post-username">@{username}</div>
                    <img 
                      src={post.pimage ? (post.pimage.startsWith('http') ? post.pimage : `http://localhost:8060${post.pimage}`) : 'placeholder-image.jpg'}
                      alt={postTitle}
                      className="post-image"
                      onError={(e) => { e.target.src = 'placeholder-image.jpg' }}
                    />
                    <div className="post-bottom">
                      <div className="post-title">{postTitle}</div>
                      <div className="post-timestamp">{swipedDate.toLocaleDateString()}</div>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
};

export default RightSwiped;