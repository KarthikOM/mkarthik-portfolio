import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'M. Karthik — Creative Portfolio',
  description: 'AI filmmaker, visual storyteller and web developer. Selected films, animations and digital experiences by M. Karthik.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
