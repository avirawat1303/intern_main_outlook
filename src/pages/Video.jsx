import React, { useState, useEffect } from 'react';
import './Page.css';
import './VideoMetadata.css';

const Video = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const getEmbedUrl = (url) => {
    if (!url) return '';
    
    // If already an embed URL, remove metadata parameters
    if (url.includes('/embed/')) {
      // Remove all query parameters that might show metadata
      const cleanUrl = url.split('?')[0];
      return cleanUrl;
    }
    
    // YouTube URL conversion - clean version
    if (url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
      let videoId = '';
      if (url.includes('youtube.com/watch')) {
        videoId = url.split('v=')[1]?.split('&')[0];
      } else if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1]?.split('?')[0];
      }
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    }
    
    // Vimeo URL conversion - clean version
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1].split('?')[0];
      if (videoId) {
        return `https://player.vimeo.com/video/${videoId}`;
      }
    }
    
    // Synthesia URL handling - remove all metadata
    if (url.includes('synthesia.io') || url.includes('synthesia')) {
      if (url.includes('/watch/')) {
        const videoId = url.split('/watch/')[1].split('?')[0];
        if (videoId) {
          return `https://share.synthesia.io/embed/videos/${videoId}`;
        }
      }
      // Remove all query parameters from Synthesia URLs
      return url.split('?')[0];
    }
    
    // Remove all query parameters from any other video URLs
    return url.split('?')[0];
  };

  useEffect(() => {
    const handleVideoSelection = (event) => {
      const video = event.detail;
      setSelectedVideo(video);
    };

    window.addEventListener('videoSelected', handleVideoSelection);
    
    return () => {
      window.removeEventListener('videoSelected', handleVideoSelection);
    };
  }, []);

  const handlePlayVideo = () => {
    if (selectedVideo) {
      setIsPlaying(true);
      console.log('Video playing:', selectedVideo.title);
    }
  };

  if (!selectedVideo) {
    return (
      <div className="page-container">
        <div className="page-header">
          <h1>Video Tutorials</h1>
        </div>
        
        <div className="page-content">
          <div className="video-selection-prompt">
            <div className="prompt-icon">🎥</div>
            <h3>Select a Video from Sidebar</h3>
            <p>Choose a software and module from the sidebar, then select a video to watch.</p>
            <div className="selection-steps">
              <div className="step">
                <span className="step-number">1</span>
                <span>Select Software</span>
              </div>
              <div className="step">
                <span className="step-number">2</span>
                <span>Select Module</span>
              </div>
              <div className="step">
                <span className="step-number">3</span>
                <span>Choose Video</span>
              </div>
              <div className="step">
                <span className="step-number">4</span>
                <span>Watch Video</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container video-page-fullscreen">
      <div className="video-content-fullscreen">
        <div className="video-player-fullscreen">
          <iframe
            src={getEmbedUrl(selectedVideo.url)}
            title={selectedVideo.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="video-iframe-fullscreen"
          />
        </div>
      </div>
    </div>
  );
};

export default Video;