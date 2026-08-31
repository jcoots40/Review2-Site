import './globals.css';
import Link from 'next/link';
export const metadata={title:'Review²',description:'Review restaurants and movies, then rate the quality of individual reviews.'};
export default function RootLayout({children}){return <html lang="en"><body><div className="wrap"><header className="topbar"><Link className="brand" href="/">Review²</Link><nav className="nav"><Link href="/restaurants">Restaurants</Link><Link href="/movies">Movies</Link><Link href="/login">Login</Link><Link href="/admin">Admin</Link></nav></header>{children}<footer className="footer">Review² rates experiences and the quality of specific reviews — never people.</footer></div></body></html>}
