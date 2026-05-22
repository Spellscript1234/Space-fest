'use client';

import style from './page.module.css'
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function profile() {

  const router = useRouter();

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: '',
    id: 'NS26-463',
    email: '',
  });

  function handleClick() {
    localStorage.removeItem("loggedIn");
    router.push('/login');
  }

  function handleEdit() {
    setIsEditing(!isEditing);
  }

  useEffect(() => {
    const storedName = localStorage.getItem("name");

    setProfile((prev) => ({
      ...prev,
      name: storedName || '',
    }));
  }, []);

  useEffect(() => {
    localStorage.setItem("name", profile.name);
  }, [profile.name]);

  return (
    <div className={style.profile}>

      <div className={style.overlay}></div>

      <div className={style.planet1}></div>
      <div className={style.planet2}></div>

      <form className={style.formSec}>

        <span>
          <label>NAME</label>

          {isEditing ? (
            <input
              type="text"
              value={profile.name}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  name: e.target.value,
                })
              }
            />
          ) : (
            <p>{profile.name}</p>
          )}
        </span>

        <span>
          <label>ID</label>
          <p>{profile.id}</p>
        </span>

        <span>
          <label>EMAIL</label>
          <p>archanakrishnan2603@gmail.com</p>
        </span>

        <div className={style.buttons}>
          <button type="button" onClick={handleEdit}>
            {isEditing ? "Save" : "Edit"}
          </button>

          <button type="button" onClick={handleClick}>
            Logout
          </button>
        </div>

      </form>

    </div>
  );
}