import React from "react";
import { FaTimes } from "react-icons/fa";

const OrderSuccess = ({
  cartItems,
  total,
  paymentMethod,
  onClose,
}) => {
  const orderNumber = Math.floor(
    10000000 + Math.random() * 90000000
  );

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl rounded-md shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#46A358]"
        >
          <FaTimes size={20} />
        </button>

        {/* Header */}
        <div className="text-center py-8 border-b">
          <div className="text-6xl mb-4">💌</div>

          <h2 className="text-2xl text-gray-700">
            Your order has been received
          </h2>
        </div>

        {/* Order Info */}
        <div className="grid grid-cols-4 text-center border-b py-4 text-sm">
          <div>
            <p className="text-gray-400">
              Order Number
            </p>
            <p className="font-bold">
              {orderNumber}
            </p>
          </div>

          <div>
            <p className="text-gray-400">Date</p>
            <p className="font-bold">
              {new Date().toLocaleDateString()}
            </p>
          </div>

          <div>
            <p className="text-gray-400">
              Total
            </p>
            <p className="font-bold">
              ${total.toFixed(2)}
            </p>
          </div>

          <div>
            <p className="text-gray-400">
              Payment Method
            </p>
            <p className="font-bold capitalize">
              {paymentMethod}
            </p>
          </div>
        </div>

        {/* Products */}
        <div className="p-6">
          <h3 className="font-bold text-xl mb-4">
            Order Details
          </h3>

          <div className="grid grid-cols-[3fr_1fr_1fr] font-semibold border-b pb-3">
            <span>Products</span>
            <span>Qty</span>
            <span>Subtotal</span>
          </div>

          {cartItems.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="grid grid-cols-[3fr_1fr_1fr] items-center py-4 border-b"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-contain bg-gray-50"
                />

                <div>
                  <h4 className="font-medium">
                    {item.name}
                  </h4>

                  <p className="text-xs text-gray-400">
                    SKU: 1995751877966
                  </p>
                </div>
              </div>

              <div>
                (x {item.quantity})
              </div>

              <div className="font-bold text-[#46A358]">
                $
                {(
                  item.price *
                  item.quantity
                ).toFixed(2)}
              </div>
            </div>
          ))}

          <div className="flex justify-end mt-5">
            <div className="w-60">
              <div className="flex justify-between py-2">
                <span>Shipping</span>
                <span>$16.00</span>
              </div>

              <div className="flex justify-between py-3 text-2xl font-bold">
                <span>Total</span>

                <span className="text-[#46A358]">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <p className="text-center text-gray-500 mt-8 text-sm">
            Your order is currently being
            processed. You will receive an
            order confirmation email shortly.
          </p>

          <div className="text-center mt-8">
            <button className="bg-[#46A358] text-white px-8 py-3 rounded-md font-semibold">
              Track your order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
