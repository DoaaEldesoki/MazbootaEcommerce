/**
 * Mazboota: sends the customer a receipt by email and a confirmation on
 * WhatsApp. Paste this as a second file in the Apps Script project that
 * already receives the orders, then call sendConfirmations() from doPost.
 * Setup steps are in README.md next to this file.
 */

var STORE_NAME = 'Mazboota';
// Check the current version in the Meta developer dashboard
var WHATSAPP_API_VERSION = 'v25.0';
// The approved template in WhatsApp Manager (Arabic, Utility, 3 variables + 2 quick-reply buttons)
var WHATSAPP_TEMPLATE = 'mazboota_order_confirm';
var WHATSAPP_TEMPLATE_LANG = 'ar_EG';
// Phone Number ID of the Mazboota number (not a secret). Can be overridden by the WHATSAPP_PHONE_ID script property.
var WHATSAPP_PHONE_ID = '1010045452183307';

function sendConfirmations(order) {
  if (!order || !order.orderId) return;

  // A retry of the same order must not send the messages twice
  var cache = CacheService.getScriptCache();
  var orderKey = 'order-' + order.orderId;
  if (cache.get(orderKey)) { console.log('Skipped: order already handled ' + order.orderId); return; }
  cache.put(orderKey, '1', 21600);

  // The order address is public: do not let it be used to flood one person
  var personKey = 'person-' + order.phone;
  var count = Number(cache.get(personKey) || 0);
  if (count >= 3) { console.log('Skipped: 3 messages already sent to this phone in the last hour'); return; }
  cache.put(personKey, String(count + 1), 3600);

  // A failed message must never lose the order
  try { sendReceiptEmail_(order); } catch (error) { console.error('Email: ' + error); }
  try { sendWhatsApp_(order); } catch (error) { console.error('WhatsApp: ' + error); }
}

function escapeHtml_(value) {
  return String(value == null ? '' : value).slice(0, 200)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function sendReceiptEmail_(order) {
  if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(order.email || '')) return;

  var ar = order.language === 'Arabic';
  var money = function (n) { return Number(n) + (ar ? ' ج.م' : ' EGP'); };
  var rows = (order.items || []).slice(0, 20).map(function (item) {
    return '<tr><td style="padding:6px 0">' + escapeHtml_(item.name) + ' × ' + Number(item.quantity) +
      '</td><td style="padding:6px 12px">' + money(item.price * item.quantity) + '</td></tr>';
  }).join('');

  var html =
    '<div dir="' + (ar ? 'rtl' : 'ltr') + '" style="font-family:Arial,sans-serif;color:#1e293b;max-width:520px">' +
    '<h2>' + (ar ? 'طلبك اتأكد ✅' : 'Your order is confirmed ✅') + '</h2>' +
    '<p>' + (ar ? 'أهلًا ' : 'Hello ') + escapeHtml_(order.firstName) + '</p>' +
    '<p>' + (ar ? 'رقم الطلب: ' : 'Order number: ') + '<b>' + escapeHtml_(order.orderId) + '</b></p>' +
    '<table style="border-collapse:collapse">' + rows +
    '<tr><td style="padding:6px 0;border-top:1px solid #ddd">' + (ar ? 'التوصيل' : 'Delivery') +
    '</td><td style="padding:6px 12px;border-top:1px solid #ddd">' + money(order.deliveryFee) + '</td></tr>' +
    '<tr><td style="padding:6px 0"><b>' + (ar ? 'الإجمالي' : 'Total') +
    '</b></td><td style="padding:6px 12px"><b>' + money(order.total) + '</b></td></tr></table>' +
    '<p>' + (ar ? 'طريقة الدفع: كاش عند الاستلام' : 'Payment: cash on delivery') + '</p>' +
    '<p>' + (ar ? 'العنوان: ' : 'Address: ') +
    escapeHtml_(order.address) + '، ' + escapeHtml_(order.city) + '، ' + escapeHtml_(order.governorate) + '</p>' +
    '</div>';

  MailApp.sendEmail({
    to: order.email,
    subject: (ar ? 'تأكيد طلبك من ' : 'Your order from ') + STORE_NAME + ' - ' + String(order.orderId).slice(0, 40),
    htmlBody: html,
    name: STORE_NAME
  });
}

function sendWhatsApp_(order) {
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty('WHATSAPP_TOKEN');
  var phoneId = props.getProperty('WHATSAPP_PHONE_ID') || WHATSAPP_PHONE_ID;
  if (!token || !phoneId) { console.log('WhatsApp skipped: WHATSAPP_TOKEN is not set'); return; }
  if (!/^01[0125]\d{8}$/.test(order.phone || '')) { console.log('WhatsApp skipped: phone must be 01xxxxxxxxx, got: ' + order.phone); return; }

  var ar = order.language === 'Arabic';
  var text = function (value) { return { type: 'text', text: String(value).replace(/[\n\t]+/g, ' ').slice(0, 60) }; };

  var response = UrlFetchApp.fetch(
    'https://graph.facebook.com/' + WHATSAPP_API_VERSION + '/' + phoneId + '/messages',
    {
      method: 'post',
      contentType: 'application/json',
      headers: { Authorization: 'Bearer ' + token },
      muteHttpExceptions: true,
      payload: JSON.stringify({
        messaging_product: 'whatsapp',
        to: '2' + order.phone,
        type: 'template',
        template: {
          name: WHATSAPP_TEMPLATE,
          language: { code: WHATSAPP_TEMPLATE_LANG },
          components: [{
            type: 'body',
            parameters: [
              text(order.firstName),
              text(order.orderId),
              text(Number(order.total))
            ]
          }]
        }
      })
    }
  );
  if (response.getResponseCode() >= 300) console.error('WhatsApp: ' + response.getContentText());
  else console.log('WhatsApp accepted by Meta: ' + response.getContentText());
}

/** Run this once from the editor to grant permissions and see a sample. */
function testConfirmations() {
  var order = {
    orderId: 'TEST-' + Date.now(),
    language: 'Arabic',
    firstName: 'تجربة',
    email: 'PUT-YOUR-EMAIL-HERE',
    phone: 'PUT-YOUR-MOBILE-HERE',
    address: 'شارع التجربة', city: 'مدينة نصر', governorate: 'Cairo',
    items: [{ name: 'Gas Guard One', quantity: 1, price: 1500 }],
    deliveryFee: 100,
    total: 1600
  };
  sendConfirmations(order);
}
