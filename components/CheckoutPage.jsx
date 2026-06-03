import React, { useState } from "react";
import OrderSuccess from "./OrderSuccess";

const CheckoutPage = ({
  cartItems,
  onBack,
}) => {
  const [paymentMethod, setPaymentMethod] =
    useState("cash");

  const [orderPlaced, setOrderPlaced] =
    useState(false);

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const shipping = 16;
  const total = subtotal + shipping;

  return (
    <>
      {orderPlaced && (
        <OrderSuccess
          cartItems={cartItems}
          total={total}
          paymentMethod={paymentMethod}
          onClose={() =>
            setOrderPlaced(false)
          }
        />
      )}

      <section className="max-w-7xl mx-auto px-5 lg:px-10 py-12">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-500">
          Home / Shop / Checkout
        </div>

        {/* Back */}
        <button
          onClick={onBack}
          className="mb-8 text-[#46A358] font-medium hover:underline"
        >
          ← Back to Cart
        </button>

        <div className="grid lg:grid-cols-[2fr_1fr] gap-12">
          {/* Billing Address */}
          <div>
            <h2 className="text-xl font-bold mb-8">
              Billing Address
            </h2>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  className="w-full border rounded-md p-3"
                />
              </div>

              <div>
                <label className="block mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  className="w-full border rounded-md p-3"
                />
              </div>

              <div>
                <label className="block mb-2">
                  Country / Region *
                </label>
                <input
                  type="text"
                  className="w-full border rounded-md p-3"
                />
              </div>

              <div>
                <label className="block mb-2">
                  Town / City *
                </label>
                <input
                  type="text"
                  className="w-full border rounded-md p-3"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-2">
                  Street Address *
                </label>
                <input
                  type="text"
                  placeholder="House number and street name"
                  className="w-full border rounded-md p-3"
                />
              </div>

              <div>
                <label className="block mb-2">
                  State *
                </label>
                <input
                  type="text"
                  className="w-full border rounded-md p-3"
                />
              </div>

              <div>
                <label className="block mb-2">
                  ZIP *
                </label>
                <input
                  type="text"
                  className="w-full border rounded-md p-3"
                />
              </div>

              <div>
                <label className="block mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  className="w-full border rounded-md p-3"
                />
              </div>

              <div>
                <label className="block mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  className="w-full border rounded-md p-3"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-2">
                  Order Notes
                </label>

                <textarea
                  rows="5"
                  className="w-full border rounded-md p-3"
                />
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <h2 className="text-lg font-bold border-b pb-3">
              Your Order
            </h2>

            <div className="flex justify-between text-sm font-semibold py-3 border-b">
              <span>Products</span>
              <span>Subtotal</span>
            </div>

            {cartItems.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex items-center justify-between py-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-contain bg-[#FBFBFB]"
                  />

                  <div>
                    <h4 className="text-sm font-medium">
                      {item.name}
                    </h4>

                    <p className="text-xs text-gray-400">
                      SKU: 1995751877966
                    </p>

                    {item.size && (
                      <p className="text-xs text-gray-400">
                        Size: {item.size}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-xs">
                    (x {item.quantity})
                  </span>

                  <span className="font-bold text-[#46A358]">
                    $
                    {(
                      item.price *
                      item.quantity
                    ).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}

            <div className="text-right text-sm mt-2">
              Have a coupon code?{" "}
              <span className="text-[#46A358] cursor-pointer">
                Click here
              </span>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Coupon Discount</span>
                <span>(-) $0.00</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  ${shipping.toFixed(2)}
                </span>
              </div>

              <div className="text-right text-xs text-[#46A358]">
                View shipping charge
              </div>

              <div className="border-t pt-4 flex justify-between text-lg font-bold">
                <span>Total</span>

                <span className="text-[#46A358]">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mt-8">
              <h3 className="font-bold mb-4">
                Payment Method
              </h3>

              <div className="space-y-3">
                <label className="flex items-center gap-3 border p-3 rounded">
                  <input
                    type="radio"
                    checked={
                      paymentMethod ===
                      "paypal"
                    }
                    onChange={() =>
                      setPaymentMethod(
                        "paypal"
                      )
                    }
                  />
                  PayPal / Credit Card
                </label>

                <label className="flex items-center gap-3 border p-3 rounded">
                  <input
                    type="radio"
                    checked={
                      paymentMethod ===
                      "bank"
                    }
                    onChange={() =>
                      setPaymentMethod(
                        "bank"
                      )
                    }
                  />
                  Direct Bank Transfer
                </label>

                <label className="flex items-center gap-3 border border-[#46A358] p-3 rounded">
                  <input
                    type="radio"
                    checked={
                      paymentMethod ===
                      "cash"
                    }
                    onChange={() =>
                      setPaymentMethod(
                        "cash"
                      )
                    }
                  />
                  Cash On Delivery
                </label>
              </div>
            </div>

            <button
              onClick={() =>
                setOrderPlaced(true)
              }
              className="w-full mt-8 bg-[#46A358] hover:bg-green-600 text-white py-3 rounded-md font-medium"
            >
              Place Order
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default CheckoutPage;