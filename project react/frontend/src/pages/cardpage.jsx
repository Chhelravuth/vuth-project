import React from "react";
import { useStore } from "../context/StoreContext"; // ហៅ Context ដែលយើងបានបង្កើត

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useStore();

  // គណនាតម្លៃសរុប
  const totalUSD = cart.reduce((sum, item) => sum + item.priceUsd, 0);
  const totalKHR = totalUSD * 4100;

  return (
    <div className="container mx-auto p-6 font-['Battambang']">
      <h2 className="text-2xl font-bold mb-6">
        កន្ត្រកទំនិញរបស់អ្នក ({cart.length})
      </h2>

      {cart.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">មិនទាន់មានទំនិញក្នុងកន្ត្រកនៅឡើយទេ។</p>
          <button className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg">
            ទៅទិញឥឡូវ
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* បញ្ជីទំនិញ */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border"
              >
                <img
                  src={item.imageUrl}
                  className="w-24 h-24 object-cover rounded-lg"
                  alt="Clothing"
                />
                <div className="flex-1">
                  <h3 className="font-bold">{item.nameKh}</h3>
                  <p className="text-blue-600 font-bold">
                    ${item.priceUsd} / ៛
                    {(item.priceUsd * 4100).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:bg-red-50 p-2 rounded-full"
                >
                  លុប
                </button>
              </div>
            ))}
          </div>

          {/* សេចក្តីសង្ខេបការទូទាត់ */}
          <div className="bg-white p-6 rounded-xl shadow-md border h-fit text-lg">
            <h3 className="font-bold border-b pb-4 mb-4">សេចក្តីសង្ខេប</h3>
            <div className="flex justify-between mb-2">
              <span>សរុប (USD):</span>
              <span className="font-bold text-indigo-600">
                ${totalUSD.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between mb-6">
              <span>សរុប (KHR):</span>
              <span className="font-bold text-indigo-600">
                ៛{totalKHR.toLocaleString()}
              </span>
            </div>
            <button className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition">
              បន្តទៅការទូទាត់ (Checkout)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
