import '@/app/globals.css';
import { Providers } from '@/context/Providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'SeniorConnect | Connecting Experience with Opportunity',
  description:
    'SeniorConnect links experienced senior citizens with companies offering part-time, freelance, and consultancy opportunities.',
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-cream text-slate transition-colors duration-300">
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}

