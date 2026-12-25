import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  ShoppingCart,
  Star,
  Thermometer,
  Shield,
  Smartphone,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { isOutOfStock, NOTIFY_URL } from "../data/store";
import { availableFirst } from "../data/products";

const ProductsPage = () => {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();

  const products = availableFirst.map((item) => ({
    ...item,
    name: t(`productCatalog.${item.key}.name`),
    priceValue: item.price,
    badge: t(item.outOfStock ? "product.outOfStock" : "product.inStock"),
    badgeColor: item.outOfStock ? "bg-gray-500" : "bg-green-500",
    features: item.ownTexts
      ? t(`productCatalog.${item.key}.points`, { returnObjects: true })
      : item.highlights.map((h) => t(`product.overview.${h}.title`)),
  }));

  const handleAddToCart = (product) => {
    addToCart(product);
    
    toast.success(
      <div className="flex items-center gap-3">
        <CheckCircle className="h-6 w-6 text-white flex-shrink-0" />
        <div>
          <p className="font-bold text-white">{t("product.addedToCart")}</p>
          <p className="text-sm text-blue-50">1 x {product.name}</p>
        </div>
      </div>,
      {
        duration: 3000,
        position: "bottom-right",
        style: {
          background: "#0284c7",
          border: "1px solid #0369a1",
          color: "#fff",
        }
      }
    );
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-mazboota-navy to-primary py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl font-bold mb-6">
              {t("products.hero.title")}
            </h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              {t("products.hero.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-mazboota-navy mb-4">
              {t("products.smartTechnology.title")}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t("products.smartTechnology.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="no-underline"
              >
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 group cursor-pointer">
                    <div className="relative overflow-hidden">
                      {product.badge && (
                        <Badge className={`absolute top-4 left-4 z-10 ${product.badgeColor} text-white border-0`}>
                          {product.badge}
                        </Badge>
                      )}
                      <div
                        className="
      aspect-video
      bg-cover
      bg-center
      rounded-lg
      group-hover:scale-105
      transition-transform
      duration-300
    "
                        style={{
                          backgroundImage: `url(${product.image})`,
                          ...(product.contain && {
                            backgroundSize: "contain",
                            backgroundRepeat: "no-repeat",
                            backgroundColor: "#141519",
                          }),
                        }}
                      ></div>
                    </div>

                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-mazboota-navy mb-1">
                        {t(`product.shortNames.${product.key}`)}
                      </h3>
                      <p className="font-semibold text-primary mb-2">
                        {t(`productCatalog.${product.key}.type`)}
                      </p>

                      <p className="text-gray-600 mb-4">
                        {t(`productCatalog.${product.key}.shortDescription`)}
                      </p>

                      <div className="space-y-2 mb-4">
                        {product.features.slice(0, 4).map((feature, idx) => (
                          <div
                            key={idx}
                            className="flex items-center space-x-2 text-sm"
                          >
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                            <span className="text-gray-600">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {product.price == null ? (
                        <p className="text-lg font-semibold text-mazboota-navy mb-4">
                          {t("product.priceSoon")}
                        </p>
                      ) : (
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold text-mazboota-navy">
                              {product.price} {i18n.language === 'ar' ? 'ج.م' : 'EGP'}
                            </span>
                            {product.originalPrice && (
                              <span className="text-lg text-gray-500 line-through">
                                {product.originalPrice} {i18n.language === 'ar' ? 'ج.م' : 'EGP'}
                              </span>
                            )}
                          </div>
                          {product.originalPrice && (
                            <Badge variant="destructive">
                              {t("product.save")} {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                            </Badge>
                          )}
                        </div>
                      )}

                      <div className="flex space-x-2">
                        {isOutOfStock(product.id) ? (
                          <Button
                            onClick={(e) => {
                              // the card is itself a link, so open the page here
                              e.preventDefault();
                              e.stopPropagation();
                              window.open(NOTIFY_URL, "_blank", "noopener,noreferrer");
                            }}
                            className="flex-1 bg-primary hover:bg-primary/90 cursor-pointer"
                          >
                            {t("product.notifyMe")}
                          </Button>
                        ) : (
                          <Button
                            onClick={(e) => {
                              e.preventDefault();
                              handleAddToCart(product);
                            }}
                            className="flex-1 bg-primary hover:bg-primary/90 cursor-pointer"
                          >
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            {t("product.addToCart")}
                          </Button>
                        )}
                        <Button
                          asChild
                          variant="outline"
                          className="flex-1 cursor-pointer"
                        >
                          <Link to={`/product/${product.id}`}>
                            {t("product.tabs.overview")}
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-mazboota-navy mb-4">
              {t("products.whyChoose.title")}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t("products.whyChoose.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-6 h-full">
                <CardContent className="p-0">
                  <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-mazboota-navy mb-3">
                    {t("products.whyChoose.advancedSafety.title")}
                  </h3>
                  <p className="text-gray-600">
                    {t("products.whyChoose.advancedSafety.description")}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-6 h-full">
                <CardContent className="p-0">
                  <Thermometer className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-mazboota-navy mb-3">
                    {t("products.whyChoose.preciseControl.title")}
                  </h3>
                  <p className="text-gray-600">
                    {t("products.whyChoose.preciseControl.description")}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-6 h-full">
                <CardContent className="p-0">
                  <Smartphone className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-mazboota-navy mb-3">
                    {t("products.whyChoose.easyInstallation.title")}
                  </h3>
                  <p className="text-gray-600">
                    {t("products.whyChoose.easyInstallation.description")}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              {t("products.cta.title")}
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              {t("products.cta.subtitle")}
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-gray-100"
            >
              <Link to="/product/1">{t("products.cta.learnMore")}</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
