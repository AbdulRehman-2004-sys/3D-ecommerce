import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMediaQuery } from 'react-responsive';
import { Context } from '../context';
import { deliveryDate, today } from '../utils';
import { Layout } from '../components';
import { 
  ChevronLeftIcon, 
  StarIcon, 
  ShoppingCartIcon,
  ArrowUturnLeftIcon,
  CheckBadgeIcon,
  TruckIcon,
  InformationCircleIcon
} from '@heroicons/react/24/solid';
import { GoToTop } from '../utils';

export const DetailProduct = () => {
    const context = useContext(Context);
    GoToTop();
    const navigate = useNavigate();

    // Responsive breakpoints
    const isDesktop = useMediaQuery({ minWidth: 1024 });
    const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 });
    const isMobile = useMediaQuery({ maxWidth: 767 });

    const onNavigateBack = () => navigate(-1);

    // Image Exchange
    const [mainImage, setMainImage] = useState(context.showProductDetail.images[0]);
    const changeImage = (image) => setMainImage(image);

    // Add to cart
    const addProductsToCart = (productData) => {
        context.setCartProducts([...context.cartProducts, productData]);
        context.openCheckoutSideMenu();
    }

    // Rating stars
    const renderStars = () => {
        return Array(5).fill(0).map((_, i) => (
            <StarIcon 
                key={i}
                className={`h-5 w-5 ${i < context.showProductDetail.rate ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
            />
        ));
    };

    return (
        <Layout>
            <div className='w-full max-w-screen-lg mx-auto px-4 sm:px-6 lg:px-8'>
                <button 
                    className='flex items-center text-gray-600 hover:text-black transition-colors mb-6'
                    onClick={onNavigateBack}
                >
                    <ChevronLeftIcon className='h-5 w-5 mr-1' />
                    <span className='text-sm font-medium'>Back to products</span>
                </button>

                <div className={`flex ${isDesktop ? 'flex-row' : 'flex-col'} gap-8 mb-10`}>
                    {/* Product Images */}
                    <div className={`${isDesktop ? 'w-5/12' : 'w-full'}`}>
                        <figure className='bg-white p-4 rounded-lg shadow-sm border border-gray-100'>
                            <img 
                                className='w-full h-72 object-contain' 
                                src={mainImage || context.showProductDetail.images[0]} 
                                alt={context.showProductDetail.title} 
                            />
                        </figure>
                        <div className={`flex ${isMobile ? 'justify-center' : 'justify-start'} gap-2 mt-4`}>
                            {context.showProductDetail.images.slice(0, 3).map((image, index) => (
                                <img 
                                    key={index}
                                    className={`border rounded cursor-pointer transition-all ${mainImage === image ? 'border-orange-400 ring-2 ring-orange-200' : 'border-gray-200'} ${isMobile ? 'h-16 w-16' : 'h-20 w-20'}`}
                                    src={image}
                                    alt={`Thumbnail ${index + 1}`}
                                    onClick={() => changeImage(image)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className={`${isDesktop ? 'w-4/12' : 'w-full'} ${isTablet ? 'px-4' : ''}`}>
                        <h1 className='text-gray-900 mb-4 font-bold text-2xl sm:text-3xl'>
                            {context.showProductDetail.title}
                        </h1>
                        
                        <div className='flex items-center mb-4'>
                            <div className='flex mr-2'>{renderStars()}</div>
                            <span className='text-sm text-gray-500'>
                                ({context.showProductDetail.rating || 0} reviews)
                            </span>
                        </div>

                        <div className='flex flex-wrap justify-between items-center mb-6'>
                            <div>
                                <p className='text-sm text-gray-600'>
                                    Brand: <span className='font-semibold text-gray-800'>{context.showProductDetail.brand}</span>
                                </p>
                                <p className='text-sm text-gray-600'>
                                    Stock: <span className={`font-semibold ${context.showProductDetail.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        {context.showProductDetail.quantity > 0 ? `${context.showProductDetail.quantity} available` : 'Out of stock'}
                                    </span>
                                </p>
                            </div>
                            <span className='text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full'>
                                {context.showProductDetail.category}
                            </span>
                        </div>

                        <div className='mb-6'>
                            <h2 className='font-bold text-lg mb-2 flex items-center'>
                                <InformationCircleIcon className='h-5 w-5 text-gray-500 mr-1' />
                                About this product
                            </h2>
                            <p className='text-gray-700 text-sm sm:text-base'>
                                {context.showProductDetail.description}
                            </p>
                        </div>
                    </div>

                    {/* Purchase Box */}
                    <div className={`${isDesktop ? 'w-3/12' : 'w-full'} ${!isDesktop ? 'border-t pt-6 mt-6' : ''}`}>
                        <div className='bg-gray-50 p-4 rounded-lg border border-gray-200'>
                            <div className='flex items-end mb-4'>
                                <span className='text-3xl font-bold text-gray-900 mr-2'>
                                    ${context.showProductDetail.price}
                                </span>
                                {context.showProductDetail.discountPercentage && (
                                    <span className='text-sm text-red-500 line-through'>
                                        ${(context.showProductDetail.price / (1 - context.showProductDetail.discountPercentage/100)).toFixed(2)}
                                    </span>
                                )}
                            </div>

                            <div className='flex items-center text-green-600 text-sm mb-4'>
                                <CheckBadgeIcon className='h-5 w-5 mr-1' />
                                <span>Free shipping</span>
                            </div>

                            <div className='flex items-start text-gray-600 text-xs mb-6'>
                                <TruckIcon className='h-4 w-4 mr-1 mt-0.5 flex-shrink-0' />
                                <span>
                                    Arrives between <span className='font-semibold'>
                                        {deliveryDate(today, 'dd/mm/yy', 5)} and {deliveryDate(today, 'dd/mm/yy', 10)}
                                    </span>
                                </span>
                            </div>

                            <button
                                type='button'
                                disabled={context.showProductDetail.quantity <= 0}
                                className={`w-full flex items-center justify-center py-3 px-4 rounded-md font-medium transition-colors
                                    ${context.showProductDetail.quantity > 0 
                                        ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                                        : 'bg-gray-300 cursor-not-allowed text-gray-500'}
                                `}
                                onClick={() => addProductsToCart(context.showProductDetail)}
                            >
                                <ShoppingCartIcon className='h-5 w-5 mr-2' />
                                {context.showProductDetail.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                            </button>

                            {isMobile && (
                                <button 
                                    className='w-full mt-3 flex items-center justify-center py-2 px-4 rounded-md font-medium text-gray-700 border border-gray-300 hover:bg-gray-100 transition-colors'
                                    onClick={onNavigateBack}
                                >
                                    <ArrowUturnLeftIcon className='h-4 w-4 mr-2' />
                                    Back to products
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Product Banner */}
                {context.showProductDetail.banner && (
                    <figure className='mb-10'>
                        <img 
                            src={context.showProductDetail.banner} 
                            alt={`Banner ${context.showProductDetail.title}`} 
                            className='w-full rounded-lg shadow-sm'
                        />
                    </figure>
                )}
            </div>
        </Layout>
    )
};