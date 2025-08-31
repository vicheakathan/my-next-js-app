// src/components/navbar-component.tsx

"use client";

import { useAuth } from '@/app/context/AuthContext';
import { usePathname } from 'next/navigation';
import ProfileDropdown from './profile-dropdown-component';

const Navbar = () => {
  const pathname = usePathname();
  const title = pathname.split('/').pop() || 'Dashboard';
  const { isAuthenticated } = useAuth();

  return (
    <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold capitalize">
          {title}
        </h3>

        <div className="flex space-x-4">
          {isAuthenticated ? (
            <ProfileDropdown />
          ) : (
            <a href="/login" className="text-blue-500 hover:underline">
              Login
            </a>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;