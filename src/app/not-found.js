'use client'
import { Home, Search } from 'lucide-react';
import Link from 'next/link';

const NotFound = () => {
  return (
    <>
      <style jsx>{`
        .not-found-container {
          min-height: 100vh;
          background-color: #f8f9fa;
        }
        
        .error-code {
          font-size: 8rem;
          font-weight: 700;
          color: #6c757d;
        }
        
        @media (max-width: 576px) {
          .error-code {
            font-size: 5rem;
          }
        }
      `}</style>

      <div className="not-found-container d-flex align-items-center justify-content-center p-4">
        <div className="text-center" style={{ maxWidth: '600px' }}>
          
          {/* 404 Number */}
          <h1 className="error-code mb-4">
            404
          </h1>

          {/* Message */}
          <h2 className="h3 fw-bold text-dark mb-3">
            Page Not Found
          </h2>

          <p className="text-muted mb-4">
            This anime not exist in our database!
          </p>

          {/* Buttons */}
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <Link href='/'>
              <button className="btn btn-primary btn-lg d-flex align-items-center justify-content-center gap-2 px-4">
                <Home size={20} />
                Go Home
              </button>
            </Link>
            
            <button 
              onClick={() => window.location.href = '/search'}
              className="btn btn-outline-primary btn-lg d-flex align-items-center justify-content-center gap-2 px-4"
            >
              <Search size={20} />
              Search Anime
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default NotFound;