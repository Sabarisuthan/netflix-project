import { useState, useEffect } from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { cn } from '../utils/cn';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        "Home", "Shows", "Movies", "Games", "New & Popular", "My List", "Browse by Languages"
    ];

    return (
        <nav className={cn(
            "fixed top-0 w-full z-50 transition-colors duration-500 px-4 md:px-16 py-6 flex items-center justify-between",
            isScrolled ? "bg-zinc-900/95 shadow-lg" : "bg-gradient-to-b from-black/80 to-transparent"
        )}>
            <div className="flex items-center gap-8">
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
                    alt="Netflix"
                    className="h-6 md:h-8 cursor-pointer"
                />
                <ul className="hidden lg:flex gap-5">
                    {navItems.map((item) => (
                        <li key={item} className="text-sm font-medium text-gray-300 hover:text-white cursor-pointer transition-colors duration-300">
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex items-center gap-6 text-white">
                <Search className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-colors" />
                <span className="text-sm font-medium cursor-pointer hover:text-gray-300 transition-colors hidden sm:block">Children</span>
                <div className="relative cursor-pointer hover:text-gray-300 transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 bg-red-600 text-[10px] font-bold px-1 rounded-full flex items-center justify-center">
                        9
                    </span>
                </div>
                <div className="flex items-center gap-2 cursor-pointer group">
                    <img
                        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                        alt="Profile"
                        className="w-8 h-8 rounded"
                    />
                    <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180 duration-300" />
                </div>
            </div>
        </nav>
    );
};
