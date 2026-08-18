import './globals.css';
import RegisterSW from '@/components/RegisterSW';

export const metadata = {
  title: 'Webnestusa — Digital Agency & Software Solutions',
  description:
    'Webnestusa builds custom software, web platforms, and digital products for ambitious companies. Web development, mobile apps, UI/UX design, e-commerce, and digital marketing.',
  metadataBase: new URL('https://webnestusa.com'),
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Webnestusa',
  },
  openGraph: {
    title: 'Webnestusa — Digital Agency & Software Solutions',
    description:
      'We design and build the software that runs your business — web, mobile, e-commerce, and everything in between.',
    url: 'https://webnestusa.com',
    siteName: 'Webnestusa',
    type: 'website',
  },
};

export const viewport = {
  themeColor: '#0B1120',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" href="/icon-192.png" />
      </head>
      <body>
        {children}
        <RegisterSW />
      </body>
    </html>
  );
}
