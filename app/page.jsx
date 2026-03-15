"use client";

import { auth, provider } from "@/firebase/firebase";
import { signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const signIn = async () => {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    if (user) {
      router.push("/account");
    }
  };

  return (
    <div className="header">
      <div className="header__title">
        <span className="header__title__text">Payments w/ Stripe</span>
      </div>
      <div className="header__subtitle">Welcome! Let's get started.</div>
      <button className="button button--primary" onClick={() => signIn()}>
        <div className="button__content">
          Sign In w/ Google <span className="button__icon">→</span>
        </div>
      </button>
    </div>
  );
}
