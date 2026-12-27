import React, { useState, useRef, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  ShoppingCart,
  CheckCircle,
  Play,
  ArrowLeft,
} from "lucide-react";
import {
  Shield,
  Zap,
  Thermometer,
  Clock,
  Settings,
  Users,
  Monitor, // ✅ ADD THIS
} from "lucide-react";

import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { isOutOfStock, NOTIFY_URL } from "../data/store";
import { findProduct, discountPercent, thumbOf } from "../data/products";
import installationDiagram from "../assets/installation-diagram.jpg";

const ProductDetailPage = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const { id } = useParams();
  const navigate = useNavigate();
  const { items, addToCart, updateQuantity } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const buyBoxRef = useRef(null);
  const [showBuyBar, setShowBuyBar] = useState(false);

  // Show the fixed buy bar on phones while the main buttons are off screen
  useEffect(() => {
    const update = () => {
      const box = buyBoxRef.current?.getBoundingClientRect();
      const footer = document.querySelector("footer")?.getBoundingClientRect();
      const footerVisible = footer && footer.top < window.innerHeight;
      setShowBuyBar(
        !!box && (box.bottom < 64 || box.top > window.innerHeight) && !footerVisible,
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [id]);

  const item = findProduct(id);

  if (!item) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-3xl font-bold text-mazboota-navy mb-6">
          {t("product.notFound")}
        </h1>
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
          <Link to="/products">{t("product.backToProducts")}</Link>
        </Button>
      </div>
    );
  }

  const productKey = item.key;
  const hasOwnTexts = Boolean(item.ownTexts);
  // Texts that belong to this product only (used for non-thermometer products)
  const own = hasOwnTexts ? t(`productCatalog.${productKey}`, { returnObjects: true }) : null;
  const product = {
    id: item.id,
    name: t(`productCatalog.${productKey}.name`),
    price: item.price,
    image: item.image, // thumbnail for cart
    priceValue: item.price,
    originalPrice: item.originalPrice,
    rating: item.rating,
    reviews: item.reviews,
    inStock: true,
    description: t(`productCatalog.${productKey}.description`),
    shortDescription: t(`productCatalog.${productKey}.shortDescription`),
    features: [
      t("product.overview.benefitsList.burnProtection"),
      t("product.overview.benefitsList.waterAwareness"),
      t("product.overview.benefitsList.stressFree"),
      t("product.overview.benefitsList.ecoFriendly"),
    ],

    specifications: {
      [t("product.specifications.powerSource")]: 
        item.battery
          ? t("product.specifications.powerSourceBatteryValue")
          : t("product.specifications.powerSourceValue"),

      [t("product.specifications.tempRange")]: t(
        "product.specifications.tempRangeValue",
      ),

      [t("product.specifications.accuracy")]: t(
        "product.specifications.accuracyValue",
      ),

      [t("product.specifications.responseTime")]: t(
        "product.specifications.responseTimeValue",
      ),

      [t("product.specifications.display")]: t(
        "product.specifications.displayValue",
      ),

      [t("product.specifications.alarm")]: t(
        "product.specifications.alarmValue",
      ),

      [t("product.specifications.timer")]: t(
        "product.specifications.timerValue",
      ),

      [t("product.specifications.material")]: t(
        "product.specifications.materialValue",
      ),

      [t("product.specifications.connector")]: t(
        "product.specifications.connectorValue",
      ),

      [t("product.specifications.installation")]: t(
        "product.specifications.installationValue",
      ),

      [t("product.specifications.operation")]: t(
        "product.specifications.operationValue",
      ),
    },

    images: item.images,
    videos: [
      {
        title: "Product Overview",
        thumbnail: item.image,
        duration: "2:30",
      },
      {
        title: "Installation Guide",
        thumbnail: installationDiagram,
        duration: "3:45",
      },
    ],
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    toast.success(
      <div className="flex items-center gap-3">
        <CheckCircle className="h-6 w-6 text-white flex-shrink-0" />
        <div>
          <p className="font-bold text-white">{t("product.addedToCart")}</p>
          <p className="text-sm text-blue-50">
            {quantity} x {product.name}
          </p>
        </div>
      </div>,
      {
        duration: 3000,
        position: "top-center",
        style: {
          background: "#0284c7",
          border: "1px solid #0369a1",
          color: "#fff",
        },
      },
    );
  };

  // Ordering again from this page must not double what is already in the cart
  const handleBuyNow = () => {
    const inCart = items.find((item) => item.id === product.id);
    if (inCart) {
      updateQuantity(product.id, Math.max(inCart.quantity, quantity));
    } else {
      for (let i = 0; i < quantity; i++) addToCart(product);
    }
    navigate("/checkout");
  };

  const currency = i18n.language === "ar" ? "ج.م" : "EGP";
  const outOfStock = isOutOfStock(id);
  const highlights = hasOwnTexts
    ? [
        ...[Shield, Zap, Settings].map((Icon, i) => [Icon, own.points[i]]),
        ...(item.noWarranty ? [] : [[Shield, t("product.warranty")]]),
      ]
    : [
        [Zap, t(item.battery ? "product.battery" : "product.noBattery")],
        [Settings, t("product.noTools")],
        [Shield, t("product.warranty")],
      ];
  const priceText =
    product.price == null ? t("product.priceSoon") : `${product.price} ${currency}`;

  // Dynamic benefits based on product ID
  const getProductBenefits = () => {
    // Base benefits (common to all products)
    const baseBenefits = [
      {
        icon: <Thermometer className="h-6 w-6 text-primary" />,
        title: t("product.overview.realTimeMonitoringDetail.title"),
        description: t("product.overview.realTimeMonitoringDetail.description"),
      },
      {
        icon: <Shield className="h-6 w-6 text-primary" />,
        title: t("product.overview.safetyAlertsDetail.title"),
        description: t("product.overview.safetyAlertsDetail.description"),
      },
      {
        icon: <Clock className="h-6 w-6 text-primary" />,
        title: t("product.overview.showerTimerDetail.title"),
        description: t("product.overview.showerTimerDetail.description"),
      },
      {
        icon: <Monitor className="h-6 w-6 text-primary" />,
        title: t("product.overview.ledDisplayDetail.title"),
        description: t("product.overview.ledDisplayDetail.description"),
      },
      {
        icon: <Settings className="h-6 w-6 text-primary" />,
        title: t("product.overview.easyInstallationDetail.title"),
        description: t("product.overview.easyInstallationDetail.description"),
      },
      {
        icon: <Users className="h-6 w-6 text-primary" />,
        title: t("product.overview.familyFriendlyDetail.title"),
        description: t("product.overview.familyFriendlyDetail.description"),
      },
    ];

    // Add product-specific first benefit
    if (item.battery) {
      // Thermo-B: Battery powered
      return [
        {
          icon: <Zap className="h-6 w-6 text-primary" />,
          title: t("product.battery"),
          description: t("product.batteryDescription"),
        },
        ...baseBenefits,
      ];
    } else {
      // Thermo X: Self-powered
      return [
        {
          icon: <Zap className="h-6 w-6 text-primary" />,
          title: t("product.overview.selfPoweredDetail.title"),
          description: t("product.overview.selfPoweredDetail.description"),
        },
        ...baseBenefits,
      ];
    }
  };

  const benefits = hasOwnTexts
    ? own.features.map((f, i) => {
        const Icon = [Zap, Monitor, Shield, Clock][i] ?? Shield;
        return { ...f, icon: <Icon className="h-6 w-6 text-primary" /> };
      })
    : getProductBenefits();
  const benefitList = hasOwnTexts ? own.benefits : product.features;
  const specifications = hasOwnTexts ? Object.fromEntries(own.specs) : product.specifications;
  const steps = hasOwnTexts
    ? own.steps
    : [1, 2, 3, 4, 5].map((n) => ({
        title: t(`product.installation.step${n}.title`),
        description: t(`product.installation.step${n}.description`),
      }));

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="hidden md:block bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-primary">
              {t("nav.home")}
            </Link>
            <span>/</span>
            <Link to="/products" className="hover:text-primary">
              {t("nav.products")}
            </Link>
            <span>/</span>
            <span className="text-mazboota-navy font-medium">
              {product.name}
            </span>
          </div>
        </div>
      </div>

      {/* Photo and buy box */}
      <section className="bg-white py-4 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-12 items-start">
          <div>
            <img
              src={product.images[selectedImage] ?? product.images[0]}
              fetchPriority="high"
              // once the first photo is in, fetch the rest so switching is instant
              onLoad={() => product.images.forEach((src) => { new Image().src = src; })}
              alt={product.name}
              className={`w-full max-w-md mx-auto rounded-2xl ${item.contain ? "h-80 sm:h-[28rem] lg:h-[34rem] object-contain bg-[#141519]" : "h-64 sm:h-96 lg:h-auto object-cover bg-gray-100"}`}
            />
            <div className="flex justify-center mt-3 gap-2">
              {product.images.length > 1 && product.images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  aria-label={`${t("product.photo")} ${index + 1}`}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? "border-primary" : "border-gray-200"
                  }`}
                >
                  <img decoding="async" src={thumbOf(image)} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className={`${outOfStock ? "bg-gray-500" : "bg-green-600"} text-white border-0`}>
                {outOfStock ? t("product.outOfStock") : t("product.inStock")}
              </Badge>
            </div>

            <h1 className="text-3xl lg:text-4xl font-bold text-mazboota-navy mb-1 leading-snug">
              {t(`product.shortNames.${productKey}`)}
            </h1>
            <p className="text-lg font-semibold text-primary mb-3">
              {t(`productCatalog.${productKey}.type`)}
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              {product.description}
            </p>

            {product.price == null ? (
              <p className="text-2xl font-bold text-mazboota-navy mb-4">{priceText}</p>
            ) : (
              <>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-3xl font-bold text-mazboota-navy">
                    {product.price} {currency}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-lg text-gray-500 line-through">
                        {product.originalPrice} {currency}
                      </span>
                      <Badge variant="destructive">
                        {t("product.save")}{" "}
                        <bdi>
                          {discountPercent(product)}%
                        </bdi>
                      </Badge>
                    </>
                  )}
                </div>
              </>
            )}

            <ul className="space-y-2 mb-5">
              {highlights.map(([Icon, label]) => (
                <li key={label} className="flex items-center gap-3 text-gray-700">
                  <Icon className="h-5 w-5 text-primary flex-shrink-0" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            <div ref={buyBoxRef}>
              {outOfStock ? (
                <Button asChild size="lg" className="w-full h-12 text-base bg-primary hover:bg-primary/90 text-white">
                  <a href={NOTIFY_URL} target="_blank" rel="noopener noreferrer">
                    {t("product.notifyMe")}
                  </a>
                </Button>
              ) : (
                <>
                  <label className="flex items-center gap-2 mb-3 text-gray-700">
                    {t("product.quantity")}
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value))}
                      className="border border-gray-300 rounded-md px-3 py-2 bg-white"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={handleBuyNow}
                      size="lg"
                      className="sm:flex-1 h-12 text-base bg-primary hover:bg-primary/90 text-white"
                    >
                      {t("product.buyNow")}
                    </Button>
                    <Button
                      onClick={handleAddToCart}
                      size="lg"
                      variant="outline"
                      className="sm:flex-1 h-12 text-base border-primary text-primary"
                    >
                      <ShoppingCart className="h-5 w-5" />
                      {t("product.addToCart")}
                    </Button>
                  </div>
                </>
              )}
            </div>

            {hasOwnTexts && (
              <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 leading-relaxed">
                {own.safetyNote}
              </div>
            )}
          </div>
        </div>
      </section>

      {showBuyBar && !outOfStock && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 shadow-lg px-4 py-3 flex items-center gap-4">
          <div>
            <div className="text-lg font-bold text-mazboota-navy">
              {product.price} {currency}
            </div>
          </div>
          <Button
            onClick={handleBuyNow}
            size="lg"
            className="flex-1 h-12 text-base bg-primary hover:bg-primary/90 text-white"
          >
            {t("product.buyNow")}
          </Button>
        </div>
      )}

      {/* Product Details Tabs */}
      <section className="py-10 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs dir={i18n.dir()} defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">
                {t("product.tabs.overview")}
              </TabsTrigger>
              <TabsTrigger value="specifications">
                {t("product.tabs.specifications")}
              </TabsTrigger>
              <TabsTrigger value="installation">
                {t("product.tabs.installation")}
              </TabsTrigger>
              <TabsTrigger value="reviews">
                {t("product.tabs.reviews")}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <h3
                    className={`text-2xl font-bold mb-6 text-mazboota-navy ${
                      isRTL ? "text-right" : "text-left"
                    }`}
                  >
                    {t("product.overview.benefits")}
                  </h3>

                  <div className="space-y-4">
                    {benefitList.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3
                    className={`text-2xl font-bold mb-6 text-mazboota-navy ${
                      isRTL ? "text-right" : "text-left"
                    }`}
                  >
                    {t("product.overview.keyFeatures")}
                  </h3>
                  <div className="space-y-6">
                    {benefits.map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-4"
                      >
                        <div className="flex-shrink-0">{benefit.icon}</div>
                        <div>
                          <h4
                            className="font-semibold text-mazboota-navy mb-1"
                            dir={i18n.language === "ar" ? "rtl" : "ltr"}
                          >
                            {benefit.title}
                          </h4>

                          <p
                            className="text-gray-600"
                            dir={i18n.language === "ar" ? "rtl" : "ltr"}
                          >
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-mazboota-navy mb-4">
                      {t("product.specifications.title")}
                    </h3>
                    <div className="space-y-3">
                      {Object.entries(specifications).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex justify-between py-2 border-b border-gray-100"
                          >
                            <span className="font-medium text-gray-700">
                              {key}:
                            </span>
                            <span className="text-gray-900">{value}</span>
                          </div>
                        ),
                      )}
                    </div>
                  </CardContent>
                </Card>

                                {!item.noWarranty && (
                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                      <h4 className="font-bold text-mazboota-navy mb-2">
                        {t("product.warranty")}
                      </h4>
                      <p className="text-gray-600">
                        {t("product.warrantyText")}
                      </p>
                    </CardContent>
                  </Card>
                </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="installation" className="mt-8">
              <div dir={i18n.language === "ar" ? "rtl" : "ltr"}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-2xl font-bold text-mazboota-navy mb-6">
                      {t("product.installation.title")}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {hasOwnTexts ? own.installSubtitle : t("product.installation.subtitle")}
                    </p>
                    <div className="space-y-6">
                      {steps.map((step, index) => (
                        <div key={step.title} className="flex items-start gap-4">
                          <div className="w-8 h-8 flex-shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-semibold text-mazboota-navy mb-1">
                              {step.title}
                            </h4>
                            <p className="text-gray-600">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {!hasOwnTexts && (
                    <div>
                      <img
                        loading="lazy" decoding="async" src={installationDiagram}
                        alt="Installation Diagram"
                        className="w-full rounded-lg shadow-lg"
                      />
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-8">
              <div className="space-y-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-mazboota-navy mb-4">
                    {t("product.reviews.title")}
                  </div>
                  <div className="text-gray-600">
                    {t("product.reviews.comingSoon")}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <a
                    href="https://www.facebook.com/mazbootaPage"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                      <CardContent className="p-6 text-center">
                        <h4 className="font-semibold text-mazboota-navy mb-2">
                          {t("product.reviews.shareExperience.title")}
                        </h4>
                        <p className="text-gray-600">
                          {t("product.reviews.shareExperience.description")}
                        </p>
                      </CardContent>
                    </Card>
                  </a>

                  <a
                    href="https://www.facebook.com/mazbootaPage"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                      <CardContent className="p-6 text-center">
                        <h4 className="font-semibold text-mazboota-navy mb-2">
                          {t("product.reviews.joinCommunity.title")}
                        </h4>
                        <p className="text-gray-600">
                          {t("product.reviews.joinCommunity.description")}
                        </p>
                      </CardContent>
                    </Card>
                  </a>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Video Section */}
      {/* <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-mazboota-navy text-center mb-12">
            {t("product.videos.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.videos.map((video, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative">
                  <img
                    loading="lazy" decoding="async" src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90"
                    >
                      <Play className="h-6 w-6 mr-2" />
                      {t("product.videos.playVideo")}
                    </Button>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-mazboota-navy">
                    {video.title}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            {hasOwnTexts ? own.ctaTitle : t("product.cta.title")}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {hasOwnTexts ? own.ctaSubtitle : t("product.cta.subtitle")}
          </p>
          {isOutOfStock(id) ? (
            <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
              <a href={NOTIFY_URL} target="_blank" rel="noopener noreferrer">
                {t("product.notifyMe")}
              </a>
            </Button>
          ) : (
            <Button
              onClick={handleAddToCart}
              size="lg"
              className="bg-white text-primary hover:bg-gray-100"
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              {t("product.cta.orderNow")} - {product.price}{" "}
              {i18n.language === "ar" ? "ج.م" : "EGP"}
            </Button>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetailPage;
