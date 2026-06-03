import React, {
  useState,
  useEffect,
} from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Sidebar from "../components/Sidebar";
import ProductsGrid from "../components/ProductsGrid";
import SaleBanner from "../components/SaleBanner";
import PlantPromo from "../components/PlantPromo";
import BlogPosts from "../components/BlogPosts";
import ProductDetails from "../components/ProductDetails";
import CartPage from "../components/CartPage";
import CheckoutPage from "../components/CheckoutPage";
import MyAccount from "../components/MyAccount";
import AddressPage from "../components/AddressPage";
import Footer from "../components/Footer";

const Home = () => {
  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [cartItems, setCartItems] =
    useState([]);

  const [showCart, setShowCart] =
    useState(false);

  const [showCheckout, setShowCheckout] =
    useState(false);

  const [showAccount, setShowAccount] =
    useState(false);

  const [showAddress, setShowAddress] =
    useState(false);

  useEffect(() => {
    const savedUser = JSON.parse(
      localStorage.getItem("greenshopUser")
    );

    if (savedUser) {
      setShowAccount(true);
    }

    const handleLoginSuccess = () => {
      setShowAccount(true);
      setShowAddress(false);
    };

    window.addEventListener(
      "loginSuccess",
      handleLoginSuccess
    );

    return () => {
      window.removeEventListener(
        "loginSuccess",
        handleLoginSuccess
      );
    };
  }, []);

  const addToCart = (
    product,
    quantity = 1
  ) => {
    const existingProduct = cartItems.find(
      (item) =>
        item.id === product.id &&
        item.size === product.size
    );

    if (existingProduct) {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === product.id &&
          item.size === product.size
            ? {
                ...item,
                quantity:
                  item.quantity + quantity,
              }
            : item
        )
      );
    } else {
      setCartItems((prev) => [
        ...prev,
        {
          ...product,
          quantity,
        },
      ]);
    }

    setShowCart(true);
  };

  const handleLogout = () => {
    localStorage.removeItem(
      "greenshopUser"
    );

    setShowAccount(false);
    setShowAddress(false);
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <Navbar
        activePage={
          showAddress
            ? "account"
            : showAccount
            ? "account"
            : showCheckout
            ? "checkout"
            : showCart
            ? "cart"
            : selectedProduct
            ? "shop"
            : "home"
        }
      />

      {showAddress ? (
        <AddressPage
          onBack={() => {
            setShowAddress(false);
            setShowAccount(true);
          }}
        />
      ) : showAccount ? (
        <MyAccount
          onLogout={handleLogout}
          onSaveSuccess={() =>
            setShowAddress(true)
          }
          onAddressClick={() =>
            setShowAddress(true)
          }
        />
      ) : showCheckout ? (
        <CheckoutPage
          cartItems={cartItems}
          onBack={() => {
            setShowCheckout(false);
            setShowCart(true);
          }}
        />
      ) : showCart ? (
        <CartPage
          cartItems={cartItems}
          setCartItems={setCartItems}
          onBack={() =>
            setShowCart(false)
          }
          onCheckout={() =>
            setShowCheckout(true)
          }
        />
      ) : selectedProduct ? (
        <ProductDetails
          product={selectedProduct}
          onBack={() =>
            setSelectedProduct(null)
          }
          onProductClick={
            setSelectedProduct
          }
          onAddToCart={addToCart}
        />
      ) : (
        <>
          <Hero />

          <section className="max-w-7xl mx-auto px-5 lg:px-10 py-14">
            <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-10">
              <div className="space-y-8">
                <Sidebar />
                <SaleBanner />
              </div>

              <ProductsGrid
                onProductClick={
                  setSelectedProduct
                }
              />
            </div>
          </section>

          <PlantPromo />
          <BlogPosts />
        </>
      )}

      <Footer />
    </div>
  );
};

export default Home;