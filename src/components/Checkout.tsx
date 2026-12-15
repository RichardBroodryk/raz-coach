"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

declare global {
  interface Window {
    Paddle?: {
      Environment: { set: (env: string) => void };
      Initialize: (o: { token: string }) => void;
      Checkout: { open: (o: { items: { priceId: string; quantity: number }[] }) => void };
    };
  }
}

const TOKEN = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
const ENV = process.env.NEXT_PUBLIC_PADDLE_ENV;

export default function Checkout({ priceId, label, className }: { priceId?: string; label: string; className?: string }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!TOKEN || !priceId) return;
    if (window.Paddle) {
      setReady(true);
      return;
    }
    const s = document.createElement("script");
    s.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    s.async = true;
    s.onload = () => {
      if (!window.Paddle) return;
      if (ENV === "sandbox") window.Paddle.Environment.set("sandbox");
      window.Paddle.Initialize({ token: TOKEN });
      setReady(true);
    };
    document.body.appendChild(s);
  }, [priceId]);

  if (!TOKEN || !priceId) {
    if (site.email) {
      const href = `mailto:${site.email}?subject=${encodeURIComponent("RAZ-Coach founder list")}`;
      return (
        <a className={className} href={href}>
          Join the founder list
        </a>
      );
    }
    return (
      <Link className={className} href="/build/">
        Checkout opens soon — try it free
      </Link>
    );
  }
  return (
    <button className={className} disabled={!ready} onClick={() => window.Paddle?.Checkout.open({ items: [{ priceId, quantity: 1 }] })}>
      {ready ? label : "Loading…"}
    </button>
  );
}
