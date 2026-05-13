import React, { useState } from "react";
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
  Award,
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
// import mazbootaThermoX from "../assets/mainThermoX.png";
import mazbootaThermoX3 from "../assets/mainThermoX3.png";
import mazbootaThermoX4 from "../assets/mainThermoX4.png";
import mazbootaThermoX5 from "../assets/mainThermoX5.png";
import mazbootaThermoX6 from "../assets/mazbootaThermoXProduct.png";

import installationDiagram from "../assets/installation-diagram.jpg";

const ProductDetailPage = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Get product data from translations based on ID
  // In a real app, you would map the ID to the correct product key
  const productKeyMap = {
    1: "smartThermometerPro",
    2: "smartThermoB",
  };
  const productKey = productKeyMap[parseInt(id) || 1] || "smartThermometerPro";

  // Product specifications mappings for different products
  const priceValueMap = {
    1: 975,
    2: 450,
  };
  const ratingsMap = {
    1: { rating: 4.9, reviews: 127 },
    2: { rating: 4.8, reviews: 64 },
  };

  // Product data now comes from i18n translations
  const product = {
    id: parseInt(id) || 1,
    name: t(`productCatalog.${productKey}.name`),
    price: t(`productCatalog.${productKey}.price`),
    image: mazbootaThermoX6, // ✅ thumbnail for cart
    priceValue: priceValueMap[parseInt(id) || 1],
    originalPrice: t(`productCatalog.${productKey}.originalPrice`),
    rating: ratingsMap[parseInt(id) || 1].rating,
    reviews: ratingsMap[parseInt(id) || 1].reviews,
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
        parseInt(id) === 2 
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

    images: [
      mazbootaThermoX6,

      mazbootaThermoX4,
      mazbootaThermoX5,
      installationDiagram,
    ],
    videos: [
      {
        title: "Product Overview",
        thumbnail: mazbootaThermoX6,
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
        position: "bottom-right",
        style: {
          background: "#0284c7",
          border: "1px solid #0369a1",
          color: "#fff",
        },
      },
    );
  };

  // Dynamic benefits based on product ID
  const getProductBenefits = () => {
    const productId = parseInt(id) || 1;
    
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
    if (productId === 2) {
      // Thermo-B: Battery powered
      return [
        {
          icon: <Zap className="h-6 w-6 text-primary" />,
          title: "9V Battery Powered",
          description:
            "Reliable 9V battery power for stable and dependable operation with low power consumption and extended runtime.",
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

  const benefits = getProductBenefits();

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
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

      {/* Hero Section */}
      <section className="relative py-12 bg-gradient-to-br from-mazboota-navy to-primary">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center text-white hover:text-primary mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t("product.backToProducts")}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
                <div className="flex justify-center mt-4 space-x-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                        selectedImage === index
                          ? "border-primary"
                          : "border-white/30"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`View ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-white"
            >
              <div className="flex items-center space-x-2 mb-4">
                {product.inStock && (
                  <Badge className={`${parseInt(id) === 2 ? "bg-gray-500" : "bg-green-500"} text-white border-0`}>
                    {parseInt(id) === 2 ? t("product.comingSoon") : t("product.inStock")}
                  </Badge>
                )}
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                {product.name}
              </h1>

              <p className="text-xl mb-6 text-gray-200 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center space-x-4 mb-8">
                <span className="text-4xl font-bold text-primary">
                  {product.price} {i18n.language === "ar" ? "ج.م" : "EGP"}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-2xl text-gray-800 line-through">
                      {product.originalPrice}{" "}
                      {i18n.language === "ar" ? "ج.م" : "EGP"}
                    </span>
                    <Badge variant="destructive">
                      {t("product.save")}{" "}
                      {Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100,
                      )}
                      %
                    </Badge>
                  </>
                )}
              </div>

              <div className="flex items-center space-x-4 mb-8">
                <div className="flex items-center space-x-2">
                  <label className="text-white">{t("product.quantity")}</label>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="bg-white/10 border border-white/30 rounded px-3 py-2 text-white"
                  >
                    {[1, 2, 3, 4, 5].map((num) => (
                      <option key={num} value={num} className="text-black">
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white flex-1"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {t("product.addToCart")}
                </Button>
                <Button
                  onClick={() => {
                    handleAddToCart();
                    navigate("/checkout");
                  }}
                  variant="outline"
                  size="lg"
                  className="border-[#27aae1] text-[#27aae1] hover:bg-[#27aae1] hover:text-white flex-1"
                >
                  {t("product.buyNow")}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="overview" className="w-full">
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
                    {product.features.map((feature, index) => (
                      <div
                        key={index}
                        className={`flex items-center ${
                          i18n.language === "ar"
                            ? "flex-row-reverse space-x-reverse space-x-3"
                            : "space-x-3"
                        }`}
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
                        className={`flex items-start ${
                          i18n.language === "ar"
                            ? "flex-row-reverse space-x-reverse space-x-4"
                            : "space-x-4"
                        }`}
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
                      {Object.entries(product.specifications).map(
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

                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                      <h4 className="font-bold text-mazboota-navy mb-2">
                        Certified Quality
                      </h4>
                      {/* <p className="text-gray-600">
                        NSF, UL Listed, and FCC approved for safety and
                        reliability.
                      </p> */}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6 text-center">
                      <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                      <h4 className="font-bold text-mazboota-navy mb-2">
                        1-Year Warranty
                      </h4>
                      <p className="text-gray-600">
                        Comprehensive warranty coverage for peace of mind.
                      </p>
                    </CardContent>
                  </Card>
                </div>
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
                      {t("product.installation.subtitle")}
                    </p>
                    <div className="space-y-6">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <div key={step} className="flex items-start">
                          <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold ltr:mr-4 rtl:ml-6">
                            {step}
                          </div>
                          <div>
                            <h4 className="font-semibold text-mazboota-navy mb-1">
                              {t(`product.installation.step${step}.title`)}
                            </h4>
                            <p className="text-gray-600">
                              {t(
                                `product.installation.step${step}.description`,
                              )}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <img
                      src={installationDiagram}
                      alt="Installation Diagram"
                      className="w-full rounded-lg shadow-lg"
                    />
                  </div>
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
                    src={video.thumbnail}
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
            {t("product.cta.title")}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t("product.cta.subtitle")}
          </p>
          <Button
            onClick={handleAddToCart}
            size="lg"
            className="bg-white text-primary hover:bg-gray-100"
          >
            <ShoppingCart className="h-5 w-5 mr-2" />
            {t("product.cta.orderNow")} - {product.price}{" "}
            {i18n.language === "ar" ? "ج.م" : "EGP"}
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ProductDetailPage;
