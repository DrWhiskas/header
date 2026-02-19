# 🧭 Header Component

Composant Header responsive moderne avec menu desktop + menu mobile animé (burger → croix).

Pensé pour projets Next.js (App Router) avec TypeScript et Tailwind CSS.

## 🚀 Stack

- Next.js (App Router)

- React

- TypeScript

- Tailwind CSS

## ✨ Features

✅ Menu desktop responsive

✅ Menu mobile avec animation burger → croix

✅ Fermeture automatique au clic sur un lien

✅ Props configurables

✅ Totalement réutilisable

## 📦 Props

```` 
interface MenuItem {
  label: string;
  href: string;
}

interface HeaderProps {
  logo: string;
  menuItems: MenuItem[];
  className?: string;
}  
````

## 📌 Utilisation
````
import Header from "@/components/Header";

const menu = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Home() {
  return (
    <Header
      logo="MyLogo"
      menuItems={menu}
    />
  );
}
````

