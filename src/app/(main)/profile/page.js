'use client';

import style from './page.module.css';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Profile() {

  const router = useRouter();

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: '',
    id: 'NS26-463',
    email: 'archanakrishnan2603@gmail.com',
  });

  /* MOUSE GLOW */

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  function handleMouseMove(e) {
    setPosition({
      x: e.clientX,
      y: e.clientY,
    });
  }

  /* CARD TILT */

  const [rotate, setRotate] = useState({
    x: 0,
    y: 0,
  });

  function handleCardMove(e) {

    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 20;

    const rotateX = -(y / rect.height - 0.5) * 20;

    setRotate({
      x: rotateX,
      y: rotateY,
    });
  }

  function resetCard() {
    setRotate({
      x: 0,
      y: 0,
    });
  }

  /* LOGOUT */

  function handleClick() {
    localStorage.removeItem("loggedIn");
    router.push('/login');
  }

  /* EDIT */

  function handleEdit() {
    setIsEditing(!isEditing);
  }

  /* LOCAL STORAGE */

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

    <div
      className={style.profile}
      onMouseMove={handleMouseMove}
    >

      {/* OVERLAY */}

      <div className={style.overlay}></div>

      {/* CURSOR GLOW */}

      <div
        className={style.mouseGlow}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      ></div>

      {/* STARS */}

      <div className={style.stars}>
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            className={style.star}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></span>
        ))}
      </div>

      {/* PLANETS */}

      <div className={style.planet1}></div>
      <div className={style.planet2}></div>

      {/* FORM */}

      <form
        className={style.formSec}

        onMouseMove={handleCardMove}

        onMouseLeave={resetCard}

        style={{
          transform: `
            translate(-50%, -50%)
            rotateX(${rotate.x}deg)
            rotateY(${rotate.y}deg)
          `,
        }}
      >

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
          <p>{profile.email}</p>
        </span>

        <div className={style.buttons}>

          <button
            type="button"
            onClick={handleEdit}
          >
            {isEditing ? "Save" : "Edit"}
          </button>

          <button
            type="button"
            onClick={handleClick}
          >
            Logout
          </button>

        </div>

      </form>

    </div>
  );
}