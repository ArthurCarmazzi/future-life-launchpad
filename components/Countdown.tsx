'use client';

import { useEffect } from 'react';

/**
 * Ticks the Grand Finale countdown (#countdown, target in data-target, an ISO time with offset).
 * Before: shows days/hours/minutes/seconds. On the day: shows the "today" message. Afterwards: hides the section.
 * The markup is plain HTML in content/home.html, so the page reads fine before this script runs.
 */
export default function Countdown() {
  useEffect(() => {
    const root = document.getElementById('countdown');
    if (!root) return;
    const target = Date.parse(root.dataset.target ?? '');
    if (Number.isNaN(target)) return;
    const q = (k: string) => root.querySelector<HTMLElement>(`[data-cd="${k}"]`);
    const parts = { d: q('d'), h: q('h'), m: q('m'), s: q('s') };
    const timer = root.querySelector<HTMLElement>('[data-cd="timer"]');
    const today = root.querySelector<HTMLElement>('[data-cd="today"]');
    const sr = root.querySelector<HTMLElement>('[data-cd="sr"]');
    const section = root.closest('section');
    const pad = (n: number) => String(n).padStart(2, '0');
    let lastMinute = -1;

    const tick = () => {
      const left = target - Date.now();
      if (left <= -24 * 3600 * 1000) {
        if (section) section.hidden = true;
        return false;
      }
      if (left <= 0) {
        if (timer) timer.hidden = true;
        if (today) today.hidden = false;
        return false;
      }
      const secs = Math.floor(left / 1000);
      const d = Math.floor(secs / 86400);
      const h = Math.floor((secs % 86400) / 3600);
      const m = Math.floor((secs % 3600) / 60);
      const s = secs % 60;
      if (parts.d) parts.d.textContent = String(d);
      if (parts.h) parts.h.textContent = pad(h);
      if (parts.m) parts.m.textContent = pad(m);
      if (parts.s) {
        parts.s.textContent = pad(s);
        const box = parts.s.parentElement;
        if (box) {
          box.classList.remove('cd-tick');
          void box.offsetWidth; // restart the animation
          box.classList.add('cd-tick');
        }
      }
      // Screen readers get a quiet once-a-minute summary instead of a changing number every second
      const minute = Math.floor(secs / 60);
      if (sr && minute !== lastMinute) {
        lastMinute = minute;
        sr.textContent = `${d} days, ${h} hours, ${m} minutes`;
      }
      return true;
    };

    if (!tick()) return;
    const id = window.setInterval(() => {
      if (!tick()) window.clearInterval(id);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return null;
}
