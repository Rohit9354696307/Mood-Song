import 'bootstrap/dist/css/bootstrap.min.css';
// import './globals.css';

export const metadata = {
  title: 'Emotion Music Recommender',
  description: 'Music for your mood',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-light">
        <div className="d-flex flex-column min-vh-100">
          {/* Header */}
          <header className="bg-primary text-white text-center py-3 shadow-sm">
            <h1 className="fs-3 m-0">🎶 Emotion Music Recommender</h1>
          </header>

          {/* Main Content */}
          <main className="flex-grow-1">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-dark text-white text-center py-3 mt-auto">
            <small>Made with ❤️ by Rohit Tyagi</small>
          </footer>
        </div>
      </body>
    </html>
  );
}
