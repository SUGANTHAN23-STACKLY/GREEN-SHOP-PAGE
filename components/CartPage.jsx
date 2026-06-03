import React from "react";
import { FaTrash } from "react-icons/fa";

const CartPage = ({
  cartItems,
  setCartItems,
  onBack,
  onCheckout,
}) => {
  const increaseQty = (id, size) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.size === size
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQty = (id, size) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.size === size
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    );
  };

  const removeItem = (id, size) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.id === id &&
            item.size === size
          )
      )
    );
  };

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const shipping = 16;
  const total = subtotal + shipping;

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-10 py-12">
      {/* Breadcrumb */}
      <div className="mb-8 text-sm text-gray-500">
        Home / Shop / Shopping Cart
      </div>

      {/* Back Button */}
      <button
        onClick={onBack}
        className="mb-8 text-[#46A358] font-medium hover:underline"
      >
        ← Continue Shopping
      </button>

      <div className="grid lg:grid-cols-[2fr_1fr] gap-10">
        {/* Cart Items */}
        <div>
          <div className="grid grid-cols-[3fr_1fr_1fr_1fr] border-b pb-4 font-semibold text-[#3D3D3D]">
            <span>Products</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
          </div>

          {cartItems.length === 0 ? (
            <div className="py-20 text-center text-gray-500">
              Your cart is empty
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="grid grid-cols-[3fr_1fr_1fr_1fr] items-center py-6 border-b"
              >
                {/* Product */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain bg-[#FBFBFB] rounded"
                  />

                  <div>
                    <h3 className="font-semibold text-[#3D3D3D]">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      SKU: 1995751877966
                    </p>

                    {item.size && (
                      <p className="text-sm text-gray-500">
                        Size: {item.size}
                      </p>
                    )}
                  </div>
                </div>

                {/* Price */}
                <div className="text-[#727272]">
                  ${Number(item.price).toFixed(2)}
                </div>

                {/* Quantity */}
                <div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        decreaseQty(
                          item.id,
                          item.size
                        )
                      }
                      className="w-8 h-8 rounded-full bg-[#46A358] text-white"
                    >
                      -
                    </button>

                    <span className="font-medium">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQty(
                          item.id,
                          item.size
                        )
                      }
                      className="w-8 h-8 rounded-full bg-[#46A358] text-white"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#46A358]">
                    $
                    {(
                      item.price *
                      item.quantity
                    ).toFixed(2)}
                  </span>

                  <button
                    onClick={() =>
                      removeItem(
                        item.id,
                        item.size
                      )
                    }
                    className="text-gray-400 hover:text-red-500"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Totals */}
        <div>
          <h2 className="text-xl font-bold border-b pb-4">
            Cart Totals
          </h2>

          {/* Coupon */}
          <div className="mt-6">
            <p className="font-medium mb-3">
              Coupon Apply
            </p>

            <div className="flex">
              <input
                type="text"
                placeholder="Enter coupon code here..."
                className="flex-1 border border-[#46A358] rounded-l-md px-3 py-2 outline-none"
              />

              <button className="bg-[#46A358] text-white px-5 rounded-r-md">
                Apply
              </button>
            </div>
          </div>

          {/* Totals */}
          <div className="mt-8 space-y-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>
                ${shipping.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-lg font-bold pt-4 border-t">
              <span>Total</span>

              <span className="text-[#46A358]">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Checkout Button */}
          <button
            onClick={onCheckout}
            className="w-full mt-8 bg-[#46A358] hover:bg-green-600 text-white py-3 rounded-md font-medium transition"
          >
            Proceed To Checkout
          </button>

          {/* Continue Shopping */}
          <button
            onClick={onBack}
            className="w-full mt-4 text-[#46A358] hover:underline"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </section>
  );
};

export default CartPage;