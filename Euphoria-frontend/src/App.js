import React, { useState, useRef, useEffect, useCallback } from 'react';

// --- Helper: Icon Components ---
// NEW: Added Queue icon
const QueueIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg> );
const VolumeUpIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg> );
const VolumeMuteIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg> );
const ShuffleIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 3 21 3 21 8" /><line x1="4" y1="20" x2="21" y2="3" /><polyline points="16 17 21 17 21 22" /><line x1="4" y1="4" x2="15" y2="15" /></svg> );
const RepeatIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg> );
const TrashIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg> );
const EuphoriaLogo = (props) => ( <svg {...props} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path d="M20,80 Q50,20 80,80" /><path d="M25,70 Q50,40 75,70" /><circle cx="50" cy="50" r="45" /></svg> );
const HomeIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg> );
const SearchIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg> );
const LibraryIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 6 4 14" /><path d="M12 6v14" /><path d="M8 8v12" /><path d="M4 4v16" /></svg> );
const UploadIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg> );
const PlayIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg> );
const PauseIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg> );
const SkipBackIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="19 20 9 12 19 4 19 20" /><line x1="5" y1="19" x2="5" y2="5" /></svg> );
const SkipForwardIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 4 15 12 5 20 5 4" /><line x1="19" y1="5" x2="19" y2="19" /></svg> );
const SpeakerIcon = (props) => ( <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><circle cx="12" cy="14" r="4" /><line x1="12" y1="6" x2="12.01" y2="6" /></svg>);
const Spinner = () => ( <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div> );

