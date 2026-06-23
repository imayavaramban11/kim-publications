import type { Config } from "tailwindcss";
export default {darkMode:["class"],content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],theme:{extend:{colors:{ink:"#0F172A",gold:"#D4AF37",paper:"#F8FAFC"},fontFamily:{serif:["var(--font-playfair)"],sans:["var(--font-inter)"]},boxShadow:{lift:"0 24px 70px -28px rgba(15,23,42,.35)"}}},plugins:[]} satisfies Config;
