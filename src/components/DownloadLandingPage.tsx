import React, { useEffect, useState } from 'react';
import {
  Anchor,
  CheckCircle2,
  Download,
  HelpCircle,
  Monitor,
  Play,
  Share,
  ShieldCheck,
  Smartphone,
  PlusSquare,
  X,
} from 'lucide-react';
import { ANDROID_APK_URL, DOWNLOAD_METADATA, WINDOWS_APP_URL } from '../config/downloads';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface DownloadLandingPageProps {
  onPlayNow: () => void;
}

type ModalMode = 'ios' | 'pwa-guide' | null;

export const DownloadLandingPage: React.FC<DownloadLandingPageProps> = ({ onPlayNow }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [activeModal, setActiveModal] = useState<ModalMode>(null);
  const [installFeedback, setInstallFeedback] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const hasAndroidApk = ANDROID_APK_URL.trim().length > 0;
  const hasWindowsApp = WINDOWS_APP_URL.trim().length > 0;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'تحميل لعبة ملوك الأعماق — Android و Windows و iOS';
    if (typeof window.__syncViewportForRoute === 'function') {
      window.__syncViewportForRoute();
    }
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleInstallPwa = async () => {
    if (isIOS) {
      setActiveModal('ios');
      return;
    }
    if (isInstalled) {
      setInstallFeedback('التطبيق مثبّت بالفعل على جهازك ويمكنك تشغيله مباشرة.');
      return;
    }
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        setInstallFeedback('تم تثبيت تطبيق ملوك الأعماق بنجاح على جهازك.');
      }
      return;
    }
    setActiveModal('pwa-guide');
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full bg-[#040b18] text-slate-100 font-['Cairo',system-ui,sans-serif] selection:bg-amber-500/30 selection:text-amber-100"
    >
      {/* Top Navigation Bar: 3 clean zones */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#040b18]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onPlayNow();
            }}
            className="text-lg font-black tracking-tight text-amber-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md"
          >
            {DOWNLOAD_METADATA.appName}
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-slate-300">
            <a
              href="#platforms"
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              منصات التحميل
            </a>
            <a
              href="#features"
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              عن اللعبة
            </a>
            <a
              href="#faq"
              className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
            >
              الأسئلة الشائعة
            </a>
          </nav>

          <button
            type="button"
            onClick={onPlayNow}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-black text-slate-950 transition hover:bg-amber-400 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <Play className="h-4 w-4 fill-slate-950" />
            <span>العب الآن مباشرة</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
        {/* Hero Split Section */}
        <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-3 text-sm font-bold text-amber-400">
              متاحة للعب المباشر والتثبيت على جميع الأجهزة
            </p>
            <h1
              className="mb-5 font-black leading-[1.2] text-white"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.3rem)', textWrap: 'balance' }}
            >
              ملوك الأعماق — لعبة استراتيجية بحرية
            </h1>
            <p className="mb-8 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              انطلق في رحلة القراصنة وبناء الأساطيل الحربية. اصطد نوادر الأسماك، طوّر غواصاتك
              وسفنك القتالية، تحالف مع أقوى القباطنة، وخُض مواجهات بحرية حية أونلاين دون قيود.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPlayNow}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-l from-amber-500 to-amber-400 px-7 py-3.5 text-base font-black text-slate-950 shadow-lg shadow-amber-500/20 transition hover:brightness-105 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <Play className="h-5 w-5 fill-slate-950" />
                <span>العب الآن مباشرة من المتصفح</span>
              </button>

              <a
                href="#platforms"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-base font-extrabold text-slate-100 transition hover:border-amber-500/60 hover:text-amber-300 whitespace-nowrap"
              >
                <Download className="h-5 w-5" />
                <span>اختر نسخة جهازك</span>
              </a>
            </div>

            {installFeedback && (
              <div
                role="status"
                className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-4 py-3 text-sm font-bold text-emerald-200"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                <span>{installFeedback}</span>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800/80 pt-5 text-xs font-bold text-slate-400 sm:text-sm">
              <span>لعب أونلاين مجاني</span>
              <span aria-hidden="true">·</span>
              <span>حفظ سحابي فوري للحساب</span>
              <span aria-hidden="true">·</span>
              <span>دعم كامل للعربية</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800 bg-[#08152b] shadow-2xl">
              {!heroImgFailed ? (
                <img
                  src="/backgrounds/harbor_main.webp"
                  alt="مرفأ لعبة ملوك الأعماق الاستراتيجية"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0a1c3b] to-[#040b18] p-8 text-center">
                  <Anchor className="mb-4 h-14 w-14 text-amber-400" />
                  <p className="text-lg font-black text-white">مرفأ ملوك الأعماق</p>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#040b18] via-[#040b18]/35 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5">
                <img
                  src="/icon-192.png"
                  alt="أيقونة تطبيق ملوك الأعماق"
                  width={56}
                  height={56}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 shrink-0 rounded-xl border border-amber-400/50 bg-[#0b1329] object-cover shadow-lg"
                />
                <div className="min-w-0">
                  <p className="truncate text-base font-black text-white">
                    مرفأ الأساطيل والتحالفات
                  </p>
                  <p className="truncate text-xs font-semibold text-amber-300">
                    متزامن عبر الجوال والكمبيوتر والمتصفح
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Platforms Download Cards */}
        <section id="platforms" className="mt-16 scroll-mt-24 sm:mt-24">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">
                باقات التحميل والتثبيت
              </h2>
              <p className="mt-1 text-sm text-slate-400 sm:text-base">
                ثبّت اللعبة على هاتفك أو جهازك المكتبي للوصول السريع بضغطة واحدة.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* 1. Android APK */}
            <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#081326] p-6 transition hover:border-amber-500/40">
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Smartphone className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-400">
                    {DOWNLOAD_METADATA.androidPackageLabel}
                  </span>
                </div>

                <h3 className="text-xl font-black text-white">أندرويد (Android APK)</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  تثبيت مباشر على هواتف وأجهزة أندرويد بوضع الشاشة الكاملة وسرعة استجابة عالية
                  للمعارك البحرية.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-2.5">
                {hasAndroidApk ? (
                  <a
                    href={ANDROID_APK_URL}
                    download
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-400 whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" />
                    <span>تحميل APK</span>
                  </a>
                ) : (
                  <>
                    <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-2.5 text-center text-xs font-extrabold text-amber-300">
                      ملف APK المباشر: قريباً
                    </div>
                    <button
                      type="button"
                      onClick={handleInstallPwa}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-400 whitespace-nowrap cursor-pointer"
                    >
                      <Download className="h-4 w-4" />
                      <span>
                        {isInstalled
                          ? 'التطبيق مثبّت بالفعل'
                          : 'تثبيت نسخة PWA مؤقتاً'}
                      </span>
                    </button>
                  </>
                )}
              </div>
            </article>

            {/* 2. Windows PC */}
            <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#081326] p-6 transition hover:border-amber-500/40">
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
                    <Monitor className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-400">
                    {DOWNLOAD_METADATA.windowsPackageLabel}
                  </span>
                </div>

                <h3 className="text-xl font-black text-white">الكمبيوتر (Windows PC)</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  شغّل اللعبة كبرنامج مستقل على ويندوز بنافذة نظيفة دون أشرطة المتصفح مع مزامنة
                  تلقائية لبيانات الأسطول.
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-2.5">
                {hasWindowsApp ? (
                  <a
                    href={WINDOWS_APP_URL}
                    download
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-400 whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" />
                    <span>تحميل للكمبيوتر</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleInstallPwa}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-slate-900 px-5 py-3 text-sm font-black text-amber-300 transition hover:bg-amber-500 hover:text-slate-950 whitespace-nowrap cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {isInstalled
                        ? 'التطبيق مثبّت على جهازك'
                        : 'تثبيت التطبيق عبر المتصفح (PWA)'}
                    </span>
                  </button>
                )}
              </div>
            </article>

            {/* 3. iPhone & iPad (iOS) */}
            <article className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#081326] p-6 transition hover:border-amber-500/40">
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-600/50 bg-slate-800/70 text-slate-100">
                    <Share className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-400">
                    {DOWNLOAD_METADATA.iosPackageLabel}
                  </span>
                </div>

                <h3 className="text-xl font-black text-white">آيفون وآيباد (iOS)</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  أضف ملوك الأعماق إلى الشاشة الرئيسية عبر متصفح Safari لتظهر كأيقونة تطبيق كامل
                  وتعمل بملء الشاشة.
                </p>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setActiveModal('ios')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900 px-5 py-3 text-sm font-black text-white transition hover:border-amber-400 hover:text-amber-300 whitespace-nowrap cursor-pointer"
                >
                  <PlusSquare className="h-4 w-4" />
                  <span>تثبيت على آيفون</span>
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* Core Features Editorial List */}
        <section id="features" className="mt-16 scroll-mt-24 border-t border-slate-800/80 pt-14 sm:mt-24">
          <h2 className="mb-8 text-2xl font-black text-white sm:text-3xl">
            لماذا يختار القباطنة ملوك الأعماق؟
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800/90 bg-[#071122] p-6">
              <h3 className="text-lg font-black text-amber-400">
                01. أساطيل وغواصات قابلة للتطوير
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                طوّر سفن الصيد والغواصات الحربية وزوّدها بطاقم متكامل من القباطنة والحراس
                والمهندسين لزيادة الحصيلة وحماية المرفأ.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800/90 bg-[#071122] p-6">
              <h3 className="text-lg font-black text-amber-400">
                02. معارك بحرية وتحالفات جماعية
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                انضم إلى قبيلة أو أسّس تحالفك الخاص لمواجهة وحوش الأعماق وشنّ الغارات
                الاستراتيجية مع دردشة مباشرة بين اللاعبين.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800/90 bg-[#071122] p-6">
              <h3 className="text-lg font-black text-amber-400">
                03. تنبيهات هجوم فورية في الخلفية
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                بفضل تقنية Web Push وتطبيق الويب المتكامل، تصلك إشعارات الهجوم فورياً لتتمكن من
                الدفاع عن أسطولك في الوقت المناسب.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800/90 bg-[#071122] p-6">
              <h3 className="text-lg font-black text-amber-400">
                04. حساب واحد متزامن على جميع الأجهزة
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                ابدأ اللعب من المتصفح ثم أكمل رحلتك من تطبيق الأندرويد أو الكمبيوتر بنفس الحساب
                ورصيد الذهب والأسماك.
              </p>
            </div>
          </div>
        </section>

        {/* Short FAQ Section */}
        <section id="faq" className="mt-16 scroll-mt-24 border-t border-slate-800/80 pt-14 sm:mt-24">
          <div className="mb-8 flex items-center gap-3">
            <HelpCircle className="h-7 w-7 text-amber-400" />
            <h2 className="text-2xl font-black text-white sm:text-3xl">الأسئلة الشائعة</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-[#081326] p-6">
              <h3 className="text-base font-black text-white">
                ماذا أفعل إذا ظهر تحذير «مصدر غير معروف» عند تثبيت APK على أندرويد؟
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                هذا تنبيه اعتيادي في نظام أندرويد عند التثبيت من خارج متجر Google Play. اضغط على
                «الإعدادات» داخل النافذة، ثم فعّل خيار «السماح من هذا المصدر» للمتصفح، وعد للضغط
                على «تثبيت».
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#081326] p-6">
              <h3 className="text-base font-black text-white">
                هل اللعبة مجانية بالكامل وهل تعمل أونلاين؟
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                نعم، لعبة ملوك الأعماق مجانية للتحميل واللعب، وتعمل أونلاين بالكامل بمزامنة حية
                لتصنيف الهوامير، التحالفات، الدردشة، والمعارك البحرية.
              </p>
            </div>
          </div>

          {/* Repeat Primary Play CTA */}
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl border border-amber-500/30 bg-[#0a1830] p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-xl font-black text-white">جاهز للإبحار الآن؟</h3>
              <p className="mt-1 text-sm text-slate-300">
                لا حاجة للانتظار — ادخل المرفأ مباشرة من متصفحك خلال ثوانٍ.
              </p>
            </div>
            <button
              type="button"
              onClick={onPlayNow}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-amber-500 px-7 py-3.5 text-base font-black text-slate-950 transition hover:bg-amber-400 whitespace-nowrap cursor-pointer"
            >
              <Play className="h-5 w-5 fill-slate-950" />
              <span>العب الآن مباشرة من المتصفح</span>
            </button>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="mt-16 border-t border-slate-800/80 bg-[#030812]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-7 text-xs text-slate-400 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2 font-bold text-slate-300">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            <span>{DOWNLOAD_METADATA.appName} — جميع الحقوق محفوظة</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onPlayNow();
              }}
              className="font-bold text-amber-400 hover:underline"
            >
              الدخول إلى اللعبة
            </a>
            <a href="#platforms" className="hover:text-slate-200">
              روابط التحميل
            </a>
          </div>
        </div>
      </footer>

      {/* iOS Safari Installation Guide Modal */}
      {activeModal === 'ios' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-guide-title"
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-amber-500/40 bg-[#08152b] p-6 text-right shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 id="ios-guide-title" className="text-lg font-black text-amber-400">
                تثبيت ملوك الأعماق على آيفون وآيباد
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="إغلاق النافذة"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ol className="space-y-3 text-sm leading-relaxed text-slate-200">
              <li className="rounded-xl border border-slate-800 bg-[#040d1d] p-3">
                <strong className="text-amber-300">1.</strong> افتح هذه الصفحة من متصفح{' '}
                <strong>Safari</strong> على جهازك.
              </li>
              <li className="rounded-xl border border-slate-800 bg-[#040d1d] p-3">
                <strong className="text-amber-300">2.</strong> اضغط على زر{' '}
                <strong>المشاركة (Share)</strong> الظاهر في شريط المتصفح.
              </li>
              <li className="rounded-xl border border-slate-800 bg-[#040d1d] p-3">
                <strong className="text-amber-300">3.</strong> مرّر للأسفل واختر{' '}
                <strong>إضافة إلى الشاشة الرئيسية (Add to Home Screen)</strong> ثم اضغط{' '}
                <strong>إضافة</strong>.
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="mt-5 w-full rounded-xl bg-amber-500 py-3 text-sm font-black text-slate-950 hover:bg-amber-400 cursor-pointer"
            >
              فهمت، إغلاق
            </button>
          </div>
        </div>
      )}

      {/* Browser PWA Install Fallback Instructions Modal (when beforeinstallprompt is not active) */}
      {activeModal === 'pwa-guide' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-amber-500/40 bg-[#08152b] p-6 text-right shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 id="pwa-guide-title" className="text-lg font-black text-amber-400">
                تثبيت التطبيق عبر المتصفح (PWA)
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="إغلاق النافذة"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-slate-300">
              يمكنك تثبيت اللعبة مباشرة من قائمة المتصفح دون الحاجة لملف خارجي:
            </p>

            <ul className="space-y-3 text-sm leading-relaxed text-slate-200">
              <li className="rounded-xl border border-slate-800 bg-[#040d1d] p-3">
                <strong className="text-amber-300">على أندرويد (Chrome):</strong> افتح قائمة
                النقاط الثلاث ⋮ أعلى المتصفح واختر <strong>تثبيت التطبيق</strong> أو{' '}
                <strong>الإضافة إلى الشاشة الرئيسية</strong>.
              </li>
              <li className="rounded-xl border border-slate-800 bg-[#040d1d] p-3">
                <strong className="text-amber-300">على الكمبيوتر (Chrome / Edge):</strong> اضغط
                على أيقونة التثبيت في شريط العنوان أو افتح القائمة واختر{' '}
                <strong>تثبيت «ملوك الأعماق»</strong>.
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="mt-5 w-full rounded-xl bg-amber-500 py-3 text-sm font-black text-slate-950 hover:bg-amber-400 cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DownloadLandingPage;
