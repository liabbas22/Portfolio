import React, { useState } from 'react';
import { navItems } from '../Static-Data/data.js';
const Navbar = () => {
  const [active, setActive] = useState('About')

  return (
    <nav className="border-b border-gray-600 px-4">
      <ul className="flex justify-between sm:justify-end items-center sm:gap-6 md:gap-8 pb-4 md:pb-6 text-sm md:text-base font-semibold">
        {navItems?.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className={`cursor-pointer tracking-wider transition-colors duration-300
                 hover:text-primary ${active === item.label ? 'text-primary' : 'text-gray-400'}`}
              onClick={() => setActive(item?.label)}>
              {item?.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
