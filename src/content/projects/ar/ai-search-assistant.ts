import view1 from "../../../assets/images/projects/ai-search-assistant/view-1.jpg";
import view2 from "../../../assets/images/projects/ai-search-assistant/view-2.jpg";
import view3 from "../../../assets/images/projects/ai-search-assistant/view-3.jpg";
import view4 from "../../../assets/images/projects/ai-search-assistant/view-4.jpg";
import view5 from "../../../assets/images/projects/ai-search-assistant/view-5.jpg";
import view6 from "../../../assets/images/projects/ai-search-assistant/view-6.jpg";
import type { ProjectContent } from "../../types";

export default {
  title: "المساعد الذكي للبحث - ودجت متاجر زد",
  theme: "light",
  tags: ["next", "react", "javascript", "tailwind", "radix", "zid", "ecommerce", "api", "dashboard"],
  videoBorder: false,
  description:
    "مساعد تسوّق بالذكاء الاصطناعي متعدد المتاجر لمتاجر زد: خلفية Laravel تفهرس كتالوج كل متجر وتجيب على أسئلة المتسوقين، مع ودجت تُضاف لأي ثيم بسطر سكربت واحد — صندوق أسئلة وأجوبة داخل صفحة المنتج، وبادج ترشيح على بطاقة المنتج، ومساعد عائم فيه بحث بالمحادثة ومقارنة منتجات واقتراح بدائل مشابهة. ومعه لوحة تحكم التاجر التي يُضبط منها المساعد.",
  components: [
    {
      type: "media",
      props: {
        type: "image",
        src: view1,
        natural: true,
        alt: "صفحة منتج مع صندوق الميزة الذي يحقنه الودجت فوق تفاصيل المنتج",
        caption: "صفحة المنتج — صندوق الميزة يُحقن فوق تفاصيل المنتج حسب المُحدِّد الذي يضبطه التاجر",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view2,
        natural: true,
        alt: "المساعد العائم مفتوح على صفحة متجر",
        caption: "المساعد العائم — الأربع قدرات المتاحة للمتسوق",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view3,
        natural: true,
        alt: "بحث بالمحادثة يجيب على سؤال المتسوق ببطاقات منتجات",
        caption: "البحث بالمحادثة — سؤال بلغة طبيعية يُجاب عنه بمنتجات مطابقة وأسعارها",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view4,
        natural: true,
        alt: "شاشة مقارنة منتجين جنباً إلى جنب مع توصية من الذكاء الاصطناعي",
        caption: "مقارنة المنتجات — منتجان جنباً إلى جنب مع توصية من الذكاء الاصطناعي",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view5,
        natural: true,
        alt: "شاشة المنتجات المشابهة تعرض بدائل بالأسعار والوسوم",
        caption: "منتجات مشابهة — بدائل بالبحث المتجهي مع السعر والتوفر والوسوم",
      },
    },
    {
      type: "media",
      props: {
        type: "image",
        src: view6,
        natural: true,
        alt: "شاشة أسئلة وأجوبة تجيب من وصف المنتج",
        caption: "أسئلة وأجوبة — إجابات مبنية على وصف المنتج",
      },
    },
    {
      type: "list",
      props: {
        title: "أهم المميزات",
        items: [
          "أربع نقاط ظهور من سكربت تحميل واحد: صندوق أسئلة وأجوبة، بادج على بطاقة المنتج، مساعد عائم، وحقل بحث",
          "إعدادات الودجت (العنوان، الألوان، مُحدِّد الموضع، نص البادج) تأتي من لوحة تحكم التاجر عبر bootstrap API وليست من الثيم",
          "توكن JWT يُصدر لكل متجر وجلسة، فيعمل التضمين على أي ثيم زد دون كشف أي مفاتيح",
          "فهرسة الكتالوج والبحث المتجهي خلف أربع نوايا: بحث، منتجات مشابهة، مقارنة، وأسئلة عن منتج",
          "لوحة تحكم التاجر: إعدادات المساعد والمنتجات والتحليلات والاشتراك، وجانب إدارة للخطط والمميزات والمتاجر",
          "واجهة Laravel متعددة المتاجر مع عمال طوابير وحدود استخدام لكل متجر وتخزين مؤقت للردود",
        ],
      },
    },
    {
      type: "text",
      props: {
        title: "تفاصيل تقنية",
        text: "واجهة Laravel 12 مع لوحة تحكم React 19 (React Router وTanStack Query وTable وRecharts وshadcn/Radix وTailwind 4). الودجت مبنية كـReact custom elements بـVite ويخدمها نفس مضيف الـAPI، مع خدمة Next.js وسيطة للطلبات عبر النطاقات. عمل لصالح NEOXERO، فلا يوجد رابط تجربة أو مستودع عام.",
      },
    },
    {
      type: "text",
      props: {
        title: "ملاحظة عن الصور",
        text: "الصور مأخوذة من نسخة الودجت وهي تعمل محلياً على بيانات العرض التجريبية الخاصة بالمشروع؛ نشر العميل داخلي ومزوّد الذكاء الاصطناعي وراءه أُوقف عند إغلاق الشركة.",
      },
    },
  ],
} as const satisfies ProjectContent;
