# 🎧 Euphoria Music

**Euphoria Music** is a full-stack music streaming application that blends the rich metadata of the **Spotify API** with the extensive audio library of **YouTube**, while also supporting offline playback of your own personal music collection.

This project is managed as a **monorepo** with:
- 🧠 Java backend
- 🌐 React frontend

---

## ✨ Features

### 🎶 Hybrid Music Library
- 🌐 **Online Streaming**: Search Spotify's catalog of songs, artists, and albums. Playback is powered by YouTube via `yt-dlp`.
- 💻 **Offline Library**: Upload your own MP3/WAV files to build a personal, offline library.

### 🏠 Dynamic Home Page
- View the latest Spotify album releases every time you visit the app.

### 🔍 Powerful Search
- Search for songs, artists, and albums with categorized results from Spotify.

### 💿 Album & Playlist Views
- View complete tracklists for any album.

### ⏯️ Full-Featured Player
- Play, pause, seek, skip next/previous.
- Volume control, shuffle, and repeat (off, all, one).
- High-resolution album art and accurate metadata display for both Spotify and local songs.

### 📂 Local Library Management
- Upload songs with automatic metadata/artwork extraction.
- Delete songs from your local library easily.

---

## 🛠️ Tech Stack

### Frontend
- ⚛️ React.js
- 🎨 Tailwind CSS

### Backend
- ☕ Java 17
- 🍃 Spring Boot 3
- 💾 Spring Data JPA (with Hibernate)
- 🔗 JDBC
- 🐬 MySQL

### APIs & Tools
- 🟢 Spotify Web API (`spotify-web-api-java`)
- ▶️ `yt-dlp` (YouTube streaming)
- 🎵 JAudioTagger (local file metadata reading)

---

## 📁 Project Structure (Monorepo)

```
euphoria-music/
├── backend/    # Spring Boot Application
├── frontend/   # React Application
└── README.md
```

---

## 🚀 Setup and Installation Instructions

### 🔧 Prerequisites
Ensure the following are installed:
- Java JDK 17+
- Maven
- Node.js + npm
- MySQL Server
- `yt-dlp` (must be in your system's PATH)

---

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/euphoria-music.git
cd euphoria-music
```

---

### 2. Spotify API Setup
- Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
- Create a new app and copy your **Client ID** and **Client Secret**

---

### 3. MySQL Database Setup
Login to MySQL and run:
```sql
CREATE DATABASE spotify_db;
CREATE USER 'your_username'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON spotify_db.* TO 'your_username'@'localhost';
FLUSH PRIVILEGES;
```

---

### 4. Backend Setup
```bash
cd backend
```

- Open `src/main/resources/application.properties`
- Add:
  ```properties
  spring.datasource.url=jdbc:mysql://localhost:3306/spotify_db
  spring.datasource.username=your_username
  spring.datasource.password=your_password

  spotify.client-id=your_spotify_client_id
  spotify.client-secret=your_spotify_client_secret

  spring.jpa.hibernate.ddl-auto=create-drop  # Change to 'update' after first run
  ```

- Build & run the backend:
  ```bash
  mvn clean install
  mvn spring-boot:run
  ```

Backend runs on: [http://localhost:8080](http://localhost:8080)

---

### 5. Frontend Setup
Open a new terminal:
```bash
cd frontend
```

- Create a `.env` file:
  ```env
  DANGEROUSLY_DISABLE_HOST_CHECK=true
  ```

- Install dependencies and start:
  ```bash
  npm install
  npm start
  ```

Frontend runs on: [http://localhost:3000](http://localhost:3000)

---

## 🧑‍💻 How to Use

- **Home Page**: Browse new album releases.
- **Search**: Look up songs, artists, and albums.
- **Your Library**: Upload, view, and manage local music files.
- **Playback**: Double-click a track to play. Use the bottom player controls.

---

## 📸 Screenshots

![Home Page Screenshot](./screenshots/Home.png)

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

---

## 💬 Feedback & Contributions

Feel free to fork, star, and open issues or pull requests to contribute!.