const YTMusic = require("ytmusic-api").default;

// This function will be called when the script is executed
const searchYouTubeMusic = async (query) => {
    const ytmusic = new YTMusic();
    await ytmusic.initialize(); // Must be called before pushing anything

    try {
        const results = await ytmusic.searchSongs(query);
        // We only need a few key details for our app
        const simplifiedResults = results.map(song => ({
            videoId: song.videoId,
            title: song.name,
            artist: song.artists.map(a => a.name).join(', '),
            album: song.album ? song.album.name : 'Single',
            duration_seconds: song.duration,
            album_art_url: song.thumbnails.pop()?.url, // Get the highest quality thumbnail
            source_type: 'YOUTUBE'
        }));
        
        // Output the results as a JSON string so Java can read it
        console.log(JSON.stringify(simplifiedResults));

    } catch (error) {
        // If there's an error, output an empty array
        console.error("Error searching YouTube Music:", error);
        console.log("[]");
    }
};

// Get the search query from the command-line arguments
const query = process.argv[2];

if (query) {
    searchYouTubeMusic(query);
} else {
    // Output an empty array if no query is provided
    console.log("[]");
}