'use client';
import style from './page.module.css'
import Labels from './Labels'
import Details from './Details'
import { useRouter } from 'next/navigation';

export default function profile(){
  const router=useRouter()
  function handleClick(){
  localStorage.removeItem("loggedIn");
  router.push('/login');
  }

  return(
  <div className={style.profile}>
  <div className={style.overlay}></div>
  <Labels/>
  <Details/>
  <button onClick={handleClick}>Logout</button>
  </div>
  )
}