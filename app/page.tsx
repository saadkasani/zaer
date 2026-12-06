import Link from "next/link";

const features = [
  {
    title: "دليل المعالم",
    description: "المسجد النبوي، مسجد قباء، جبل أحد وغيرها، مع موقع كل معلم على الخريطة.",
    href: "/places",
    ready: true,
  },
  {
    title: "أوقات الصلاة",
    description: "مواقيت الصلاة في المدينة المنورة من مصدر موثوق.",
    href: "#",
    ready: false,
  },
  {
    title: "المساعد الذكي",
    description: "اسأل عن أي شي يخص زيارتك وبلغتك.",
    href: "#",
    ready: false,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* الشريط العلوي */}
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-2xl font-bold text-emerald-700">
            زائر
          </Link>
          <nav className="flex gap-6 text-sm font-medium">
            <Link href="/places" className="hover:text-emerald-700">
              المعالم
            </Link>
          </nav>
        </div>
      </header>

      {/* القسم الرئيسي */}
      <section className="bg-gradient-to-b from-emerald-700 to-emerald-900 text-white">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
            دليلك في المدينة المنورة
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100">
            اعرف المعالم والأماكن المهمة، وين تقع، وكيف توصل لها، بمعلومات موثوقة.
          </p>
          <Link
            href="/places"
            className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-bold text-emerald-800 transition hover:bg-emerald-50"
          >
            استكشف المعالم
          </Link>
        </div>
      </section>

      {/* المميزات */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">{feature.title}</h2>
                {!feature.ready && (
                  <span className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-500">
                    قريباً
                  </span>
                )}
              </div>
              <p className="mt-3 text-stone-600">{feature.description}</p>
              {feature.ready && (
                <Link
                  href={feature.href}
                  className="mt-4 inline-block font-medium text-emerald-700 hover:underline"
                >
                  افتح الدليل ←
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}