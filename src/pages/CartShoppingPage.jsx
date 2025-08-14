import { useContext } from 'react';
import { Layout, OrderCard } from '../components';
import { GoToTop } from '../utils';
import { Context } from '../context';
import { Link } from 'react-router-dom';
import { totalPrice } from '../utils';
import { useCreateDate } from '../hooks';

export const CartShoppingPage = () => {
  const context = useContext(Context);
  const date = useCreateDate();
  GoToTop();

  const handleDelete = (id) => {
    const filteredProducts = context.cartProducts.filter(prod => prod.id !== id);
    context.setCartProducts(filteredProducts);
  };

  const handleCheckout = () => {
    const orderToAdd = {
      id: new Date().getTime(),
      date: date,
      products: context.cartProducts,
      totalProducts: context.cartProducts.length,
      totalPrice: totalPrice(context.cartProducts),
    };

    context.setOrder([...context.order, orderToAdd]);
    context.setCartProducts([]);
    context.closeCheckoutSideMenu();
  };

  return (
    <Layout>
      <h1 className="mb-5 font-bold text-3xl sm:text-4xl text-center sm:text-left">
        My shopping cart
      </h1>

      <div className="flex flex-col lg:flex-row gap-6 w-full max-w-screen-xl mx-auto">
        {/* Cart Product List */}
        <div className="overflow-y-auto max-h-[60vh] px-4 sm:px-10 lg:px-20 flex-1 border border-gray-200 rounded-md">
          {context.cartProducts.map((prod) => (
            <OrderCard
              key={prod.id}
              id={prod.id}
              title={prod.title}
              imageUrl={prod.images[0]}
              price={prod.price}
              handleDelete={handleDelete}
            />
          ))}
        </div>

        {/* Summary Section */}
        <div className="px-4 sm:px-8 lg:px-4 lg:min-w-[300px] w-full">
          <div className="border border-gray-300 rounded-xl p-4 shadow-sm bg-gray-50">
            <p className="flex justify-between items-center mb-4">
              <span>Total:</span>
              <span className="font-semibold text-xl text-red-800">
                ${totalPrice(context.cartProducts)}
              </span>
            </p>

            {context.productsCount !== 0 && (
              <>
                <Link to="/my-orders/last">
                  <button
                    type="button"
                    className="w-full py-2 px-4 rounded-md bg-orange-300 hover:bg-orange-400 transition mb-3"
                    onClick={handleCheckout}
                  >
                    Buy
                  </button>
                </Link>
                <button
                  type="button"
                  onClick={() => context.setCartProducts([])}
                  className="w-full py-2 px-4 rounded-md bg-red-300 hover:bg-red-400 transition"
                >
                  Delete all items
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};
