"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import style from "./page.module.css";

export default function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const router=useRouter()

  async function handleSubmit(e) {
    e.preventDefault();
    localStorage.setItem("name", name);
    localStorage.setItem("password", password);
    router.push('/login')
  }

  return (
    <main className={style.overall}>
      <div className={style.login}>
        <form className={style.loginCard} onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required/>
          <button type="submit" className={style.btn}>Sign Up</button>
        </form>
      </div>
    </main>
  );
}