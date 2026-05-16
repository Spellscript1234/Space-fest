'use client';

import { useRouter } from 'next/navigation';
import styles from './planets.module.css';

export default function Planets({ data }) {

  const router = useRouter();
    function handleClick(link) {
    const isLoggedIn = localStorage.getItem("loggedIn");
    if (isLoggedIn === "true") {
      router.push(link);
    } else {
      router.push("/login");
    }
  }


  return (
    <>
      {data.map((planet) => (
        <div
          key={planet.id}
          className={styles.planetContainer}
          style={{
            position: 'absolute',
            left: `${planet.x}vw`,
            top: `${planet.y}vh`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className={styles.wrap}>
            <img
              className={styles.planetIcon}
              src="https://img.icons8.com/?size=100&id=f2nVFuiakN2j&format=png&color=000000"
              alt="Planet"
              onClick={() => handleClick(planet.link)}
            />

            <span className={styles.name}>
              {planet.page}
            </span>
          </div>
        </div>
      ))}
    </>
  );
}