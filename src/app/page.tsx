import Image from "next/image";
import Header from "../components/Header";

export default function Home() {
  return (
		<div className="flex min-h-screen bg-black font-sans ">
			<Header
				logo="MonSite"
				menuItems={[
					{ label: 'Accueil', href: '#accueil' },
					{ label: 'Services', href: '#services' },
					{ label: 'Contact', href: '#contact' },
				]}
			/>
		</div>
	);
}
