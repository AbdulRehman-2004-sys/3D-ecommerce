import { useContext } from 'react';
import { Context } from '../context';
import { Link } from 'react-router-dom';
import { Layout, OrderCard } from '../components';
import { ChevronRightIcon } from '@heroicons/react/24/solid';
import { GoToTop } from '../utils';
import { useMediaQuery } from 'react-responsive';

export const OrderPage = () => {
  const context = useContext(Context);
  GoToTop();

  const currentPath = window.location.pathname;
  let index = currentPath.substring(currentPath.lastIndexOf('/') + 1);

  // Responsive breakpoints
  const isMobile = useMediaQuery({ maxWidth: 640 });
  const isTablet = useMediaQuery({ minWidth: 641, maxWidth: 1024 });

  return (
    <Layout>
      {/* Header Section */}
      <div
        className={`flex justify-center items-center font-light relative 
          ${isMobile ? 'w-[90%]' : isTablet ? 'w-[80%]' : 'w-1/2'} mx-auto mt-4`}
      >
        <h1 className="mb-5 font-bold text-2xl">Order</h1>
        <Link to="/my-orders" className="absolute right-0">
          <ChevronRightIcon className="h-4 w-4 text-black" />
        </Link>
      </div>

      {/* Order List Section with Scroll */}
      <div
        className={`mx-auto mt-4 overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-200 rounded
          ${isMobile ? 'w-[90%] h-[60vh]' : isTablet ? 'w-[80%] h-[65vh]' : 'w-1/2 h-[70vh]'}`}
      >
        {context.order?.[index]?.products.map((prod) => (
          <OrderCard
            key={prod.id}
            id={prod.id}
            title={prod.title}
            imageUrl={prod.images?.[0]}
            price={prod.price}
          />
        ))}
      </div>
    </Layout>
  );
};
