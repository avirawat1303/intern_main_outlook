import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import '../pages/Page.css'

const VideoSidebar = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedSoftware, setSelectedSoftware] = useState('');
  const [selectedModule, setSelectedModule] = useState('');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Get unique software and modules from videos
  const [softwareList, setSoftwareList] = useState([]);
  const [moduleList, setModuleList] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const session = localStorage.getItem('session');
        if (!session) {
          setError('No authentication session found');
          setLoading(false);
          return;
        }

        const parsedSession = JSON.parse(session);
        const token = parsedSession.access_token;

        const response = await fetch('http://localhost:3001/api/videos', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.success) {
          const transformedVideos = data.data.map(video => ({
            id: video.id,
            title: video.title,
            thumbnail: '🎥',
            duration: 'N/A',
            views: 'N/A',
            date: new Date(video.created_at).toLocaleDateString(),
            created_at: video.created_at, // Keep original for Video.jsx
            provider: video.provider,
            url: video.url,
            software_name: video.software_name,
            module_name: video.module_name
          }));
          setVideos(transformedVideos);
          
          // Extract unique software and modules
          const software = [...new Set(transformedVideos.map(v => v.software_name))].filter(Boolean);
          const modules = [...new Set(transformedVideos.map(v => v.module_name))].filter(Boolean);
          
          setSoftwareList(software);
          setModuleList(modules);
          setFilteredVideos(transformedVideos);
        } else {
          setError('Failed to fetch videos');
        }
      } catch (err) {
        console.error('Error fetching videos:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  // Filter videos based on selected software and module
  useEffect(() => {
    let filtered = videos;
    
    if (selectedSoftware) {
      filtered = filtered.filter(video => video.software_name === selectedSoftware);
    }
    
    if (selectedModule) {
      filtered = filtered.filter(video => video.module_name === selectedModule);
    }
    
    setFilteredVideos(filtered);
  }, [selectedSoftware, selectedModule, videos]);

  const handleSoftwareSelect = (software) => {
    setSelectedSoftware(software);
    setSelectedModule(''); // Reset module when software changes
    setSelectedVideo(null);
    setIsPlaying(false);
  };

  const handleModuleSelect = (module) => {
    setSelectedModule(module);
    setSelectedVideo(null);
    setIsPlaying(false);
  };

  const handleVideoSelect = (video) => {
    setSelectedVideo(video);
    setIsPlaying(false);
    // Emit event to Video page to display in main content area
    const videoSelectedEvent = new CustomEvent('videoSelected', {
      detail: video
    });
    window.dispatchEvent(videoSelectedEvent);
  };

  const handlePlayVideo = () => {
    if (selectedVideo) {
      setIsPlaying(true);
      // Video will be displayed in main content area via event
      const videoSelectedEvent = new CustomEvent('videoSelected', {
        detail: selectedVideo
      });
      window.dispatchEvent(videoSelectedEvent);
    }
  };

  const clearFilters = () => {
    setSelectedSoftware('');
    setSelectedModule('');
    setSelectedVideo(null);
    setIsPlaying(false);
    setFilteredVideos(videos);
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner"></div>
        <p>Loading videos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-state">
        <div className="error-icon">⚠️</div>
        <h3>Error Loading Videos</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="video-sidebar">
      <div className="filter-section">
        <h3>🖥 Software</h3>
        <div className="software-list">
          <button 
            className={`software-item ${!selectedSoftware ? 'active' : ''}`}
            onClick={() => clearFilters()}
          >
            All Software
          </button>
          {softwareList.map(software => (
            <button
              key={software}
              className={`software-item ${selectedSoftware === software ? 'active' : ''}`}
              onClick={() => handleSoftwareSelect(software)}
            >
              {software}
            </button>
          ))}
        </div>
      </div>

      {selectedSoftware && (
        <div className="filter-section">
          <h3>📚 Modules</h3>
          <div className="module-list">
            {moduleList
              .filter(module => {
                const moduleVideos = videos.filter(v => v.software_name === selectedSoftware);
                return moduleVideos.some(v => v.module_name === module);
              })
              .map(module => (
                <button
                  key={module}
                  className={`module-item ${selectedModule === module ? 'active' : ''}`}
                  onClick={() => handleModuleSelect(module)}
                >
                  {module}
                </button>
              ))}
          </div>
        </div>
      )}

      {selectedSoftware && selectedModule && (
        <div className="filter-section">
          <h3>🎥 Videos</h3>
          <div className="video-list-sidebar">
            {filteredVideos.map(video => (
              <div
                key={video.id}
                className={`video-item-sidebar ${selectedVideo?.id === video.id ? 'active' : ''}`}
                onClick={() => handleVideoSelect(video)}
              >
                <div className="video-info">
                  <span className="video-title">{video.title}</span>
                  <span className="video-date">{video.date}</span>
                </div>
                {video.provider && (
                  <div className="video-provider">
                    Provider: {video.provider}
                  </div>
                )}
                {video.url && (
                  <div className="video-url">
                    <span className="video-url-text">Click to watch</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default VideoSidebar