// --- Main App Component ---
export default function App() {
  const [localSongs, setLocalSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeView, setActiveView] = useState({ type: 'home' });
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  const audioRef = useRef(null);
  
  const [isSongLoading, setSongLoading] = useState(false);
  const [repeatMode, setRepeatMode] = useState('none');
  const [isShuffled, setIsShuffled] = useState(false);

  const [playQueue, setPlayQueue] = useState([]);
  const [originalQueue, setOriginalQueue] = useState([]);

  // NEW: State for the "Up Next" queue and context menu
  const [upNextQueue, setUpNextQueue] = useState([]);
  const [isQueueViewOpen, setQueueViewOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0, song: null });

  useEffect(() => {
    const fetchLocalSongs = async () => {
      try {
        const response = await fetch('/api/local/songs');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setLocalSongs(data);
      } catch (error) { console.error("Failed to fetch local songs:", error); }
    };
    fetchLocalSongs();
  }, []);

  // NEW: Effect to close context menu on any click
  useEffect(() => {
      const handleClickOutside = () => setContextMenu({ visible: false, x:0, y:0, song: null });
      window.addEventListener('click', handleClickOutside);
      return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleSongEnd = () => handleSkipForward();
    const handleCanPlay = () => setSongLoading(false);

    audio.addEventListener('ended', handleSongEnd);
    audio.addEventListener('canplay', handleCanPlay);

    return () => {
      audio.removeEventListener('ended', handleSongEnd);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, [currentSong, repeatMode, isShuffled, playQueue, upNextQueue]); // NEW: Added upNextQueue dependency

  const setPlaybackQueues = (songs, startSong) => {
    let queue = [...songs];
    let currentIdx = queue.findIndex(s => s.id === startSong.id);
    if (currentIdx > 0) {
      queue = [...queue.slice(currentIdx), ...queue.slice(0, currentIdx)];
    }
    setOriginalQueue(queue);
    if (isShuffled) {
        const firstSong = queue.shift();
        const shuffledRest = queue.sort(() => Math.random() - 0.5);
        setPlayQueue([firstSong, ...shuffledRest]);
    } else {
        setPlayQueue(queue);
    }
  };

  const playSong = useCallback((song, playlistContext) => {
    if (playlistContext && playlistContext.length > 0) {
      setPlaybackQueues(playlistContext, song);
    }
    setCurrentSong(song);
    setIsPlaying(true);
    setSongLoading(true);
    if (audioRef.current) {
      let streamUrl = '';
      if (song.source_type === 'LOCAL') {
        streamUrl = `/api/local/stream/${song.id}`;
      } else if (song.artists && song.artists.length > 0) {
        const songTitle = encodeURIComponent(song.name);
        const artistName = encodeURIComponent(song.artists[0].name);
        streamUrl = `/api/spotify/stream/${songTitle}/${artistName}`;
      }
      audioRef.current.src = streamUrl;
      audioRef.current.play().catch(e => {
        console.error("Audio playback error:", e)
        setSongLoading(false);
      });
    }
  }, [isShuffled]);

  const handlePlayPause = () => {
    if (currentSong && !isSongLoading) {
      setIsPlaying(!isPlaying);
      isPlaying ? audioRef.current.pause() : audioRef.current.play();
    }
  };

  const handleSkipForward = () => {
    // NEW: Prioritize the "Up Next" queue
    if (upNextQueue.length > 0) {
        const nextSong = upNextQueue[0];
        setUpNextQueue(prev => prev.slice(1)); // Remove song from queue
        playSong(nextSong, null); // Play it without changing the main playlist context
        return;
    }
    
    if (!currentSong || playQueue.length === 0) return;
    if (repeatMode === 'one') {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        return;
    }
    const currentIndex = playQueue.findIndex(s => s.id === currentSong.id);
    let nextIndex = currentIndex + 1;
    if (nextIndex >= playQueue.length) {
        if (repeatMode === 'all') {
            nextIndex = 0;
        } else {
            setIsPlaying(false);
            return;
        }
    }
    playSong(playQueue[nextIndex], []);
  };

  const handleSkipBack = () => {
      if (!currentSong || playQueue.length === 0) return;
      if (audioRef.current.currentTime > 3) {
          audioRef.current.currentTime = 0;
          return;
      }
      const currentIndex = playQueue.findIndex(s => s.id === currentSong.id);
      let prevIndex = currentIndex - 1;
      if (prevIndex < 0) {
          prevIndex = playQueue.length - 1;
      }
      playSong(playQueue[prevIndex], []);
  };
  
  const handleToggleShuffle = () => {
      const newShuffleState = !isShuffled;
      setIsShuffled(newShuffleState);
      if (newShuffleState) {
          const currentIdx = originalQueue.findIndex(s => s.id === currentSong.id);
          const currentSongInQueue = originalQueue[currentIdx];
          const remainingSongs = originalQueue.filter(s => s.id !== currentSong.id);
          const shuffledRemaining = remainingSongs.sort(() => Math.random() - 0.5);
          setPlayQueue([currentSongInQueue, ...shuffledRemaining]);
      } else {
          const currentIdx = originalQueue.findIndex(s => s.id === currentSong.id);
          const reorderedQueue = [...originalQueue.slice(currentIdx), ...originalQueue.slice(0, currentIdx)];
          setPlayQueue(reorderedQueue);
      }
  };

  const handleToggleRepeat = () => {
      const modes = ['none', 'all', 'one'];
      const nextIndex = (modes.indexOf(repeatMode) + 1) % modes.length;
      setRepeatMode(modes[nextIndex]);
  };
  
  // NEW: Handlers for context menu and adding to queue
  const handleContextMenu = (e, song) => {
      e.preventDefault();
      setContextMenu({ visible: true, x: e.pageX, y: e.pageY, song });
  };

  const handleAddToQueue = () => {
      if (contextMenu.song) {
          setUpNextQueue(prev => [...prev, contextMenu.song]);
      }
      setContextMenu({ visible: false, x: 0, y: 0, song: null }); // Close menu
  };


  const handleUploadSuccess = (newSong) => {
    setLocalSongs(prev => [...prev, newSong]);
    setUploadModalOpen(false);
  };
  
  const handleDeleteSong = async (songIdToDelete) => {
    if (!window.confirm("Are you sure you want to delete this song? This action cannot be undone.")) return;
    try {
        const response = await fetch(`/api/local/songs/${songIdToDelete}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Failed to delete the song from the server.');
        setLocalSongs(prevSongs => prevSongs.filter(song => song.id !== songIdToDelete));
        if (currentSong?.id === songIdToDelete) {
            audioRef.current.pause();
            audioRef.current.src = '';
            setCurrentSong(null);
            setIsPlaying(false);
        }
    } catch (error) {
        console.error("Error deleting song:", error);
        alert("Could not delete the song. Please try again.");
    }
  };

  const renderView = () => {
    switch (activeView.type) {
      case 'search':
        return <SearchView onPlaySong={playSong} setActiveView={setActiveView} onContextMenu={handleContextMenu} />;
      case 'library':
        return <PlaylistView 
                  title="Your Library" 
                  songs={localSongs} 
                  onPlaySong={(song) => playSong(song, localSongs)}
                  currentSong={currentSong} 
                  onDeleteSong={handleDeleteSong}
                  onUploadClick={() => setUploadModalOpen(true)}
                  onContextMenu={handleContextMenu}
               />;
      case 'album':
        return <AlbumView albumId={activeView.id} onPlaySong={playSong} currentSong={currentSong} onContextMenu={handleContextMenu} />;
      default:
        return <HomeView setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="bg-black text-gray-300 min-h-screen font-sans flex flex-col">
      <div className="flex flex-1" style={{ height: 'calc(100vh - 90px)' }}>
        <Sidebar activeView={activeView} setActiveView={setActiveView} onQueueClick={() => setQueueViewOpen(true)} />
        {renderView()}
      </div>
      <PlayerControls 
        currentSong={currentSong} isPlaying={isPlaying} onPlayPause={handlePlayPause} audioRef={audioRef}
        isSongLoading={isSongLoading} onSkipForward={handleSkipForward} onSkipBack={handleSkipBack}
        repeatMode={repeatMode} isShuffled={isShuffled} onToggleRepeat={handleToggleRepeat} onToggleShuffle={handleToggleShuffle}
      />
      <UploadModal isOpen={isUploadModalOpen} onClose={() => setUploadModalOpen(false)} onUploadSuccess={handleUploadSuccess} />
      <audio ref={audioRef} />
      {/* NEW: Render new components */}
      <ContextMenu menu={contextMenu} onAddToQueue={handleAddToQueue} />
      <QueueView isOpen={isQueueViewOpen} onClose={() => setQueueViewOpen(false)} queue={upNextQueue} setQueue={setUpNextQueue} />
    </div>
  );
}

// --- NEW: ContextMenu Component ---
const ContextMenu = ({ menu, onAddToQueue }) => {
    if (!menu.visible) return null;
    return (
        <div 
            className="absolute z-50 bg-gray-800 rounded-md shadow-lg p-2 text-white w-48"
            style={{ top: menu.y, left: menu.x }}
        >
            <ul>
                <li 
                    onClick={onAddToQueue}
                    className="px-3 py-2 text-sm rounded-md hover:bg-gray-700 cursor-pointer"
                >
                    Add to Queue
                </li>
            </ul>
        </div>
    );
};

// --- NEW: QueueView Component ---
const QueueView = ({ isOpen, onClose, queue, setQueue }) => {
    if (!isOpen) return null;

    const handleRemoveFromQueue = (songId) => {
        setQueue(prev => prev.filter(song => song.id !== songId));
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-lg p-6 w-full max-w-lg m-4 flex flex-col h-[70vh]">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-white">Up Next</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl">&times;</button>
                </div>
                <div className="flex-grow overflow-y-auto">
                    {queue.length > 0 ? (
                        queue.map((song, index) => (
                            <div key={index} className="flex items-center justify-between p-2 rounded-md hover:bg-gray-700 group">
                                <div className="flex items-center space-x-3 truncate">
                                    <img src={song.album?.images?.[0]?.url || song.albumArtUrl} alt="" className="w-10 h-10 rounded-sm" />
                                    <div className="truncate">
                                        <p className="text-white truncate">{song.name || song.title}</p>
                                        <p className="text-sm text-gray-400 truncate">{song.artists?.map(a => a.name).join(', ') || song.artist}</p>
                                    </div>
                                </div>
                                <button onClick={() => handleRemoveFromQueue(song.id)} className="text-gray-400 hover:text-white opacity-0 group-hover:opacity-100">
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-400 text-center mt-8">The queue is empty.</p>
                    )}
                </div>
                {queue.length > 0 && (
                    <button onClick={() => setQueue([])} className="mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-full w-full">
                        Clear Queue
                    </button>
                )}
            </div>
        </div>
    );
};


// --- Layout Components ---
// NEW: Added onQueueClick prop
const Sidebar = ({ activeView, setActiveView, onQueueClick }) => {
  const getLinkClass = (viewName) => `flex items-center space-x-3 px-3 py-2 rounded-md cursor-pointer ${activeView.type === viewName ? 'bg-gray-800 text-white' : 'hover:bg-gray-800'}`;
  return (
    <aside className="w-64 bg-black p-2 flex-shrink-0 flex flex-col">
        <div className="bg-gray-900 rounded-lg p-4 space-y-4">
            <div className="flex items-center space-x-3 mb-2 pb-2 border-b border-gray-700">
                <EuphoriaLogo className="w-8 h-8 text-indigo-500"/>
                <span className="text-xl font-bold text-white tracking-wide">Euphoria</span>
            </div>
            <div onClick={() => setActiveView({type: 'home'})} className={getLinkClass('home')}><HomeIcon className="w-6 h-6" /><span>Home</span></div>
            <div onClick={() => setActiveView({type: 'search'})} className={getLinkClass('search')}><SearchIcon className="w-6 h-6" /><span>Search</span></div>
            <div onClick={() => setActiveView({type: 'library'})} className={getLinkClass('library')}><LibraryIcon className="w-6 h-6" /><span>Your Library</span></div>
            {/* NEW: Queue button */}
            <div onClick={onQueueClick} className="flex items-center space-x-3 px-3 py-2 rounded-md cursor-pointer hover:bg-gray-800"><QueueIcon className="w-6 h-6" /><span>Queue</span></div>
        </div>
        <div className="flex-grow"></div>
    </aside>
  );
};

const HomeView = ({ setActiveView }) => {
    // ... (no changes in this component)
    const [newReleases, setNewReleases] = useState([]);
    useEffect(() => {
        const fetchReleases = async () => {
            try {
                const response = await fetch('/api/spotify/new-releases');
                const data = await response.json();
                setNewReleases(data.albums.items);
            } catch (error) { console.error("Failed to fetch new releases:", error); }
        };
        fetchReleases();
    }, []);
    return (
        <main className="flex-1 p-8 bg-gradient-to-b from-indigo-900 via-black to-black overflow-y-auto">
            <h1 className="text-5xl font-extrabold text-white mb-8">New Releases</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {newReleases.map(album => (
                    <div key={album.id} onClick={() => setActiveView({ type: 'album', id: album.id })} className="bg-gray-900 p-4 rounded-lg hover:bg-gray-800 cursor-pointer">
                        <img src={album.images?.[0]?.url} alt={album.name} className="w-full h-auto rounded-md mb-2" />
                        <p className="font-semibold truncate">{album.name}</p>
                        <p className="text-sm text-gray-400 truncate">{album.artists.map(a => a.name).join(', ')}</p>
                    </div>
                ))}
            </div>
        </main>
    );
};

// NEW: Pass onContextMenu down
const AlbumView = ({ albumId, onPlaySong, currentSong, onContextMenu }) => {
    // ... (no changes in this component's logic, just passing props)
    const [album, setAlbum] = useState(null);
    useEffect(() => {
        const fetchAlbum = async () => {
            try {
                const response = await fetch(`/api/spotify/album/${albumId}`);
                const data = await response.json();
                setAlbum(data);
            } catch (error) { console.error("Failed to fetch album:", error); }
        };
        fetchAlbum();
    }, [albumId]);
    if (!album) return <div className="flex-1 p-8 text-center">Loading album...</div>;
    const tracksWithAlbum = album.tracks.items.map(track => ({ ...track, album }));
    return (
        <main className="flex-1 p-8 bg-gradient-to-b from-indigo-900 via-black to-black overflow-y-auto">
            <div className="flex items-end mb-8">
                <img src={album.images?.[0]?.url} alt={album.name} className="w-48 h-48 rounded-md mr-6" />
                <div>
                    <h2 className="text-sm uppercase">Album</h2>
                    <h1 className="text-6xl font-extrabold text-white">{album.name}</h1>
                    <p className="text-gray-300 mt-2">{album.artists.map(a => a.name).join(', ')}</p>
                </div>
            </div>
            <SongList songs={tracksWithAlbum} onPlaySong={(song) => onPlaySong(song, tracksWithAlbum)} currentSong={currentSong} onDeleteSong={undefined} onContextMenu={onContextMenu} />
        </main>
    );
};

// NEW: Pass onContextMenu down
const PlaylistView = ({ title, songs, onPlaySong, currentSong, onUploadClick, onDeleteSong, onContextMenu }) => (
  // ... (no changes in this component's logic, just passing props)
  <main className="flex-1 p-8 bg-gradient-to-b from-indigo-900 via-black to-black overflow-y-auto">
    <div className="flex justify-between items-center mb-8">
        <h1 className="text-5xl font-extrabold text-white">{title}</h1>
        <button onClick={onUploadClick} className="flex items-center space-x-2 bg-indigo-500 text-black font-bold py-2 px-5 rounded-full hover:bg-indigo-400 transition-colors"><UploadIcon className="w-5 h-5" /><span>Upload Song</span></button>
    </div>
    {songs.length > 0 
      ? <SongList songs={songs} onPlaySong={onPlaySong} currentSong={currentSong} onDeleteSong={onDeleteSong} onContextMenu={onContextMenu} /> 
      : <div className="text-center text-gray-400 mt-20"><p>Your library is empty. Upload a song to get started!</p></div>
    }
  </main>
);

// NEW: Pass onContextMenu down
const SearchView = ({ onPlaySong, setActiveView, onContextMenu }) => {
  // ... (no changes in this component's logic, just passing props)
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const handleSearch = async () => {
    if (searchTerm.trim() === '') return;
    setIsLoading(true);
    try {
      const response = await fetch(`/api/spotify/search?q=${encodeURIComponent(searchTerm)}`);
      const data = await response.json();
      setResults(data);
    } catch (error) { console.error("Search failed:", error); }
    finally { setIsLoading(false); }
  };
  return (
    <main className="flex-1 p-8 bg-gradient-to-b from-indigo-900 via-black to-black overflow-y-auto">
      <div className="relative mb-8"><input type="text" placeholder="Search for songs, artists, albums..." className="w-full bg-gray-800 text-white placeholder-gray-500 px-4 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSearch()} /></div>
      {isLoading ? <div className="text-center text-gray-400 mt-20"><p>Searching...</p></div> : results && (
        <div className="space-y-8">
          {results.tracks?.items.length > 0 && (<div><h2 className="text-2xl font-bold text-white mb-4">Songs</h2><SongList songs={results.tracks.items} onPlaySong={(song) => onPlaySong(song, results.tracks.items)} onContextMenu={onContextMenu}/></div>)}
          {results.artists?.items.length > 0 && (<div><h2 className="text-2xl font-bold text-white mb-4">Artists</h2><div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">{results.artists.items.map(artist => (<div key={artist.id} className="bg-gray-900 p-4 rounded-lg hover:bg-gray-800 cursor-pointer text-center"><img src={artist.images?.[0]?.url} alt={artist.name} className="w-full h-auto rounded-full mb-2" /><p className="font-semibold truncate">{artist.name}</p></div>))}</div></div>)}
          {results.albums?.items.length > 0 && (<div><h2 className="text-2xl font-bold text-white mb-4">Albums</h2><div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">{results.albums.items.map(album => (<div key={album.id} onClick={() => setActiveView({ type: 'album', id: album.id })} className="bg-gray-900 p-4 rounded-lg hover:bg-gray-800 cursor-pointer"><img src={album.images?.[0]?.url} alt={album.name} className="w-full h-auto rounded-md mb-2" /><p className="font-semibold truncate">{album.name}</p><p className="text-sm text-gray-400 truncate">{album.artists.map(a => a.name).join(', ')}</p></div>))}</div></div>)}
        </div>
      )}
    </main>
  );
};

const PlayerControls = ({ 
    currentSong, isPlaying, onPlayPause, audioRef, isSongLoading,
    onSkipForward, onSkipBack, repeatMode, isShuffled, onToggleRepeat, onToggleShuffle
}) => {
    // ... (no changes in this component)
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const lastVolume = useRef(1);
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const setAudioData = () => setDuration(audio.duration);
    const setAudioTime = () => setCurrentTime(audio.currentTime);
    audio.addEventListener('loadedmetadata', setAudioData);
    audio.addEventListener('timeupdate', setAudioTime);
    audio.volume = volume;
    return () => {
      audio.removeEventListener('loadedmetadata', setAudioData);
      audio.removeEventListener('timeupdate', setAudioTime);
    };
  }, [audioRef]);
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume, audioRef]);
  const handleVolumeChange = (e) => setVolume(parseFloat(e.target.value));
  const toggleMute = () => {
      if (volume > 0) {
          lastVolume.current = volume;
          setVolume(0);
      } else {
          setVolume(lastVolume.current);
      }
  };
  const formatTime = (s) => !isNaN(s) ? `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}` : '0:00';
  const albumImageUrl = currentSong?.album?.images?.[0]?.url || currentSong?.albumArtUrl;
  const albumName = currentSong?.album?.name || currentSong?.album;
  const songTitle = currentSong?.name || currentSong?.title;
  const artistName = currentSong?.artists?.map(a => a.name).join(', ') || currentSong?.artist;
  const controlButtonClass = "text-gray-400 hover:text-white disabled:text-gray-600 disabled:cursor-not-allowed";
  const activeControlButtonClass = "text-indigo-400 hover:text-indigo-300";
  return (
    <footer className="h-[90px] bg-black border-t border-gray-800 p-4 flex items-center justify-between fixed bottom-0 w-full z-20">
      <div className="w-1/4 flex items-center space-x-4">
        {currentSong && (<>
            <div className="relative">
              <img src={albumImageUrl} alt={albumName} className="w-14 h-14 rounded-md" onError={(e) => {e.target.onerror = null; e.target.src='https://placehold.co/64x64/191414/FFFFFF?text=?'}} />
              {isSongLoading && (<div className="absolute inset-0 bg-black/60 flex items-center justify-center"><Spinner /></div>)}
            </div>
            <div className="truncate"><p className="font-semibold text-white">{songTitle}</p><p className="text-sm text-gray-400">{artistName}</p></div>
        </>)}
      </div>
      <div className="w-1/2 flex flex-col items-center space-y-2">
        <div className="flex items-center space-x-6">
          <button onClick={onToggleShuffle} className={isShuffled ? activeControlButtonClass : controlButtonClass} disabled={!currentSong}><ShuffleIcon className="w-5 h-5" /></button>
          <button onClick={onSkipBack} className={controlButtonClass} disabled={!currentSong}><SkipBackIcon /></button>
          <button onClick={onPlayPause} className="bg-white text-black rounded-full p-3 hover:scale-105 transition-transform disabled:bg-gray-600 disabled:cursor-not-allowed" disabled={isSongLoading || !currentSong}>{isPlaying ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6" />}</button>
          <button onClick={onSkipForward} className={controlButtonClass} disabled={!currentSong}><SkipForwardIcon /></button>
          <button onClick={onToggleRepeat} className={repeatMode !== 'none' ? activeControlButtonClass : controlButtonClass} disabled={!currentSong}>
            <RepeatIcon className="w-5 h-5" />
            {repeatMode === 'one' && <div className="absolute mt-[-2px] ml-[8px] w-1 h-1 bg-indigo-400 rounded-full"></div>}
          </button>
        </div>
        <div className="flex items-center space-x-2 w-full">
          <span className="text-xs w-12 text-right">{formatTime(currentTime)}</span>
          <input type="range" min="0" max={duration || 0} value={currentTime} onChange={(e) => audioRef.current.currentTime = e.target.value} className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
          <span className="text-xs w-12">{formatTime(duration)}</span>
        </div>
      </div>
      <div className="w-1/4 flex items-center justify-end space-x-2 pr-4">
          <button onClick={toggleMute} className="text-gray-400 hover:text-white">{volume === 0 ? <VolumeMuteIcon /> : <VolumeUpIcon />}</button>
          <input type="range" min="0" max="1" step="0.05" value={volume} onChange={handleVolumeChange} className="w-24 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"/>
      </div>
    </footer>
  );
};

// NEW: Pass onContextMenu down
const SongList = ({ songs, onPlaySong, currentSong, onDeleteSong, onContextMenu }) => (
  // ... (no changes in this component's logic, just passing props)
  <div className="space-y-1">
    <div className="grid grid-cols-[2rem_4fr_2fr_1fr_2rem] gap-4 px-4 py-2 text-gray-400 text-sm border-b border-gray-800 uppercase tracking-wider">
      <div className="text-center">#</div><div>Title</div><div>Album</div><div className="text-right">Time</div><div></div>
    </div>
    {songs.map((song, index) => <SongRow key={song.id || index} song={song} index={index} onPlaySong={onPlaySong} isCurrent={currentSong?.id === song.id} onDeleteSong={onDeleteSong} onContextMenu={onContextMenu} />)}
  </div>
);

// NEW: Added onContextMenu prop and event handler
const SongRow = ({ song, index, onPlaySong, isCurrent, onDeleteSong, onContextMenu }) => {
    // ... (no changes in this component's logic, just passing props)
    const textColor = isCurrent ? 'text-indigo-400' : 'text-white';
    const formatTime = (ms) => { const s = Math.floor(ms / 1000); return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; };
    const imageUrl = song.album?.images?.[0]?.url || song.albumArtUrl;
    const albumName = song.album?.name || song.album;
    const songTitle = song.name || song.title;
    const artistName = song.artists?.map(a => a.name).join(', ') || song.artist;
    const duration = song.duration_ms ? formatTime(song.duration_ms) : song.durationSeconds ? formatTime(song.durationSeconds * 1000) : '-:--';
    const handleDeleteClick = (e) => { e.stopPropagation(); onDeleteSong(song.id); };

    return (
        <div 
            className={`grid grid-cols-[2rem_4fr_2fr_1fr_2rem] gap-4 items-center px-4 py-2 rounded-md hover:bg-gray-800/50 group cursor-pointer ${isCurrent ? 'bg-gray-800/70' : ''}`} 
            onDoubleClick={() => onPlaySong(song)}
            onContextMenu={(e) => onContextMenu(e, song)} // NEW: Added context menu event
        >
            <div className={`text-center ${textColor}`}>{isCurrent ? <SpeakerIcon className="w-4 h-4 mx-auto text-indigo-400"/> : index + 1}</div>
            <div className="flex items-center space-x-4 truncate">
                <img src={imageUrl} alt={albumName} className="w-10 h-10 rounded-sm" onError={(e) => {e.target.onerror = null; e.target.src='https://placehold.co/40x40/191414/FFFFFF?text=?'}} />
                <div><p className={`font-medium truncate ${textColor}`}>{songTitle}</p><p className="text-sm text-gray-400 group-hover:text-white truncate">{artistName}</p></div>
            </div>
            <div className="text-gray-400 truncate">{albumName}</div>
            <div className="text-gray-400 text-right">{duration}</div>
            <div className="text-right">
                {song.source_type === 'LOCAL' && onDeleteSong && (
                    <button onClick={handleDeleteClick} className="text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                        <TrashIcon className="w-5 h-5"/>
                    </button>
                )}
            </div>
        </div>
    );
};

const UploadModal = ({ isOpen, onClose, onUploadSuccess }) => {
    // ... (no changes in this component)
    const [file, setFile] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState('');
    const handleFileChange = (e) => { const f = e.target.files[0]; if (f && f.type.startsWith('audio/')) { setFile(f); setError(''); } else { setFile(null); setError('Please select a valid audio file.'); } };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) { setError('Please select a file.'); return; }
        setIsUploading(true); setError('');
        const formData = new FormData(); formData.append('audioFile', file);
        try {
            const response = await fetch('/api/local/upload', { method: 'POST', body: formData });
            if (!response.ok) { const err = await response.json().catch(()=>({message:'Upload failed.'})); throw new Error(err.message); }
            onUploadSuccess(await response.json());
        } catch (err) { setError(err.message); } finally { setIsUploading(false); }
    };
    if (!isOpen) return null;
    return (<div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"><div className="bg-gray-800 rounded-lg p-8 w-full max-w-md m-4"><div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold text-white">Upload a Song</h2><button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button></div>{error && <div className="bg-red-500/20 text-red-300 p-3 rounded-md mb-4">{error}</div>}<form onSubmit={handleSubmit}><div className="mb-4"><label htmlFor="file-upload" className="block text-sm font-medium text-gray-300 mb-2">Audio File</label><div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md"><div className="space-y-1 text-center"><UploadIcon className="mx-auto h-12 w-12 text-gray-500" /><div className="flex text-sm text-gray-400"><label htmlFor="file-upload" className="relative cursor-pointer bg-gray-700 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none p-1"><span>Select a file</span><input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="audio/*" /></label><p className="pl-1">or drag and drop</p></div>{file ? <p className="text-xs text-gray-400 mt-2">{file.name}</p> : <p className="text-xs text-gray-500">MP3, WAV, FLAC up to 20MB</p>}</div></div></div><div className="mt-6"><button type="submit" disabled={isUploading || !file} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold text-black bg-indigo-500 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed">{isUploading ? 'Uploading...' : 'Upload Song'}</button></div></form></div></div>);
};