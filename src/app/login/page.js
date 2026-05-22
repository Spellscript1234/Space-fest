"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import style from "./page.module.css";

export default function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const router=useRouter()

  async function handleSubmit(e) {
    e.preventDefault();
    const storedName=localStorage.getItem("name")
    const storedPass=localStorage.getItem("password")

    if(name===storedName && password===storedPass){
      localStorage.setItem("loggedIn", "true");
      router.push('/')
    }
  }

  return (
    <main className={style.overall}>
      <div className={style.login}>
        <h2 className={style.title}>Gain acces to control your spaceship</h2>
        <form className={style.loginCard} onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
          <button type="submit" className={style.btn}>Login </button>
          <p className={style.text}>Dont have an account? <span><Link href="/signup">Sign up</Link></span></p>
        </form>
      </div>
    </main>
  );
}