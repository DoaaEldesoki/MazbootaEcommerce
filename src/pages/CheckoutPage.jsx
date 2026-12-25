import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, CheckCircle, Banknote } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { DELIVERY_FEE, NOTIFY_URL, CONFIRMATIONS } from '../data/store';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbydlu3SZ5x7S_COVa11uE9LGQ286n_0Rhi6zazxz9Har_nopJekdfULp3o-S2QmqLhGkg/exec';

// [value sent with the order, Arabic name]
const GOVERNORATES = [
  ['Cairo', 'القاهرة'],
  ['Alexandria', 'الإسكندرية'],
  ['Giza', 'الجيزة'],
  ['Qalyubia', 'القليوبية'],
  ['Port Said', 'بورسعيد'],
  ['Suez', 'السويس'],
  ['Luxor', 'الأقصر'],
  ['Dakahlia', 'الدقهلية'],
  ['Gharbia', 'الغربية'],
  ['Asyut', 'أسيوط'],
  ['Ismailia', 'الإسماعيلية'],
  ['Fayyum', 'الفيوم'],
  ['Sharqia', 'الشرقية'],
  ['Aswan', 'أسوان'],
  ['Damietta', 'دمياط'],
  ['Beheira', 'البحيرة'],
  ['Minya', 'المنيا'],
  ['Beni Suef', 'بني سويف'],
  ['Qena', 'قنا'],
  ['Sohag', 'سوهاج'],
  ['Red Sea', 'البحر الأحمر'],
  ['Monufia', 'المنوفية'],
  ['Kafr El Sheikh', 'كفر الشيخ'],
  ['North Sinai', 'شمال سيناء'],
  ['South Sinai', 'جنوب سيناء'],
  ['Matrouh', 'مطروح'],
  ['New Valley', 'الوادي الجديد'],
];

// Accepts Arabic digits, spaces and +20, and returns the local 01xxxxxxxxx form
const normalizePhone = (value) =>
  value
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[\s\-()]/g, '')
    .replace(/^(\+20|0020)/, '0');
const isEgyptianMobile = (phone) => /^01[0125]\d{8}$/.test(phone);

const Field = ({ id, label, ...props }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <Input id={id} name={id} required className="mt-1 h-11" {...props} />
  </div>
);

const Step = ({ number, title, children }) => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center gap-3">
        <span className="w-7 h-7 rounded-full bg-primary text-white text-sm flex items-center justify-center">
          {number}
        </span>
        {title}
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">{children}</CardContent>
  </Card>
);

