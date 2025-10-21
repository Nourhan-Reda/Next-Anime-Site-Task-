
import Link from "next/link";
import "./home.css";


export const dynamic = "force-static";  

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <section className="hero-section">
          <h1 className="hero-title">Welcome to Anime World</h1>
          <p className="hero-subtitle">Discover the best anime movies and series</p>
        </section>

        <section className="categories-section">
          <div className="category-card">
            <Link href="/movies" className="category-link">
              <div className="category-icon">🎬</div>
              <h2 className="category-title">Anime Movies</h2>
              <p className="category-description">
                Explore our collection of amazing anime movies
              </p>
              <span className="category-button">Browse Movies</span>
            </Link>
          </div>

          <div className="category-card">
            <Link href="/series" className="category-link">
              <div className="category-icon">📺</div>
              <h2 className="category-title">Anime Series</h2>
              <p className="category-description">
                Watch your favorite anime series and shows
              </p>
              <span className="category-button">Browse Series</span>
            </Link>
          </div>
        </section>

        <section className="features-section">
          <h2 className="features-title">Why Choose Us?</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🔥</div>
              <h3 className="feature-heading">Latest Updates</h3>
              <p className="feature-text">Stay up to date with the newest anime releases</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💎</div>
              <h3 className="feature-heading">High Quality</h3>
              <p className="feature-text">Enjoy anime in the best quality available</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🎯</div>
              <h3 className="feature-heading">Easy Discovery</h3>
              <p className="feature-text">Find your next favorite anime easily</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
