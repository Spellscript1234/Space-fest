'use client';
import Link from "next/link";
import { usePathname } from 'next/navigation';
import styles from "./navbar.module.css"
export default function Navbar() {
  const pathname=usePathname();
  return (
    <div className={styles.head}>
      <ul>
        <Link href="/"><img src="website.webp" className={styles.header}></img></Link>
        <div className={styles.right}>
        <li><Link href="/contact">Contact</Link></li>
        <li><Link href="/gallery">Gallery</Link></li>
        <li><Link href="/guestlectures">Guest Lectures</Link></li>
        <li><Link href="/schedule">Schedule</Link></li>
        <li><Link href="/teams">Teams</Link></li>
        <li><Link href="/profile">Profile</Link></li>
        </div>
      </ul>
    </div>
  );
}