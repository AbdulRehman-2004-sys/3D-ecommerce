import { useContext } from 'react';
import { Layout, OrderCard } from '../components';
import { Context } from '../context';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from '@heroicons/react/24/solid';
import { GoToTop } from '../utils';
import { useMediaQuery } from 'react-responsive';

export const LastOrderPage = () => {
  const context = useContext(Context);
  GoToTop();

  // Optional: Responsive hook if you want to do anything based on screen size
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });

  const lastOrder = context.order?.slice(-1)[0];

  return (
    <Layout>
      <div className='flex justify-between items-center font-light w-full max-w-4xl px-4 mx-auto'>
        <h1 className='mb-5 font-bold text-xl sm:text-2xl'>Order</h1>
        <Link to='/my-orders'>
          <ChevronRightIcon className='h-5 w-5 text-black' />
        </Link>
      </div>

      <div className='w-full max-w-4xl mx-auto mt-5 px-4 h-[calc(100vh-160px)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100'>
        {lastOrder?.products?.map((prod) => (
          <OrderCard
            key={prod.id}
            id={prod.id}
            title={prod.title}
            imageUrl={prod.images[0]}
            price={prod.price}
          />
        ))}
      </div>
    </Layout>
  );
};