const CheckoutPage = () => {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const money = (amount) => `${amount} ${isAr ? 'ج.م' : 'EGP'}`;
  const { items, getTotalPrice, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  // Kept across retries so a repeated order can be recognised in the sheet
  const orderIdRef = useRef(`ORD-${Date.now()}`);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    governorate: '',
    city: '',
    specialInstructions: '',
  });

  useEffect(() => {
    if (placedOrder) window.scrollTo(0, 0);
  }, [placedOrder]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') setPhoneError(false);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const total = getTotalPrice() + DELIVERY_FEE;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const phone = normalizePhone(formData.phone);
    if (!isEgyptianMobile(phone)) {
      setPhoneError(true);
      document.getElementById('phone')?.focus();
      return;
    }
    setIsSubmitting(true);
    setSubmitFailed(false);

    // Field names match what the Google Apps Script already reads
    const orderData = {
      orderId: orderIdRef.current,
      language: isAr ? 'Arabic' : 'English',
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phone,
      address: formData.address.trim(),
      governorate: formData.governorate,
      city: formData.city.trim(),
      zip: '',
      instructions: formData.specialInstructions.trim(),
      newsletter: false,
      paymentMethod: 'Cash on Delivery',
      items: items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.priceValue || item.price,
      })),
      subtotal: getTotalPrice(),
      deliveryFee: DELIVERY_FEE,
      total,
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
        mode: 'no-cors',
      });

      // Save to localStorage as backup
      const existingOrders = JSON.parse(localStorage.getItem('mazboota_orders') || '[]');
      existingOrders.push({ ...orderData, submittedAt: new Date().toISOString() });
      localStorage.setItem('mazboota_orders', JSON.stringify(existingOrders));

      setPlacedOrder(orderData);
      clearCart();
    } catch (error) {
      // The order did not go out: keep the cart and the form so it can be retried
      console.error('Error submitting order:', error);
      setSubmitFailed(true);
    }

    setIsSubmitting(false);
  };

  const totalsRows = (subtotal) => (
    <div className="border-t pt-3 space-y-2">
      <div className="flex justify-between">
        <span>{t('checkout.subtotal')}</span>
        <span>{money(subtotal)}</span>
      </div>
      <div className="flex justify-between">
        <span>{t('checkout.tax')}</span>
        <span>{money(DELIVERY_FEE)}</span>
      </div>
      <div className="flex justify-between border-t pt-2 text-lg font-bold text-mazboota-navy">
        <span>{t('checkout.total')}</span>
        <span>{money(subtotal + DELIVERY_FEE)}</span>
      </div>
    </div>
  );

  const itemRows = (list) => (
    <div className="space-y-3">
      {list.map((item, index) => (
        <div key={index} className="flex justify-between gap-4">
          <span>
            {item.name} <bdi className="text-gray-500">× {item.quantity}</bdi>
          </span>
          <span className="font-semibold whitespace-nowrap">
            {money(Number(item.priceValue || item.price) * item.quantity)}
          </span>
        </div>
      ))}
    </div>
  );

  // Receipt shown after the order is sent
  if (placedOrder) {
    const { email, whatsapp } = CONFIRMATIONS;
    const notice = email && whatsapp ? 'sentBoth' : email ? 'sentEmail' : whatsapp ? 'sentWhatsapp' : 'willCall';
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-10" dir={i18n.dir()}>
        <Card className="max-w-lg mx-auto">
          <CardContent className="p-6 space-y-4">
            <div className="text-center">
              <CheckCircle className="h-14 w-14 text-green-600 mx-auto mb-3" />
              <h1 className="text-2xl font-bold text-mazboota-navy">{t('order.received')}</h1>
              <p className="text-gray-600 mt-2">
                {t(`order.${notice}`, { phone: placedOrder.phone, email: placedOrder.email })}
              </p>
              <p className="mt-3 text-sm text-gray-600">
                {t('order.number')}: <bdi className="font-semibold">{placedOrder.orderId}</bdi>
              </p>
            </div>
            <div className="border-t pt-4 space-y-3">
              {itemRows(placedOrder.items)}
              {totalsRows(placedOrder.subtotal)}
            </div>
            <div className="rounded-lg bg-blue-50 p-3 text-sm text-mazboota-navy">
              <p className="font-semibold">{t('order.payOnDelivery', { total: money(placedOrder.total) })}</p>
              <p className="mt-1">
                {placedOrder.firstName} {placedOrder.lastName} · <bdi>{placedOrder.phone}</bdi>
              </p>
              <p>
                {placedOrder.address}، {placedOrder.city}،{' '}
                {isAr
                  ? GOVERNORATES.find(([value]) => value === placedOrder.governorate)?.[1]
                  : placedOrder.governorate}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 print:hidden">
              <Button onClick={() => window.print()} variant="outline" size="lg" className="sm:flex-1">
                {t('order.saveReceipt')}
              </Button>
              <Button asChild size="lg" className="sm:flex-1 bg-primary hover:bg-primary/90 text-white">
                <Link to="/">{t('order.backHome')}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] bg-gray-50 px-4 py-20 text-center" dir={i18n.dir()}>
        <h1 className="text-3xl font-bold text-mazboota-navy mb-4">{t('cart.empty.title')}</h1>
        <p className="text-gray-600 mb-8">{t('cart.empty.subtitle')}</p>
        <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
          <Link to="/products">{t('cart.empty.continueShopping')}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir={i18n.dir()}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <Link to="/cart" className="inline-flex items-center gap-2 text-primary mb-3">
          <ArrowLeft className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} />
          {t('checkout.backToCart')}
        </Link>
        <h1 className="text-3xl font-bold text-mazboota-navy mb-6">{t('checkout.title')}</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-6">
            <Step number={1} title={t('order.yourDetails')}>
              <div className="grid grid-cols-2 gap-3">
                <Field id="firstName" label={t('checkout.firstName')} autoComplete="given-name" value={formData.firstName} onChange={handleInputChange} />
                <Field id="lastName" label={t('checkout.lastName')} autoComplete="family-name" value={formData.lastName} onChange={handleInputChange} />
              </div>
              <div>
                <Field id="phone" label={t('order.mobile')} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder="01012345678" aria-invalid={phoneError} value={formData.phone} onChange={handleInputChange} />
                {phoneError && (
                  <p role="alert" className="mt-1 text-sm text-red-600">{t('order.phoneError')}</p>
                )}
              </div>
              <Field id="email" label={t('checkout.email')} type="email" autoComplete="email" dir="ltr" value={formData.email} onChange={handleInputChange} />
            </Step>

            <Step number={2} title={t('order.address')}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="governorate">{t('checkout.governorate')}</Label>
                  <select
                    id="governorate"
                    name="governorate"
                    required
                    value={formData.governorate}
                    onChange={handleInputChange}
                    className="mt-1 w-full h-11 rounded-md border border-input bg-white px-3"
                  >
                    <option value="" disabled>{t('checkout.selectGovernorate')}</option>
                    {GOVERNORATES.map(([value, nameAr]) => (
                      <option key={value} value={value}>{isAr ? nameAr : value}</option>
                    ))}
                  </select>
                </div>
                <Field id="city" label={t('order.area')} autoComplete="address-level2" value={formData.city} onChange={handleInputChange} />
              </div>
              <Field id="address" label={t('order.street')} autoComplete="street-address" value={formData.address} onChange={handleInputChange} />
              <div>
                <Label htmlFor="specialInstructions">
                  {t('order.notes')} ({t('common.optional')})
                </Label>
                <Textarea id="specialInstructions" name="specialInstructions" value={formData.specialInstructions} onChange={handleInputChange} className="mt-1" />
              </div>
            </Step>

            <Step number={3} title={t('order.payment')}>
              <label className="flex items-center gap-3 rounded-lg border-2 border-primary bg-blue-50 p-4">
                <input type="radio" name="paymentMethod" value="cod" defaultChecked className="h-5 w-5 accent-primary" />
                <Banknote className="h-6 w-6 text-primary flex-shrink-0" />
                <span>
                  <span className="block font-semibold text-mazboota-navy">{t('order.cod')}</span>
                  <span className="block text-sm text-gray-600">{t('order.codHint')}</span>
                </span>
              </label>
            </Step>
          </div>

          <Card className="lg:sticky lg:top-4">
            <CardHeader>
              <CardTitle>{t('checkout.orderSummary')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {itemRows(items)}
              {totalsRows(getTotalPrice())}
              {submitFailed && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  <p>{t('checkout.orderFailed')}</p>
                  <a href={NOTIFY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                    {t('checkout.contactUs')}
                  </a>
                </div>
              )}
              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full h-12 text-base bg-primary hover:bg-primary/90 text-white">
                {isSubmitting ? t('checkout.processing') : `${t('checkout.placeOrder')} · ${money(total)}`}
              </Button>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
