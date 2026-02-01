import { 
  Award, 
  UserCheck, 
  FileText, 
  CreditCard, 
  Mail, 
  CalendarCheck, 
  BookOpen, 
  Edit3, 
  CheckCircle2,
  Stethoscope,
  ShieldCheck,
  Activity,
  BarChart3,
  Users
} from 'lucide-react';

export const HERO_CONTENT = {
  title: "رحلة الحصول على شهادة CPHQ",
  subtitle: "الدليل العربي الرسمي للحصول على شهادة الاعتماد المهني في جودة الرعاية الصحية خطوة بخطوة – من البداية حتى الاعتماد",
  cta: "ابدأ رحلتك الآن"
};

export const ABOUT_CONTENT = {
  title: "ما هي شهادة CPHQ؟",
  description: "شهادة CPHQ هي الاعتماد المهني العالمي في جودة الرعاية الصحية وسلامة المرضى، وتُمنح من الرابطة الوطنية لجودة الرعاية الصحية NAHQ.",
  icon: Award
};

export const ELIGIBILITY_ITEMS = [
  { label: "جودة الرعاية الصحية", icon: Stethoscope },
  { label: "سلامة المرضى", icon: ShieldCheck },
  { label: "الاعتماد الصحي", icon: FileText },
  { label: "الحوكمة السريرية", icon: Activity },
  { label: "تحسين الأداء", icon: BarChart3 },
];

export const TIMELINE_STEPS = [
  {
    id: 1,
    title: "تحديد الأهلية",
    description: "تأكد من عملك أو ارتباطك بمجالات الجودة وسلامة المرضى.",
    icon: UserCheck
  },
  {
    id: 2,
    title: "إنشاء حساب NAHQ",
    description: "قم بزيارة موقع NAHQ الرسمي وأنشئ حسابك الشخصي.",
    icon: Users
  },
  {
    id: 3,
    title: "تقديم طلب الاختبار",
    description: "تعبئة نموذج التقديم الإلكتروني عبر البوابة.",
    icon: FileText
  },
  {
    id: 4,
    title: "سداد الرسوم",
    description: "دفع رسوم الاختبار المقررة لاستكمال التسجيل.",
    icon: CreditCard
  },
  {
    id: 5,
    title: "استلام رسالة ATT",
    description: "الحصول على (Authorization to Test) عبر البريد الإلكتروني.",
    icon: Mail
  },
  {
    id: 6,
    title: "حجز الاختبار",
    description: "تحديد الموعد والمكان المناسب عبر مركز الاختبارات.",
    icon: CalendarCheck
  },
  {
    id: 7,
    title: "الاستعداد للاختبار",
    description: "مراجعة المصادر العلمية والتحضير ليوم الاختبار.",
    icon: BookOpen
  },
  {
    id: 8,
    title: "دخول اختبار CPHQ",
    description: "الحضور لمركز الاختبار وتقديم الامتحان.",
    icon: Edit3
  },
  {
    id: 9,
    title: "استلام النتيجة",
    description: "الحصول على التقرير النهائي للنتيجة.",
    icon: CheckCircle2
  }
];

export const EXAM_DETAILS = {
  duration: "3 ساعات",
  questions: "140 سؤال",
  scored: "125 سؤال مُقيّم",
  pretest: "15 سؤال تجريبي"
};

export const RENEWAL_CONTENT = {
  hours: "30 ساعة",
  period: "كل سنتين",
  desc: "أنشطة تعليمية معتمدة"
};