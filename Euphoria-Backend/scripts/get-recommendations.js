const YTMusic = require("ytmusic-api").default;

const getRecommendations = async () => {
    const ytmusic = new YTMusic();
    await ytmusic.initialize();

    try {
        // This fetches the main chart/recommendation page from YouTube Music
        const results = await ytmusic.getCharts("US"); // You can change the country code
        
        const simplifiedResults = results.songs.map(song => ({
            videoId: song.videoId,
            title: song.name,
            artist: song.artists.map(a => a.name).join(', '),
            album: song.album ? song.album.name : 'Single',
            duration_seconds: song.duration,
            album_art_url: song.thumbnails.pop()?.url,
            source_type: 'YOUTUBE'
        }));

        console.log(JSON.stringify(simplifiedResults));
    } catch (error) {
        console.error("Error fetching recommendations:", error);
        console.log("[]"); // Output empty array on error
    }
};

getRecommendations();
