import './globals.css';

export const metadata = {
  title: 'Prosumer Member Hub',
  description: 'Cổng làm việc của Nhà phân phối Prosumer',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
