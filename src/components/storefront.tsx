"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import i18n from "@/i18n";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight, Heart, Search, ShoppingBag, Menu, X, Sun, Moon, Languages,
} from "lucide-react";
import { Toaster, toast } from "sonner";
import { categories, products } from "@/lib/products";

gsap.registerPlugin(ScrollTrigger);

type Theme = "dark" | "light";

export function Storefront() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState<Theme>("dark");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [likes, setLikes] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("novacart-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.language === "en" ? "ltr" : "rtl";
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("novacart-theme", theme);
  }, [theme]);

  const categoryLabel = (value: string) => {
    const keys: Record<string, string> = {
      All: "categories.all",
      Technology: "categories.technology",
      Style: "categories.style",
      Living: "categories.living",
      Audio: "categories.audio",
    };
    return t(keys[value] ?? value);
  };

  const productLabel = (id: number, fallback: string) =>
    t(`products.${id}.name`, { defaultValue: fallback });

  const shown = useMemo(() => products.filter((product) => {
    const translatedName = t(`products.${product.id}.name`, { defaultValue: product.name });
    const matchesCategory = category === "All" || product.category === category;
    const matchesQuery = `${translatedName} ${product.name}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query, t]);

  useGSAP(() => {
    gsap.from(".hero-copy > *", {
      y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out",
    });
    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
      gsap.from(element, {
        y: 28, opacity: 0, duration: 0.8,
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      });
    });
  });

  const changeLanguage = (language: string) => {
    void i18n.changeLanguage(language);
  };

  const toggleLike = (id: number) => {
    setLikes((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]);
  };

  return (
    <main className="storefront overflow-hidden">
      <Toaster theme={theme} />
      <div className="bg-[#d8ff70] py-2 text-center text-[9px] font-bold uppercase tracking-[.2em] text-black">
        {t("announcement")}
      </div>

      <header className="shell relative z-20 flex h-20 items-center justify-between border-b border-white/10">
        <button className="md:hidden" aria-label={t("menu")} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <a className="text-2xl font-bold tracking-[-.09em]" href="#" aria-label="NovaCart home">
          nova<span className="text-[#d8ff70]">.</span>
        </a>

        <nav className="hidden gap-9 text-xs text-white/60 md:flex" aria-label={t("navigation")}>
          <a href="#collection">{t("nav.new")}</a>
          <a href="#collection">{t("nav.objects")}</a>
          <a href="#collection">{t("nav.edit")}</a>
          <a href="#journal">{t("nav.journal")}</a>
        </nav>

        <div className="flex items-center gap-3 md:gap-5">
          <label className="flex items-center gap-1 text-xs">
            <Languages size={16} />
            <select
              aria-label={t("language")}
              value={i18n.language}
              onChange={(event) => changeLanguage(event.target.value)}
              className="max-w-[82px] bg-transparent text-xs outline-none"
            >
              <option className="text-black" value="en">English</option>
              <option className="text-black" value="fa">فارسی</option>
              <option className="text-black" value="ps">پښتو</option>
            </select>
          </label>
          <button aria-label={t("toggleTheme")} onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button aria-label={t("search")} onClick={() => setSearchOpen(!searchOpen)}><Search size={18} /></button>
          <button aria-label={t("saved")} onClick={() => toast(t("savedCount", { count: likes.length }))}>
            <Heart size={18} />
          </button>
          <button aria-label={t("bag")} onClick={() => toast(cartCount ? t("bagCount", { count: cartCount }) : t("bagEmpty"))}>
            <ShoppingBag size={19} />
            <span className="ms-1 text-xs text-[#d8ff70]">{cartCount}</span>
          </button>
        </div>

        {searchOpen && (
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="absolute end-0 top-16 z-30 w-64 border border-white/20 bg-[#242526] p-3 text-sm text-white outline-none"
          />
        )}
      </header>

      {menuOpen && (
        <nav className="shell flex flex-wrap gap-5 py-5 text-sm md:hidden" aria-label={t("navigation")}>
          <a href="#collection" onClick={() => setMenuOpen(false)}>{t("nav.new")}</a>
          <a href="#collection" onClick={() => setMenuOpen(false)}>{t("nav.objects")}</a>
          <a href="#collection" onClick={() => setMenuOpen(false)}>{t("nav.edit")}</a>
          <a href="#journal" onClick={() => setMenuOpen(false)}>{t("nav.journal")}</a>
        </nav>
      )}

      <section className="shell hero-grid grid grid-cols-[1.15fr_.85fr] gap-3 py-5">
        <div className="hero-a flex min-h-[590px] items-end p-8 md:p-12">
          <div className="hero-copy max-w-xl">
            <p className="eyebrow mb-6 text-white">{t("hero.eyebrow")}</p>
            <h1 className="serif text-[clamp(4rem,8vw,8rem)] leading-[.96]">{t("hero.title")}</h1>
            <p className="mt-8 max-w-xs text-sm leading-6 text-white/75">{t("hero.description")}</p>
            <a href="#collection" className="mt-8 inline-flex items-center gap-4 border-b border-white/60 pb-2 text-[10px] uppercase tracking-widest">
              {t("explore")} <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="hero-b flex min-h-[590px] flex-col justify-between p-8">
          <span className="eyebrow text-white">{t("hero.sideEyebrow")}</span>
          <div>
            <p className="eyebrow mb-3 text-white">{t("hero.sideLabel")}</p>
            <h2 className="serif text-6xl leading-none">{t("hero.sideTitle")}</h2>
            <a href="#collection" className="mt-6 inline-flex items-center gap-3 text-[10px] uppercase tracking-widest">
              {t("hero.sideLink")} <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>

      <section className="shell flex flex-col justify-between gap-6 border-y border-white/10 py-8 md:flex-row md:items-center" data-reveal>
        <div>
          <p className="eyebrow mb-2">{t("values.eyebrow")}</p>
          <p className="serif text-4xl">{t("values.title")}</p>
        </div>
        <div className="flex flex-wrap gap-8 text-center text-[10px] text-white/55">
          {["design", "lasting", "care"].map((key, index) => (
            <span key={key}><b className="mb-2 block text-[#d8ff70]">0{index + 1}</b>{t(`values.${key}`)}</span>
          ))}
        </div>
      </section>

      <section id="collection" className="shell py-24">
        <div className="mb-10" data-reveal>
          <p className="eyebrow mb-4">{t("collection.eyebrow", { count: shown.length })}</p>
          <h2 className="serif text-6xl md:text-7xl">{t("collection.title")}</h2>
        </div>

        <div className="no-scrollbar mb-8 flex gap-7 overflow-x-auto border-b border-white/10 pb-4">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={"shrink-0 text-[10px] uppercase tracking-widest " + (category === item ? "text-[#d8ff70]" : "text-white/45")}
            >
              {categoryLabel(item)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {shown.map((product) => (
            <article className="product group" key={product.id} data-reveal>
              <div className="relative mb-4 aspect-[.82] overflow-hidden bg-[#c7c4bc]">
                <img src={product.image} alt={productLabel(product.id, product.name)} className="h-full w-full object-cover" />
                {product.tag && (
                  <span className="absolute start-3 top-3 bg-[#191a1b] px-3 py-2 text-[8px] uppercase tracking-widest">
                    {t(`tags.${product.tag.toLowerCase()}`, { defaultValue: product.tag })}
                  </span>
                )}
                <button
                  aria-label={t("toggleSaved", { name: productLabel(product.id, product.name) })}
                  aria-pressed={likes.includes(product.id)}
                  onClick={() => toggleLike(product.id)}
                  className="absolute end-3 top-3 rounded-full bg-black/70 p-2"
                >
                  <Heart size={15} fill={likes.includes(product.id) ? "#d8ff70" : "none"} />
                </button>
                <button
                  onClick={() => {
                    setCartCount((count) => count + 1);
                    toast(t("addedToBag", { name: productLabel(product.id, product.name) }));
                  }}
                  className="absolute bottom-3 start-3 end-3 translate-y-2 bg-[#191a1b] p-3 text-start text-[9px] uppercase tracking-widest opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100"
                >
                  {t("add")} <ArrowUpRight className="float-end" size={14} />
                </button>
              </div>
              <div className="flex justify-between gap-2">
                <div>
                  <p className="eyebrow mb-1">{categoryLabel(product.category)}</p>
                  <h3 className="text-xs">{productLabel(product.id, product.name)}</h3>
                </div>
                <span className="text-xs text-white/70">${product.price}</span>
              </div>
            </article>
          ))}
        </div>
        {!shown.length && <p className="py-16 text-center text-white/50">{t("empty")}</p>}
      </section>

      <section id="journal" className="shell pb-20" data-reveal>
        <div className="relative overflow-hidden bg-[#d8ff70] px-8 py-16 text-black md:px-16">
          <p className="eyebrow mb-5 text-black/60">{t("note.eyebrow")}</p>
          <h2 className="serif text-6xl md:text-7xl">{t("note.title")}</h2>
          <p className="mt-6 max-w-sm text-sm text-black/65">{t("note.description")}</p>
          <span className="serif absolute -bottom-16 end-0 text-[17rem] text-black/5">N.</span>
        </div>
      </section>

      <footer className="shell flex flex-col justify-between gap-4 border-t border-white/10 py-8 text-[9px] uppercase tracking-widest text-white/40 md:flex-row">
        <span>© 2026 Nova Objects</span>
        <span>{t("footer")}</span>
        <span>{t("footerLinks")}</span>
      </footer>
    </main>
  );
}
