'use client';
import style from './page.module.css'
import { useRouter } from 'next/navigation';
import { useState, useEffect} from 'react';

export default function profile(){
  const router=useRouter();

  function handleClick(){
  localStorage.removeItem("loggedIn");
  router.push('/login');
  }

  function handleEdit(){
    setIsEditing(!isEditing);
  }

  const[isEditing,setIsEditing]=useState(false);
  const [profile, setProfile] = useState({
    name: '',
    id: 'NS26-463',
    email: '',
  });
  useEffect(()=>{
    const storedName=localStorage.getItem("name");
    setProfile((prev) => ({
  ...prev,
  name: storedName,
}));
  },[]);
    
  useEffect(()=>{
    localStorage.setItem("name",profile.name);
  },[profile.name])

  return(
  <div className={style.profile}>
    <div className={style.overlay}></div>
    <form className={style.formSec}>
    <span><label>NAME: </label>
    {isEditing? (<input type="text" value={profile.name} onChange={(e) => setProfile({...profile,name: e.target.value,})}
/>) : (profile.name)}</span>
    <span><label>ID:  NS26-463</label></span>
    <span>Email: archanakrishnan2603@gmail.com</span>
    <div className={style.buttons}>
    <button type="button" onClick={handleEdit}>{isEditing? ("Change"): ("Edit")}</button>
    <button type="button" onClick={handleClick}>Logout</button>
    </div>
    </form>
  </div>
  )
}