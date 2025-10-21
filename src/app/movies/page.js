import Link from "next/link";
import Image from "next/image";
import "./movies.css";

async function getMovies() {
  const res = await fetch("https://api.jikan.moe/v4/anime?type=movie", {
    cache: "no-store",
  });
  return res.json();
}

export default async function FilmsPage() {
  const data = await getMovies();

  return (
    <div className="films-container">
      <div className="films-wrapper">
        <h1 className="films-title">🎬 Anime Movies 🎬</h1>
        <ul className="films-grid">
          {data.data.slice(0, 20).map((anime) => (
            <li key={anime.mal_id} className="film-card">
              <Link href={`/movies/${anime.mal_id}`} className="film-link">
                <div className="film-image-wrapper">
                  <Image
                    src={anime.images.jpg.image_url}
                    alt={anime.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="film-image"
                  />
                  <div className="film-overlay">
                    <span className="view-details">View Details</span>
                  </div>
                </div>
                <h2 className="film-title">{anime.title}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}