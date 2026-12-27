import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";
import { DELIVERY_FEE } from "../data/store";
import { findProduct } from "../data/products";

const CartPage = () => {
  const { t, i18n } = useTranslation();
  const {
    items,
    removeFromCart,
    updateQuantity,
    getTotalItems,
    getTotalPrice,
    clearCart,
  } = useCart();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <ShoppingBag className="h-24 w-24 text-gray-400 mx-auto mb-6" />
            <h1 className="text-4xl font-bold text-mazboota-navy mb-4">
              {t("cart.empty.title")}
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              {t("cart.empty.subtitle")}
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90"
            >
              <Link to="/products">
                {t("cart.empty.continueShopping")}{" "}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-mazboota-navy">
            {t("cart.title")}
          </h1>
          <p className="text-gray-600 mt-2">
            {getTotalItems()}{" "}
            {getTotalItems() === 1 ? t("cart.item") : t("cart.items")}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{t("cart.items")}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700"
                  >
                    {t("cart.remove")}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-gray-200">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="p-4 md:p-6"
                    >
                      
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        {/* Product Image */}
                        <div className="flex-shrink-0">
                          {item.image ? (
                            <img
                              loading="lazy" decoding="async" src={item.image}
                              alt={item.name}
                              className={`w-20 h-20 md:w-24 md:h-24 rounded-lg ${findProduct(item.id)?.contain ? "object-contain bg-[#141519]" : "object-cover"}`}
                            />
                          ) : (
                            <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                              <span className="text-2xl">🌡️</span>
                            </div>
                          )}
                        </div>
                   
                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base md:text-lg font-semibold text-mazboota-navy truncate">
                            {item.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-1 md:gap-2 mt-2">
                            <span className="text-lg md:text-2xl font-bold text-mazboota-navy">
                              {item.price} {i18n.language === 'ar' ? 'ج.م' : 'EGP'}
                            </span>
                            {item.originalPrice && (
                              <span className="text-sm md:text-lg text-gray-500 line-through">
                                {item.originalPrice} {i18n.language === 'ar' ? 'ج.م' : 'EGP'}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Quantity Controls and Total */}
                        <div className="flex items-center justify-between md:justify-end gap-3 md:gap-6">
                          <div className="flex items-center space-x-2 md:space-x-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity - 1)
                              }
                              className="h-7 w-7 md:h-8 md:w-8 p-0 text-xs md:text-sm"
                            >
                              <Minus className="h-3 w-3 md:h-4 md:w-4" />
                            </Button>

                            <span className="w-8 md:w-12 text-center font-semibold text-sm md:text-base">
                              {item.quantity}
                            </span>

                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                handleQuantityChange(item.id, item.quantity + 1)
                              }
                              className="h-7 w-7 md:h-8 md:w-8 p-0 text-xs md:text-sm"
                            >
                              <Plus className="h-3 w-3 md:h-4 md:w-4" />
                            </Button>
                          </div>

                          <div className="text-right">
                            <div className="text-sm md:text-lg font-bold text-mazboota-navy">
                              {(() => {
                                const numPrice = item.priceValue || (typeof item.price === 'number' ? item.price : parseInt(item.price) || 0);
                                const total = (numPrice * item.quantity).toFixed(2);
                                return i18n.language === 'ar' ? `${total} ج.م` : `${total} EGP`;
                              })()}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromCart(item.id)}
                              className="text-red-600 hover:text-red-700 mt-1 h-6 text-xs md:text-sm"
                            >
                              <Trash2 className="h-3 w-3 md:h-4 md:w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>{t("cart.subtotal")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
            <div className="flex justify-between">
  <span>
    {t("cart.subtotal")} ({getTotalItems()}{" "}
    {getTotalItems() === 1 ? t("cart.item") : t("cart.items")})
  </span>

  <div className="text-right">
    <span className="font-semibold">
      {Number(getTotalPrice()).toFixed(2)} {i18n.language === 'ar' ? 'ج.م' : 'EGP'}
    </span>
    {/* <span className="block">{t("cart.shipping")}</span> */}
    {/* <span className="font-semibold text-green-600"> */}
      {/* {t("cart.free")}
    </span> */}
  </div>
</div>


                <div className="flex justify-between">
                  <span>{t("cart.tax")}</span>
                  <span className="font-semibold">
                    {DELIVERY_FEE.toFixed(2)} {i18n.language === 'ar' ? 'ج.م' : 'EGP'}
                  </span>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>{t("cart.total")}</span>
                    <span className="text-mazboota-navy">
                      {(getTotalPrice() + DELIVERY_FEE).toFixed(2)} {i18n.language === 'ar' ? 'ج.م' : 'EGP'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-4">
                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-primary/90"
                    size="lg"
                  >
                    <Link to="/checkout">
                      {t("cart.proceedToCheckout")}{" "}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="w-full"
                    size="lg"
                  >
                    <Link to="/products">
                      {t("cart.empty.continueShopping")}
                    </Link>
                  </Button>
                </div>

                {/* <div className="text-center text-sm text-gray-600 pt-4">
                  <p>🔒 Secure checkout</p>
                  <p>
                    {t("cart.shipping")} {t("cart.free")}
                  </p>
                </div> */}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
