import Link from "next/link";
import styles from "./navbar.module.css"
export default function Navbar() {
  return (
    <div className={styles.head}>
    <ul>
      <li><Link href="/contact">Contact</Link></li>
      <li><Link href="/gallery">Gallery</Link></li>
      <li><Link href="/guestlectures">Guest Lectures</Link></li>
      <li><Link href="/schedule">Schedule</Link></li>
      <li><Link href="/teams">Teams</Link></li>
      <li><Link href="/profile">Profile</Link></li>
    </ul>
    </div>
  );
}