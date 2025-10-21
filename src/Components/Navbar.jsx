import Link from 'next/link';
import './nav.css';

const Navbar = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg custom-navbar">
                <div className="container-fluid">
                    <Link className="navbar-brand logo-container" href="/">
                        <div className="logo-wrapper">
                            <svg className="logo-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">

                                <circle cx="50" cy="50" r="45" fill="url(#gradient1)" />
                                <polygon points="40,30 40,70 70,50" fill="white" />

                                <defs>
                                    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <span className="logo-text">
                                Ani<span className="logo-highlight">Mate</span>
                            </span>
                        </div>
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link custom-nav-link active" aria-current="page" href="/">
                                    Home
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link custom-nav-link" href="/movies">
                                    Movies
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link custom-nav-link" href="/series">
                                    Series
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link custom-nav-link" href="/add">
                                    Add+
                                </Link>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;