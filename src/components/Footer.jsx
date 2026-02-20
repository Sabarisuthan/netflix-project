import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="max-w-[1000px] mx-auto px-4 py-20 text-gray-500 text-sm">
            <div className="flex gap-6 mb-8 text-white">
                <Facebook className="w-6 h-6 hover:text-gray-400 cursor-pointer" />
                <Instagram className="w-6 h-6 hover:text-gray-400 cursor-pointer" />
                <Twitter className="w-6 h-6 hover:text-gray-400 cursor-pointer" />
                <Youtube className="w-6 h-6 hover:text-gray-400 cursor-pointer" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <ul className="space-y-3">
                    <li className="hover:underline cursor-pointer">Audio Description</li>
                    <li className="hover:underline cursor-pointer">Investor Relations</li>
                    <li className="hover:underline cursor-pointer">Legal Notices</li>
                </ul>
                <ul className="space-y-3">
                    <li className="hover:underline cursor-pointer">Help Centre</li>
                    <li className="hover:underline cursor-pointer">Jobs</li>
                    <li className="hover:underline cursor-pointer">Cookie Preferences</li>
                </ul>
                <ul className="space-y-3">
                    <li className="hover:underline cursor-pointer">Gift Cards</li>
                    <li className="hover:underline cursor-pointer">Terms of Use</li>
                    <li className="hover:underline cursor-pointer">Corporate Information</li>
                </ul>
                <ul className="space-y-3">
                    <li className="hover:underline cursor-pointer">Media Centre</li>
                    <li className="hover:underline cursor-pointer">Privacy</li>
                    <li className="hover:underline cursor-pointer">Contact Us</li>
                </ul>
            </div>

            <button className="border border-gray-500 text-gray-500 hover:text-white px-4 py-1 mb-6 text-sm">
                Service Code
            </button>

            <p className="text-[11px]">
                &copy; 1997-2026 Netflix, Inc.
            </p>
        </footer>
    );
};
