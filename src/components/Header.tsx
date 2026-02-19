'use client';

import { useState } from 'react';

interface MenuItem {
	label: string;
	href: string;
}

interface HeaderProps {
	logo: string;
	menuItems: MenuItem[];
	className?: string;
}

const Header: React.FC<HeaderProps> = ({ logo, menuItems, className }) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen);
	};

	return (
		<nav
			className={`w-full h-16 flex items-center justify-between px-4 bg-gray-100 shadow-md ${className}`}
		>
			{/* Logo */}
			<div className="text-xl font-bold">{logo}</div>

			{/* Menu Desktop */}
			<ul className="hidden md:flex gap-6">
				{menuItems.map((item, index) => (
					<li key={index}>
						<a href={item.href} className="hover:text-blue-500 transition">
							{item.label}
						</a>
					</li>
				))}
			</ul>

			{/* Bouton Burger (Mobile only) */}
			<button
				onClick={toggleMenu}
				className="relative w-10 h-10 flex items-center justify-center md:hidden"
			>
				<span
					className={`absolute h-0.5 w-8 bg-black transition-all duration-300 ${
						isMenuOpen ? 'rotate-45' : '-translate-y-2'
					}`}
				/>
				<span
					className={`absolute h-0.5 w-8 bg-black transition-all duration-300 ${
						isMenuOpen ? 'opacity-0' : ''
					}`}
				/>
				<span
					className={`absolute h-0.5 w-8 bg-black transition-all duration-300 ${
						isMenuOpen ? '-rotate-45' : 'translate-y-2'
					}`}
				/>
			</button>

			{/* Menu Mobile */}
			{isMenuOpen && (
				<div className="absolute top-16 left-0 w-full bg-white shadow-md md:hidden">
					<ul className="flex flex-col items-center gap-4 py-4">
						{menuItems.map((item, index) => (
							<li key={index}>
								<a
									href={item.href}
									className="hover:text-blue-500"
									onClick={() => setIsMenuOpen(false)}
								>
									{item.label}
								</a>
							</li>
						))}
					</ul>
				</div>
			)}
		</nav>
	);
};

export default Header;
