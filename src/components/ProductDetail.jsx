import { StarIcon, XMarkIcon } from '@heroicons/react/24/solid';
import { useContext } from 'react';
import { Context } from '../context';
import { Link } from 'react-router-dom';

export const ProductDetail = () => {
  const context = useContext(Context);

  return (
    <aside
      className={`${
        context.isProductDetailOpen ? 'flex' : 'hidden'
      } fixed right-0 top-0 w-full sm:w-[400px] h-full bg-white z-50 flex-col border-l border-gray-300 shadow-lg overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100 transition-all`}
    >
      {/* Header */}
      <div className="flex justify-between items-start p-5 mt-16">
        <div>
          <h2 className="font-medium text-xl">{context.showProductDetail.title}</h2>
          <span className="text-xs text-gray-500">{context.showProductDetail.category}</span>
        </div>
        <XMarkIcon
          onClick={() => context.closeProductDetail()}
          className="h-6 w-6 text-black cursor-pointer"
        />
      </div>

      {/* Ratings and Price */}
      <div className="flex justify-between items-center px-5 mb-4">
        <div className="flex text-yellow-500">
          {[1, 2, 3, 4, 5].map((i) => (
            <StarIcon
              key={i}
              className={`h-5 w-5 ${
                context.showProductDetail.rate >= i ? 'text-yellow-500' : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <p className="text-lg text-red-700 font-semibold">
          Price: <span className="text-2xl">${context.showProductDetail.price}</span>
        </p>
      </div>

      {/* Image */}
      <figure className="flex justify-center px-6 mb-4">
        <img
          className="h-48 w-auto object-contain rounded-lg"
          src={context.showProductDetail?.images?.[0]}
          alt={context.showProductDetail?.title}
        />
      </figure>

      {/* Description */}
      <div className="px-6 pb-6 text-sm text-gray-700 leading-relaxed">
        {context.showProductDetail.description?.length > 400
          ? context.showProductDetail.description.substring(0, 400) + '...'
          : context.showProductDetail.description}
      </div>

      {/* See More Button */}
      <div className="mt-auto px-6 pb-6">
        <Link to={`/product/${context.showProductDetail.id}`}>
          <button
            className="w-full py-2 px-4 bg-pink-100 hover:bg-pink-200 text-pink-700 font-semibold rounded-lg transition"
            onClick={() => context.closeProductDetail()}
          >
            See more details
          </button>
        </Link>
      </div>
    </aside>
  );
};
