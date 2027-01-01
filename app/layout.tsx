import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title:'FUSION FIESTA 2027 | One Stage. Countless Talents.', description:'The inter-school fest by Surana Vidyalaya & Surana Vidyalaya PU College, Chandapura, Bengaluru.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }