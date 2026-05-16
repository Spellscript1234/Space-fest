'use client';
import styles from "./page.module.css";
import Planets from './ShowPlanets'
import { useRouter } from "next/navigation";

const planets=[{id:1, page:"teams", x:30.5, y:22.2, link:'/teams'},
  {id:2, page:"contact", x:70.1, y:22.2 ,link:'/contact'},
  {id:3, page:"gallery", x:21.1, y:58.8, link:'/gallery'},
  {id:4, page:"guest-lectures", x:50.0, y:77.3,link:'/guestlectures'},
  {id:5, page:"schedule", x:79.2, y:46.3,link:'/schedule'},
]
export default function Home() {
  const router = useRouter();
  function handleClick() {
    router.push('/login');
  }
  return (
    <main className={styles.app}>  
      <Planets data={planets}/>
      {/*https://www.magnific.com/free-photos-vectors/spaceship*/}
      <img className={styles.spaceship} src="ss.png" onClick={handleClick}></img>
    </main>
  );
}
