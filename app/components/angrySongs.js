'use client';

export default function AngrySongs({ songs }) {
  return (
    <div className="w-75 mx-auto">
      <h2 className="mb-3 text-capitalize">Angry Playlist</h2>
      <ul className="list-group">
        {songs.map((song, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <a
              href={song.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="song-link text-decoration-none"
            >
              {song.title}
            </a>
            <span className="badge bg-primary rounded-pill">{song.artist}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
