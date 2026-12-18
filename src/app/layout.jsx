import './globals.css';
import { AuthProvider } from '../lib/auth/AuthProvider';

export const metadata = {
  title: 'GAME ARENA | Premium Internet Café & Gaming Arena',
  description:
    'Game Arena & Internet Café — ultralow latency esports hub with RTX 4090 battle stations, PS5 lounges, weekly tournaments, and an in-house café.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Montserrat:ital,wght@0,600;0,700;0,800;0,900;1,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0A0A] text-white font-sans antialiased selection:bg-[#E10600] selection:text-white">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
