import { NavLink } from 'react-router-dom';
import { useContext, useState } from 'react';
import { Context } from '../context';
import { ShoppingCartIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';
import { useMediaQuery } from 'react-responsive';

const activeStyle = "underline underline-offset-4";

const NavLinks = [
  { label: 'All', path: '/' },
  { label: 'Laptops', path: '/laptops' },
  { label: 'Tablets', path: '/tablets' },
  { label: 'Cameras', path: '/cameras' },
  { label: 'Headphones', path: '/headphones' },
  { label: 'Phones', path: '/phones' },
  { label: 'Accessories', path: '/accessories' },
];

export const NavBar = () => {
  const context = useContext(Context);
  const [menuOpen, setMenuOpen] = useState(false);

  const isTabletOrMobile = useMediaQuery({ maxWidth: 1024 });

  const handleCloseMenu = () => setMenuOpen(false);

  const renderNavLinks = () => (
    <>
      {NavLinks.map((item, i) => (
        <NavLink
          key={i}
          to={item.path}
          onClick={() => {
            context.setSearchByCategory(item.label.toLowerCase());
            handleCloseMenu();
          }}
          className={({ isActive }) => isActive ? activeStyle : undefined}
        >
          {item.label}
        </NavLink>
      ))}

      <div className='lg:ml-8 flex gap-4'>
        <NavLink to='/my-orders' onClick={handleCloseMenu} className={({ isActive }) => isActive ? activeStyle : undefined}>
          My orders
        </NavLink>
        <NavLink to='/cart-shopping' onClick={handleCloseMenu} className={({ isActive }) => isActive ? activeStyle : undefined}>
          <div className='flex items-center gap-2'>
            <ShoppingCartIcon className='h-5 w-5 text-black' />
            {context.productsCount > 0 && (
              <div className='bg-green-100 w-5 h-5 rounded-full flex justify-center items-center text-xs font-semibold'>
                {context.productsCount}
              </div>
            )}
          </div>
        </NavLink>
      </div>
    </>
  );

  return (
    <nav className='flex justify-between items-center rounded-full fixed top-0 w-full py-4 px-10 text-sm font-light bg-white shadow-md z-50'>
      <div className='flex items-center justify-between w-full'>
        <div className='font-semibold text-lg'>
          <NavLink to='/' onClick={() => context.setSearchByCategory()} className='text-2xl font-extrabold'>
            Electro<i className='text-pink-600'>X</i>
          </NavLink>
        </div>

        {isTabletOrMobile ? (
          <button onClick={() => setMenuOpen(!menuOpen)} className="z-50">
            {menuOpen ? (
              <XMarkIcon className='w-6 h-6 text-black' />
            ) : (
              <Bars3Icon className='w-6 h-6 text-black' />
            )}
          </button>
        ) : (
          <div className='flex items-center gap-4'>
            {renderNavLinks()}
          </div>
        )}
      </div>

      {/* Slide-out Menu for Tablet/Mobile */}
      {isTabletOrMobile && menuOpen && (
        <div className='absolute top-full left-0 w-full bg-white shadow-md py-6 px-6 flex flex-col gap-4 z-40'>
          {renderNavLinks()}
        </div>
      )}
    </nav>
  );
};
