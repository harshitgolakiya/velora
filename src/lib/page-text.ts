import "server-only";

import type { Metadata } from "next";
import { requestLocale } from "./cms";
import type { Locale } from "./i18n-shell";
import { localizedPath } from "./i18n-shell";
import { fillText, translateMessage, translateText, type TextValues, type UiText } from "./ui-text";

/** Arabic for text only used by server-rendered pages, kept out of the browser bundle. */
const arabic = {
  // Page titles and descriptions
  "Velora | Premium Activewear": "Velora | ملابس رياضية فاخرة",
  "Premium activewear for workouts, Pilates, yoga, tennis, active days, and everyday movement.": "ملابس رياضية فاخرة للتمارين والبيلاتس واليوغا والتنس والأيام النشطة والحركة اليومية.",
  Shop: "تسوق",
  "Shop Velora premium sports bras, leggings, jackets, tops, and active essentials in AED.": "تسوق من Velora حمالات الصدر الرياضية والليغنز والجاكيتات والتوبات وأساسيات الرياضة بالدرهم الإماراتي.",
  Search: "بحث",
  "Search products, categories, collections, colors, and materials.": "ابحث في المنتجات والفئات والمجموعات والألوان والخامات.",
  "Order Confirmed": "تم تأكيد الطلب",
  "Order Details": "تفاصيل الطلب",
  "Return or Exchange": "إرجاع أو استبدال",
  "Reset password": "إعادة تعيين كلمة المرور",
  "Verify email": "تأكيد البريد الإلكتروني",
  "Email preferences": "تفضيلات البريد الإلكتروني",
  "Track Order": "تتبع الطلب",

  // Information page names and labels
  Contact: "تواصل معنا",
  Shipping: "الشحن",
  Privacy: "الخصوصية",
  "Returns and Exchanges": "الإرجاع والاستبدال",
  "Terms and Conditions": "الشروط والأحكام",
  "Care Guide": "دليل العناية",
  "Size Guide": "دليل المقاسات",
  "Fabric Guide": "دليل الأقمشة",
  "The Story": "القصة",
  "Help centre": "مركز المساعدة",
  "Clear answers about ordering, delivery, fit, payments, returns, and product care.": "إجابات واضحة حول الطلب والتوصيل والقياس والدفع والإرجاع والعناية بالمنتجات.",
  "Current return policy": "سياسة الإرجاع الحالية",
  "Eligible requests use a {days}-day window after delivery.": "تُقبل الطلبات المؤهلة خلال {days} يوماً من التوصيل.",

  // Email preferences
  "Communication controls": "إعدادات التواصل",
  "Choose what reaches your inbox. Essential order, account, and service messages are not affected.": "اختر ما يصل إلى بريدك. لن تتأثر رسائل الطلبات والحساب والخدمة الأساسية.",

  // Page not found
  "This page is not available.": "هذه الصفحة غير متاحة.",
  "The link may have moved, or the product may no longer be published. Search the collection or return to the shop.": "ربما تغير الرابط أو لم يعد المنتج معروضاً. ابحث في المجموعة أو عد إلى المتجر.",
  "Shop all": "تسوق الكل",

  // Tracking page
  "Track your orders": "تتبع طلباتك",
  "Follow orders that are being prepared or are currently on the way.": "تابع الطلبات التي يجري تجهيزها أو التي في الطريق إليك.",
  "You have no orders currently in progress. You can still look up another order below.": "لا توجد لديك طلبات قيد التنفيذ حالياً. يمكنك البحث عن طلب آخر أدناه.",
  "Enter the order number and email used at checkout.": "أدخل رقم الطلب والبريد الإلكتروني المستخدم عند الشراء.",

  // Order confirmation
  "Order not verified yet": "لم يتم التحقق من الطلب بعد",
  "The confirmation link may be incomplete, or the payment provider may still be processing. This usually resolves within a minute.": "قد يكون رابط التأكيد غير مكتمل، أو أن مزود الدفع لا يزال يعالج العملية. يُحل ذلك عادةً خلال دقيقة.",
  "Track an order": "تتبع طلب",
  "Contact support": "تواصل مع الدعم",
  "Confirmation email sent": "رسالة التأكيد",
  "A summary of your order has been sent to {email}.": "أُرسل ملخص طلبك إلى {email}.",
  "Order is being prepared": "جارٍ تجهيز الطلب",
  "Our team will pick and pack your items within 1 business day.": "سيجهز فريقنا قطعك ويغلفها خلال يوم عمل واحد.",
  "Delivery to your door": "التوصيل إلى بابك",
  "Standard delivery timing is confirmed at checkout. Have cash ready on arrival.": "يُؤكد موعد التوصيل القياسي عند إتمام الطلب. يرجى تجهيز المبلغ نقداً عند الوصول.",
  "Share your feedback": "شاركنا رأيك",
  "After delivery, we'd love to hear what you think about your order.": "يسعدنا معرفة رأيك في طلبك بعد استلامه.",
  "A receipt and order summary have been sent to {email}.": "أُرسل الإيصال وملخص الطلب إلى {email}.",
  "Shipped with tracking": "الشحن مع التتبع",
  "You'll receive a tracking number by email as soon as your parcel ships.": "ستتلقى رقم التتبع عبر البريد الإلكتروني فور شحن طردك.",
  "After delivery, leave a review and help others discover Velora.": "بعد الاستلام، اترك تقييماً وساعد الآخرين على اكتشاف Velora.",
  "Order {number}": "الطلب {number}",
  "Payment confirmed!": "تم تأكيد الدفع!",
  "Order placed - pay on delivery": "تم تقديم الطلب - الدفع عند الاستلام",
  "Order received": "تم استلام الطلب",
  "Thank you for your order. A confirmation has been sent to {email}.": "شكراً لطلبك. أُرسل التأكيد إلى {email}.",
  "We'll collect {amount} in cash when your order arrives. Confirmation sent to {email}.": "سنحصّل {amount} نقداً عند وصول طلبك. أُرسل التأكيد إلى {email}.",
  "Payment is not configured in this environment. The order was created for checkout testing.": "الدفع غير مفعّل في هذه البيئة. أُنشئ الطلب لاختبار عملية الشراء.",
  "What happens next": "الخطوات التالية",
  "Order summary": "ملخص الطلب",
  "{count} items": "عدد القطع: {count}",
  Subtotal: "الإجمالي الفرعي",
  Discount: "الخصم",
  "Gift card": "بطاقة هدية",
  Free: "مجاني",
  Total: "الإجمالي",
  "Delivery address": "عنوان التوصيل",
  "Tracking number": "رقم التتبع",
  Track: "تتبع",
  "Need help with your order?": "هل تحتاج إلى مساعدة بشأن طلبك؟",
  "Our team is available 9 am-9 pm Gulf time, 7 days a week.": "فريقنا متاح من 9 صباحاً حتى 9 مساءً بتوقيت الخليج، طوال أيام الأسبوع.",
  "Contact us": "تواصل معنا",

  // Order details
  "Back to account": "العودة إلى الحساب",
  "Order details": "تفاصيل الطلب",
  Items: "القطع",
  "Status timeline": "مراحل الطلب",
  "Order note": "ملاحظة الطلب",
  "Refund history": "سجل استرداد المبالغ",
  "Refund arrival time depends on the original payment provider and issuing bank.": "يعتمد وقت وصول المبلغ المسترد على مزود الدفع الأصلي والبنك المُصدر.",
  Summary: "الملخص",
  "Net total": "الإجمالي الصافي",
  "Download invoice": "تنزيل الفاتورة",
  "Reorder available items": "إعادة طلب القطع المتاحة",
  "View return request": "عرض طلب الإرجاع",
  "No delivery address saved.": "لا يوجد عنوان توصيل محفوظ.",
  "Billing address": "عنوان الفاتورة",
  "Same as delivery.": "مطابق لعنوان التوصيل.",
  Shipment: "الشحنة",
  Carrier: "شركة الشحن",
  Tracking: "رقم التتبع",
  Status: "الحالة",

  // Return page
  "Back to order {number}": "العودة إلى الطلب {number}",
  "Select the items and outcome you need. Replacement availability is checked against the same product and color.": "حدد القطع والحل المطلوب. يُتحقق من توفر البديل للمنتج واللون نفسيهما.",
  "Before you start": "قبل أن تبدأ",
  "This order is within the standard return window through {date}.": "هذا الطلب ضمن فترة الإرجاع القياسية حتى {date}.",
  "The standard {days}-day return window has ended. Defect claims may still be reviewed according to policy.": "انتهت فترة الإرجاع القياسية (المدة بالأيام: {days}). قد تظل المطالبات المتعلقة بالعيوب قابلة للمراجعة وفقاً للسياسة.",
  "This order can be submitted for review before delivery.": "يمكن إرسال هذا الطلب للمراجعة قبل التوصيل.",
  "Refunds are reviewed against the original payment and order status.": "تُراجع طلبات الاسترداد وفق الدفعة الأصلية وحالة الطلب.",
  "Exchange sizes are confirmed before pickup is arranged.": "تُؤكد مقاسات الاستبدال قبل ترتيب الاستلام.",
  "A new return request cannot be started for this order yet. Review the policy guidance above or contact support for an exceptional issue.": "لا يمكن بدء طلب إرجاع جديد لهذا الطلب بعد. راجع إرشادات السياسة أعلاه أو تواصل مع الدعم للحالات الاستثنائية.",
} as const;

type PageText = UiText | keyof typeof arabic;

export function pageTextFor(locale: Locale) {
  return {
    locale,
    dateLocale: locale === "ar" ? "ar-AE" : "en-AE",
    localize: (href: string) => localizedPath(href, locale),
    t: (text: PageText, values?: TextValues) =>
      text in arabic
        ? fillText(locale === "ar" ? arabic[text as keyof typeof arabic] : text, values)
        : translateText(locale, text as UiText, values),
    tm: (message: string | null | undefined, fallback?: string) => translateMessage(locale, message, fallback),
  };
}

/** Translator for the language of the current request. */
export async function getPageText() {
  return pageTextFor(await requestLocale());
}

/** Page metadata with its title and description in the language of the current request. */
export async function localizedMetadata(
  text: { title?: PageText; description?: PageText },
  metadata: Metadata = {},
): Promise<Metadata> {
  const { t } = await getPageText();
  return {
    ...metadata,
    ...(text.title ? { title: t(text.title) } : {}),
    ...(text.description ? { description: t(text.description) } : {}),
  };
}
