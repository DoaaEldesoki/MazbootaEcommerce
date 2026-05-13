import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, CreditCard, Truck, Shield, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';

const CheckoutPage = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { items, getTotalItems, getTotalPrice, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  
  // Replace this with your Google Apps Script Web App URL
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbydlu3SZ5x7S_COVa11uE9LGQ286n_0Rhi6zazxz9Har_nopJekdfULp3o-S2QmqLhGkg/exec';
  
  // Egyptian Governorates and their major cities
  const egyptianLocations = {
    'Cairo': {
      nameAr: 'القاهرة',
      cities: ['Cairo', 'New Cairo', 'Heliopolis', 'Maadi', 'Nasr City', 'Zamalek', 'Downtown Cairo', 'Shubra', 'Helwan', 'Mokattam']
    },
    'Alexandria': {
      nameAr: 'الإسكندرية',
      cities: ['Alexandria', 'Borg El Arab', 'Agami', 'Montaza', 'Sidi Gaber', 'Smouha', 'Stanley', 'Gleem', 'Shatby', 'Raml Station']
    },
    'Giza': {
      nameAr: 'الجيزة',
      cities: ['Giza', '6th of October City', 'Sheikh Zayed', 'Dokki', 'Mohandessin', 'Agouza', 'Haram', 'Faisal', 'Imbaba', 'Bulaq al-Dakrur']
    },
    'Qalyubia': {
      nameAr: 'القليوبية',
      cities: ['Banha', 'Shubra El Kheima', 'Qalyub', 'Khanka', 'Kafr Shukr', 'Tukh', 'Qaha', 'Shibin al-Qanater', 'Obour City', 'Khosous']
    },
    'Port Said': {
      nameAr: 'بورسعيد',
      cities: ['Port Said', 'Port Fouad', 'Al Arab', 'Al Manakh', 'Al Sharq', 'Al Zohour', 'Al Ganoub', 'Al Dawahy', 'Al Sabah', 'Al Gomhoreya']
    },
    'Suez': {
      nameAr: 'السويس',
      cities: ['Suez', 'Ain Sokhna', 'Ataqah', 'Faisal', 'Al Ganayen', 'Al Salam', 'Al Arbaeen', 'Suez Al Gadida', 'Al Malaha', 'Al Zeitoun']
    },
    'Luxor': {
      nameAr: 'الأقصر',
      cities: ['Luxor', 'Esna', 'Armant', 'Al Qurna', 'Al Bayadiyah', 'Al Tod', 'Al Zeiniya', 'Karnak', 'West Bank', 'East Bank']
    },
    'Dakahlia': {
      nameAr: 'الدقهلية',
      cities: ['Mansoura', 'Talkha', 'Dekernes', 'Aga', 'Minyat an Nasr', 'Sinbillawain', 'Al Kurdi', 'Bani Ubaid', 'Al Manzala', 'Matariya']
    },
    'Gharbia': {
      nameAr: 'الغربية',
      cities: ['Tanta', 'El Mahalla El Kubra', 'Kafr El Zayat', 'Zifta', 'Samannud', 'Qutour', 'Bassioun', 'Al Santa', 'Kafr El Sheikh Salam', 'Shubrakhit']
    },
    'Asyut': {
      nameAr: 'أسيوط',
      cities: ['Asyut', 'Dayrut', 'Qusiya', 'Manfalut', 'Abnoub', 'Al Fath', 'Sahel Selim', 'Al Badari', 'Sidfa', 'Al Ghanayem']
    },
    'Ismailia': {
      nameAr: 'الإسماعيلية',
      cities: ['Ismailia', 'Fayed', 'Qantara Sharq', 'Qantara Gharb', 'Abu Suwir', 'Kasaseen', 'Nefesha', 'Serapeum', 'Tal al-Kabir', 'Al Mahsama']
    },
    'Fayyum': {
      nameAr: 'الفيوم',
      cities: ['Fayyum', 'Tamiya', 'Snuris', 'Itsa', 'Yusuf al-Siddiq', 'Ibshaway', 'Al Azab', 'Qasr Rashwan', 'Manshaat Abdullah', 'Fidimin']
    },
    'Sharqia': {
      nameAr: 'الشرقية',
      cities: ['Zagazig', 'Bilbays', '10th of Ramadan City', 'Minya al-Qamh', 'Abu Hammad', 'Al Qurayn', 'Kafr Saqr', 'Awlad Saqr', 'Diyarb Najm', 'Mashtul as-Suq']
    },
    'Aswan': {
      nameAr: 'أسوان',
      cities: ['Aswan', 'Kom Ombo', 'Edfu', 'Daraw', 'Nasr al-Nuba', 'Abu Simbel', 'Kalabsha', 'Elephantine', 'Philae', 'Al Shellal']
    },
    'Damietta': {
      nameAr: 'دمياط',
      cities: ['Damietta', 'New Damietta', 'Kafr Saad', 'Faraskur', 'Al Zarqa', 'Al Rawda', 'Kafr al-Batikh', 'Azbet al-Burg', 'Mit Abou Ghalib', 'Kafr al-Sheikh']
    },
    'Beheira': {
      nameAr: 'البحيرة',
      cities: ['Damanhur', 'Kafr El Dawwar', 'Rashid', 'Edko', 'Abu al-Matamir', 'Delengat', 'Mahmudiyah', 'Rahmaniyah', 'Badr', 'Wadi al-Natrun']
    },
    'Minya': {
      nameAr: 'المنيا',
      cities: ['Minya', 'Mallawi', 'Bani Mazar', 'Matay', 'Samalut', 'Abu Qurqas', 'Derr Mawas', 'Maghagha', 'Al Adwa', 'Al Idwa']
    },
    'Beni Suef': {
      nameAr: 'بني سويف',
      cities: ['Beni Suef', 'Al Wasta', 'Naser', 'Ihnasya', 'Fashn', 'Sumusta al-Waqf', 'Al Lahun', 'Maydum', 'Herakleopolis', 'Deshasha']
    },
    'Qena': {
      nameAr: 'قنا',
      cities: ['Qena', 'Nag Hammadi', 'Qus', 'Dishna', 'Abu Tesht', 'Farshut', 'Naqada', 'Al Waqf', 'Dendera', 'Al Balyana']
    },
    'Sohag': {
      nameAr: 'سوهاج',
      cities: ['Sohag', 'Akhmim', 'Girga', 'Al Balyana', 'Al Maraghah', 'Al Monshah', 'Dar al-Salam', 'Juhaynah', 'Sakultah', 'Tahta']
    },
    'Red Sea': {
      nameAr: 'البحر الأحمر',
      cities: ['Hurghada', 'Safaga', 'Quseer', 'Marsa Alam', 'Shalatin', 'Halaib', 'Ras Ghareb', 'El Gouna', 'Soma Bay', 'Makadi Bay']
    },
    'Monufia': {
      nameAr: 'المنوفية',
      cities: ['Shibin El Kom', 'Menouf', 'Ashmoun', 'Al Bagour', 'Quwaysna', 'Berket El Sabaa', 'Tala', 'Al Shohada', 'Sadat City', 'Zawyet Razin']
    },
    'Kafr El Sheikh': {
      nameAr: 'كفر الشيخ',
      cities: ['Kafr El Sheikh', 'Desouk', 'Fuwwah', 'Metoubes', 'Qallin', 'Sidi Salim', 'Hamoul', 'Baltim', 'Al Riad', 'Burullus']
    },
    'North Sinai': {
      nameAr: 'شمال سيناء',
      cities: ['Arish', 'Sheikh Zuweid', 'Rafah', 'Bir al-Abd', 'Al Hasana', 'Rummanah', 'Nakhl', 'Al Qantarah', 'Baloza', 'Al Kharruba']
    },
    'South Sinai': {
      nameAr: 'جنوب سيناء',
      cities: ['Sharm El Sheikh', 'Dahab', 'Nuweiba', 'Taba', 'Saint Catherine', 'Ras Sidr', 'Abu Rudeis', 'Abu Zenima', 'Tor', 'Al Milga']
    },
    'Matrouh': {
      nameAr: 'مطروح',
      cities: ['Marsa Matruh', 'Al Alamein', 'Dabaa', 'Al Hamam', 'Sidi Barrani', 'Salloum', 'Siwa', 'Barani', 'Al Negila', 'Zawyet Umm el Rakham']
    },
    'New Valley': {
      nameAr: 'الوادي الجديد',
      cities: ['Kharga', 'Dakhla', 'Farafra', 'Baris', 'Balat', 'Mut', 'Al Qasr', 'Bashendi', 'Tenida', 'Paris']
    }
  };

  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Shipping Address
    address: '',
    governorate: '',
    city: '',
    zipCode: '',
    
    // Additional Information
    specialInstructions: '',
    newsletter: false
  });

  const [availableCities, setAvailableCities] = useState([]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSelectChange = (name, value) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Update available cities when governorate changes
    if (name === 'governorate') {
      setAvailableCities(egyptianLocations[value]?.cities || []);
      setFormData(prev => ({
        ...prev,
        city: '' // Reset city when governorate changes
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Prepare order data matching the Google Apps Script expectations
    const orderData = {
      orderId: `ORD-${Date.now()}`,
      language: i18n.language === 'ar' ? 'Arabic' : 'English',
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      governorate: formData.governorate,
      city: formData.city,
      zip: formData.zipCode || '',
      instructions: formData.specialInstructions,
      newsletter: formData.newsletter,
      items: items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.priceValue || item.price
      })),
      subtotal: getTotalPrice(),
      deliveryFee: 100,
      total: getTotalPrice()
    };

    try {
      console.log('Sending order to Google Sheets:', orderData);
      
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
        mode: 'no-cors'
      });

      console.log('Order sent successfully');
      
      // Save to localStorage as backup
      const existingOrders = JSON.parse(localStorage.getItem('mazboota_orders') || '[]');
      existingOrders.push({
        ...orderData,
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem('mazboota_orders', JSON.stringify(existingOrders));
      
      setOrderSubmitted(true);
      clearCart();
      
      setTimeout(() => {
        navigate('/');
      }, 10000);

    } catch (error) {
      console.error('Error submitting order:', error);
      
      // Save to localStorage even if there's an error
      const existingOrders = JSON.parse(localStorage.getItem('mazboota_orders') || '[]');
      existingOrders.push({
        ...orderData,
        submittedAt: new Date().toISOString(),
        error: error.message
      });
      localStorage.setItem('mazboota_orders', JSON.stringify(existingOrders));
      
      setOrderSubmitted(true);
      clearCart();
      
      setTimeout(() => {
        navigate('/');
      }, 10000);
    }

    setIsSubmitting(false);
  };

  if (items.length === 0 && !orderSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-mazboota-navy mb-4">{t('cart.empty.title')}</h1>
            <p className="text-xl text-gray-600 mb-8">
              {t('cart.empty.subtitle')}
            </p>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/products">{t('cart.empty.continueShopping')}</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (orderSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="bg-white rounded-2xl p-12 shadow-xl max-w-md mx-auto">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-mazboota-navy mb-4">{t('checkout.orderSuccess')}</h1>
            <p className="text-gray-600 mb-6">
              {t('checkout.orderSuccessMessage')}
            </p>
        
            <div className="text-sm text-gray-500">
              {t('checkout.redirecting')}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link to="/cart" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className={`h-4 w-4 ${i18n.language === 'ar' ? 'ml-2 rotate-180' : 'mr-2'}`} />
            {t('checkout.backToCart')}
          </Link>
          <h1 className="text-4xl font-bold text-mazboota-navy">{t('checkout.title')}</h1>
          <p className="text-gray-600 mt-2">{t('checkout.subtitle')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Payment Notice */}
        <div className="mb-8 bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-bold text-mazboota-navy mb-3">{t('checkout.secureCheckout')}</h3>
          <div className="space-y-2">
            <p className="text-base text-gray-700">{t('checkout.noPayment')}</p>
            <p className="text-base text-gray-700">{t('checkout.contactPayment')}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className={`h-5 w-5 text-primary ${i18n.language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {t('checkout.personalInfo')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">{t('checkout.firstName')} *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">{t('checkout.lastName')} *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">{t('checkout.email')} *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                      dir="ltr"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">{t('checkout.phone')} *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                      dir="ltr"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Truck className={`h-5 w-5 text-primary ${i18n.language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                    {t('checkout.shippingAddress')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="address">{t('checkout.streetAddress')} *</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                      dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="governorate">{t('checkout.governorate')} *</Label>
                      <Select value={formData.governorate} onValueChange={(value) => handleSelectChange('governorate', value)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder={t('checkout.selectGovernorate')} />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.keys(egyptianLocations).map((gov) => (
                            <SelectItem key={gov} value={gov}>
                              {i18n.language === 'ar' ? egyptianLocations[gov].nameAr : gov}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="city">{t('checkout.city')} *</Label>
                      <Select 
                        value={formData.city} 
                        onValueChange={(value) => handleSelectChange('city', value)}
                        disabled={!formData.governorate}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder={formData.governorate ? t('checkout.selectCity') : t('checkout.selectGovernorateFirst')} />
                        </SelectTrigger>
                        <SelectContent>
                          {availableCities.map((city) => (
                            <SelectItem key={city} value={city}>
                              {city}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      {/* <Label htmlFor="zipCode">{t('checkout.zipCode')} *</Label> */}
                      {/* <Input
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                        dir="ltr"
                      /> */}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Information */}
              <Card>
                <CardHeader>
                  <CardTitle>{t('checkout.additionalInfo')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="specialInstructions">{t('checkout.specialInstructions')} ({t('common.optional')})</Label>
                    <Textarea
                      id="specialInstructions"
                      name="specialInstructions"
                      value={formData.specialInstructions}
                      onChange={handleInputChange}
                      placeholder={t('checkout.specialInstructionsPlaceholder')}
                      className="mt-1"
                      dir={i18n.language === 'ar' ? 'rtl' : 'ltr'}
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="newsletter"
                      name="newsletter"
                      checked={formData.newsletter}
                      onCheckedChange={(checked) => handleSelectChange('newsletter', checked)}
                    />
                    <Label htmlFor="newsletter" className="text-sm">
                      {t('checkout.newsletter')}
                    </Label>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4">
                <CardHeader>
                  <CardTitle>{t('checkout.orderSummary')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Order Items */}
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{item.name}</h4>
                          <p className="text-xs text-gray-600">{t('checkout.qty')} {item.quantity}</p>
                        </div>
                        <span className="font-semibold">{(() => {
                          const numPrice = item.priceValue || (typeof item.price === 'number' ? item.price : parseInt(item.price) || 0);
                          const total = (numPrice * item.quantity).toFixed(2);
                          return i18n.language === 'ar' ? `${total} ج.م` : `${total} EGP`;
                        })()}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span>{t('checkout.subtotal')} ({getTotalItems()} {getTotalItems() === 1 ? t('cart.item') : t('cart.items')})</span>
                      <span className="font-semibold">{i18n.language === 'ar' ? `${getTotalPrice().toFixed(2)} ج.م` : `${getTotalPrice().toFixed(2)} EGP`}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      {/* <span>{t('checkout.shipping')}</span> */}
                      {/* <span className="font-semibold text-green-600">{t('checkout.free')}</span> */}
                    </div>
                    
                    <div className="flex justify-between">
                      <span>{t('checkout.tax')}</span>
                      <span className="font-semibold">{i18n.language === 'ar' ? `${(100).toFixed(2)} ج.م` : `${(100).toFixed(2)} EGP`}</span>
                    </div>
                    
                    <div className="border-t pt-2">
                      <div className="flex justify-between text-lg font-bold">
                        <span>{t('checkout.total')}</span>
                        <span className="text-mazboota-navy">
                          {i18n.language === 'ar' ? `${(getTotalPrice() + 100).toFixed(2)} ج.م` : `${(getTotalPrice() + 100).toFixed(2)} EGP`}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? t('checkout.processing') : t('checkout.placeOrder')}
                    </Button>
                  </div>
                  
                  <div className="text-center text-xs text-gray-600 space-y-1">
                    <div className="flex items-center justify-center space-x-1">
                      {/* <Shield className="h-3 w-3" /> */}
                      {/* <span>{t('checkout.secureCheckout')}</span> */}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;

