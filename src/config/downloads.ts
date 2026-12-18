/**
 * الإعدادات المركزية لروابط تحميل تطبيق لعبة "ملوك الأعماق"
 * -----------------------------------------------------------
 * ضع رابط ملف APK المباشر لأندرويد في ANDROID_APK_URL
 * وضع رابط نسخة سطح المكتب (EXE / MSIX / ZIP) في WINDOWS_APP_URL
 * عند ترك أي رابط فارغاً "" ستتعامل صفحة التحميل تلقائياً بعرض حالة "قريباً" أو خيار التثبيت المباشر عبر المتصفح (PWA).
 */
export const ANDROID_APK_URL = '';
export const WINDOWS_APP_URL = '';

export const DOWNLOAD_METADATA = {
  appName: 'ملوك الأعماق',
  androidPackageLabel: 'ملف تثبيت مباشر (.apk)',
  windowsPackageLabel: 'تطبيق سطح المكتب (Windows)',
  iosPackageLabel: 'تثبيت ويب مستقل عبر Safari',
  officialSiteUrl: 'https://kings-of-the-deep.vercel.app',
} as const;
