'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  MapPin,
  BedDouble,
  Bath,
  Ruler,
  LandPlot,
  Sparkles,
  BadgeCheck,
  MessageCircle,
  Search,
  ChevronDown,
  ShieldCheck,
  Zap,
  Droplets,
  FileText,
  CalendarDays,
  Phone,
  Instagram,
  TreePalm,
  Hammer,
  KeyRound,
  ArrowUpRight,
  Star,
} from 'lucide-react';
import {
  properties,
  formatPrice,
  WHATSAPP_NUMBER,
  type Property,
} from '@/lib/properties';
import GalleryLightbox, { GalleryBadge } from '@/components/GalleryLightbox';

const waLink = (prop: Property) => {
  const text = encodeURIComponent(
    `Halo, saya tertarik dengan properti "${prop.title}" di ${prop.location} dengan harga ${formatPrice(
      prop.price
    )}. Boleh info lebih lanjut atau jadwal survei?`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
};

const formatNumber = (n: number) => new Intl.NumberFormat('id-ID').format(n);

const typeFilters = [
  'Semua',
  'Joglo Agung',
  'Joglo Sinom',
  'Joglo Krawangan',
  'Limasan',
  'Joglo Joglo',
] as const;

export default function Home() {
  const [filter, setFilter] = useState<string>('Semua');
  const [query, setQuery] = useState('');
  const [lightbox, setLightbox] = useState<{ prop: Property; index: number } | null>(null);

  const filtered = useMemo(
    () =>
      properties.filter((p) => {
        const matchType = filter === 'Semua' || p.type === filter;
        const q = query.trim().toLowerCase();
        const matchQuery =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q);
        return matchType && matchQuery;
      }),
    [filter, query]
  );

  const featured = properties.filter((p) => p.featured);

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-stone-50/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#beranda" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-700 to-yellow-900 text-white shadow-md">
              <TreePalm className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-lg font-bold leading-tight tracking-tight text-stone-900">Joglo Nusantara</span>
              <span className="block text-[11px] uppercase tracking-[0.22em] text-amber-800">Properti Kayu & Warisan</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
            <a href="#koleksi" className="transition hover:text-amber-800">Koleksi</a>
            <a href="#keunggulan" className="transition hover:text-amber-800">Kenapa Kami</a>
            <a href="#alur" className="transition hover:text-amber-800">Cara Beli</a>
            <a href="#kontak" className="transition hover:text-amber-800">Kontak</a>
          </nav>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo, saya ingin konsultasi properti joglo.')}`}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 sm:flex"
          >
            <MessageCircle className="h-4 w-4" />
            Konsultasi Gratis
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="beranda" className="relative overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/41472288/pexels-photo-41472288.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Joglo tradisional Jawa"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/70 to-stone-900/40" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-5 py-28 md:py-40">
          <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-amber-200 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Marketplace Properti Joglo No. 1
          </span>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-white md:text-6xl">
            Temukan Joglo Impian Anda,{' '}
            <span className="bg-gradient-to-r from-amber-300 to-yellow-500 bg-clip-text text-transparent">
              Warisan yang Abadi
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-200 md:text-lg">
            Koleksi rumah joglo, limasan, dan pendopo pilihan dari berbagai penjuru Jawa.
            Lihat setiap sudut dan detail ukirannya, lalu langsung terhubung dengan pemilik via WhatsApp.
          </p>

          {/* Search */}
          <div className="mt-10 flex w-full max-w-xl flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari lokasi atau jenis joglo..."
                className="w-full rounded-full border border-white/20 bg-white/95 py-3.5 pl-11 pr-4 text-sm text-stone-900 placeholder:text-stone-400 shadow-lg outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/40"
              />
            </div>
            <a
              href="#koleksi"
              className="flex items-center justify-center gap-2 rounded-full bg-amber-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-amber-900/30 transition hover:bg-amber-700"
            >
              Jelajahi Koleksi
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 text-white">
            {[
              ['48+', 'Properti Terjual'],
              ['12', 'Kota di Jawa'],
              ['100%', 'Legalitas Jelas'],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-amber-300 md:text-3xl">{num}</p>
                <p className="text-xs text-stone-300 md:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section id="keunggulan" className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-800">Kenapa Kami</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 md:text-4xl">
            Lebih dari Sekadar Marketplace
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'Legalitas Diperiksa',
              desc: 'Setiap sertifikat dan dokumen properti sudah melalui kurasi dan verifikasi tim legal kami sebelum tayang.',
            },
            {
              icon: Hammer,
              title: 'Ahli Kayu Bersertifikat',
              desc: 'Kondisi struktur, sokoguru, dan ukiran diperiksa bersama tukang kayu senior berpengalaman puluhan tahun.',
            },
            {
              icon: KeyRound,
              title: 'Proses Tanpa Ribet',
              desc: 'Dari klik tertarik, chat WhatsApp, survei, sampai balik nama — kami dampingi sampai kunci di tangan Anda.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-3xl border border-stone-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amber-900/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 transition group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-stone-900">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* KOLEKSI */}
      <section id="koleksi" className="bg-stone-100/70 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-800">Koleksi Pilihan</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 md:text-4xl">
                Joglo & Limasan Siap Menanti
              </h2>
              <p className="mt-3 max-w-lg text-sm text-stone-600">
                Klik pada kartu properti untuk melihat galeri sudut dan detail ukirannya.
              </p>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari properti..."
                className="w-full rounded-full border border-stone-200 bg-white py-2.5 pl-11 pr-4 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30"
              />
            </div>
          </div>

          {/* Filter */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {typeFilters.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  filter === t
                    ? 'border-amber-700 bg-amber-700 text-white shadow-md shadow-amber-800/20'
                    : 'border-stone-300 bg-white text-stone-600 hover:border-amber-600 hover:text-amber-800'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="mt-14 rounded-3xl border border-dashed border-stone-300 bg-white/60 py-20 text-center">
              <p className="text-lg font-medium text-stone-700">Tidak ada properti yang cocok</p>
              <p className="mt-2 text-sm text-stone-500">Coba kata kunci atau filter lain.</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((prop) => (
                <PropertyCard
                  key={prop.id}
                  prop={prop}
                  onOpenGallery={(i) => setLightbox({ prop, index: i })}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FEATURED STRIP */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 p-8 md:p-12">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-amber-300">
                <Star className="h-3.5 w-3.5" /> Paling Diminati
              </span>
              <h2 className="mt-5 text-2xl font-bold text-white md:text-3xl">
                {featured.length} properti unggulan minggu ini
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                Kurasi khusus dari joglo paling ikonik dengan harga terbaik dan legalitas lengkap.
                Jangan sampai kelewat — properti unggulan biasanya laku dalam hitungan minggu.
              </p>
            </div>
            <a
              href="#koleksi"
              className="flex shrink-0 items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-semibold text-stone-950 shadow-lg transition hover:bg-amber-400"
            >
              Lihat Semua Unggulan
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ALUR */}
      <section id="alur" className="mx-auto max-w-7xl px-5 py-20 md:py-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-800">Cara Beli</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-stone-900 md:text-4xl">
            4 Langkah Menuju Joglo Anda
          </h2>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-4">
          {[
            { icon: Search, title: 'Telusuri', desc: 'Jelajahi koleksi dan lihat setiap sudut lewat galeri foto detail.' },
            { icon: MessageCircle, title: 'Chat WhatsApp', desc: 'Klik tombol Tertarik, langsung terhubung dengan pemilik atau tim kami.' },
            { icon: CalendarDays, title: 'Survei Langsung', desc: 'Jadwalkan kunjungan, kami dampingi beserta ahli kayu bila perlu.' },
            { icon: BadgeCheck, title: 'Deal & Serah Terima', desc: 'Negosiasi, legalitas, hingga balik nama kami bantu penuh.' },
          ].map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="relative text-center">
              {i < 3 && (
                <span className="absolute left-[calc(50%+3rem)] top-8 hidden h-px w-[calc(100%-6rem)] border-t-2 border-dashed border-amber-300 md:block" />
              )}
              <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-600 to-yellow-800 text-white shadow-lg">
                <Icon className="h-7 w-7" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 font-semibold text-stone-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* KONTAK / CTA */}
      <section id="kontak" className="mx-auto max-w-7xl px-5 pb-24">
        <div className="grid gap-8 rounded-3xl border border-stone-200 bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-stone-900">Punya Joglo Ingin Dijual?</h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              Titipkan properti Anda kepada kami. Tim kami akan memotret setiap sudut, menilai struktur
              bersama ahli kayu, dan memasarkannya kepada pembeli serius di seluruh Indonesia.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo, saya ingin menjual properti joglo saya.')}`}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi Penjualan
            </a>
          </div>
          <div className="grid gap-4">
            {[
              { icon: Phone, label: 'WhatsApp / Telepon', value: '+62 812-3456-7890' },
              { icon: Instagram, label: 'Instagram', value: '@joglonusantara' },
              { icon: MapPin, label: 'Kantor', value: 'Jl. Kaliurang KM 5, Sleman, Yogyakarta' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 rounded-2xl bg-stone-50 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-stone-500">{label}</p>
                  <p className="text-sm font-semibold text-stone-800">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-200 bg-stone-900 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center md:flex-row md:text-left">
          <p className="text-sm text-stone-400">
            © {new Date().getFullYear()} Joglo Nusantara. Melestarikan warisan, memberi rumah.
          </p>
          <p className="text-xs text-stone-500">Dibuat dengan bangga di Yogyakarta, Indonesia</p>
        </div>
      </footer>

      {/* FLOATING WA */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Halo, saya ingin bertanya tentang properti joglo.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 transition hover:scale-110 hover:bg-emerald-600"
      >
        <MessageCircle className="h-7 w-7" />
      </a>

      {lightbox && (
        <GalleryLightbox
          images={lightbox.prop.images}
          title={lightbox.prop.title}
          startIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </main>
  );
}

function PropertyCard({
  prop,
  onOpenGallery,
}: {
  prop: Property;
  onOpenGallery: (index: number) => void;
}) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amber-900/10">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={prop.images[0].url}
          alt={prop.images[0].label}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
        {prop.featured && (
          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-stone-950 shadow">
            <Star className="h-3 w-3" /> Unggulan
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-stone-950/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {prop.type}
        </span>
        <button
          onClick={() => onOpenGallery(0)}
          className="absolute inset-0 z-10 cursor-pointer"
          aria-label={`Lihat galeri ${prop.title}`}
        />
        <GalleryBadge />
        <span className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1 text-xs font-medium text-white">
          <MapPin className="h-3.5 w-3.5" />
          {prop.location}
        </span>
        {/* thumbnails */}
        <div className="pointer-events-none absolute bottom-3 right-3 hidden gap-1.5">
          {prop.images.slice(1, 4).map((img, i) => (
            <img key={i} src={img.url} alt="" className="h-10 w-14 rounded border border-white/40 object-cover" />
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-amber-800">
          <BadgeCheck className="h-4 w-4" />
          {prop.certificate}
        </div>
        <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-stone-900">{prop.title}</h3>
        <p className="mt-1 text-sm text-stone-500">{prop.condition}</p>

        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-stone-50 p-3 text-center">
          <div>
            <BedDouble className="mx-auto h-4 w-4 text-stone-400" />
            <p className="mt-1 text-xs font-semibold text-stone-700">{prop.bedrooms} KT</p>
          </div>
          <div>
            <Bath className="mx-auto h-4 w-4 text-stone-400" />
            <p className="mt-1 text-xs font-semibold text-stone-700">{prop.bathrooms} KM</p>
          </div>
          <div>
            <LandPlot className="mx-auto h-4 w-4 text-stone-400" />
            <p className="mt-1 text-xs font-semibold text-stone-700">{formatNumber(prop.landArea)} m²</p>
          </div>
        </div>

        <p className="mt-4 text-sm text-stone-600">
          <Ruler className="mr-1.5 inline h-4 w-4 text-stone-400" />
          Bangunan {formatNumber(prop.buildingArea)} m² · Listrik {prop.electricity}
        </p>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-stone-100 pt-4">
          <div>
            <p className="text-xl font-bold text-amber-800">{formatPrice(prop.price)}</p>
            {prop.negotiable && <p className="text-xs text-stone-500">Nego · {prop.year}</p>}
          </div>
        </div>

        <div className="mt-5 flex gap-2.5">
          <button
            onClick={() => onOpenGallery(0)}
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-stone-300 py-2.5 text-sm font-semibold text-stone-700 transition hover:border-amber-700 hover:text-amber-800"
          >
            Lihat Galeri
          </button>
          <a
            href={waLink(prop)}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            Tertarik
          </a>
        </div>
      </div>
    </article>
  );
}
