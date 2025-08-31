// src/components/sidebar-component.tsx

"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Import icons
import { MdDashboard, MdPerson, MdAttachMoney } from 'react-icons/md';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(true);
    const pathname = usePathname();

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    const navLinks = [
        { href: '/dashboard', label: 'Dashboard', icon: MdDashboard },
        { href: '/product', label: 'Product', icon: MdPerson },
        { href: '/sales', label: 'Sales', icon: MdAttachMoney },
    ];

    return (
        <div
            className={`
                bg-gray-800 text-white h-screen transition-all duration-300
                ${isOpen ? 'w-64' : 'w-20'}
            `}
        >
            <div className="p-4 flex justify-between items-center">
                {isOpen && <h2 className="text-xl font-bold">My App</h2>}
                <button onClick={toggleSidebar}>
                    <span className="text-2xl">☰</span>
                </button>
            </div>
            <nav className="mt-8">
                <ul>
                    {navLinks.map((link) => {
                        const isActive = pathname ? pathname.startsWith(link.href) : false;

                        return (
                            <li
                                key={link.href}
                                className={`
                                    p-4 hover:bg-gray-700 cursor-pointer flex items-center
                                    ${isActive ? 'bg-gray-700 text-teal-400' : ''}
                                `}
                            >
                                <Link href={link.href} className="flex items-center w-full">
                                    <link.icon className={`text-2xl mr-3 ${isActive ? 'text-teal-400' : ''}`} />
                                    {isOpen && <span>{link.label}</span>}
                                    {!isOpen && <span className="sr-only">{link.label}</span>}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;