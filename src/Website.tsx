import { useEffect, useMemo, useState } from "react";
import type { WebsiteData } from "./types";

function formatInr(value: string | number) {
  const amount = Number(String(value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(amount)
    ? new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(amount)
    : value;
}

export function Website({ data }: { data: WebsiteData }) {
  const [isLoading, setIsLoading] = useState(data.settings.loadingAnimation !== "none");
  const [slide, setSlide] = useState(0);
  const [category, setCategory] = useState("All");
  const [size, setSize] = useState("All");
  const [color, setColor] = useState("All");
  const [minimumPrice, setMinimumPrice] = useState("");
  const [maximumPrice, setMaximumPrice] = useState("");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);
  const [quickView, setQuickView] = useState<(typeof data.products)[number] | null>(null);
  const [quickViewImage, setQuickViewImage] = useState(0);
  const [cart, setCart] = useState<(typeof data.products)[number][]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedStoreName, setSelectedStoreName] = useState("");
  const [activeMenu, setActiveMenu] = useState("home");
  const [enquirySent, setEnquirySent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSlide = data.hero[slide];
  const productCategories = [
    ...new Set(data.products.map((product) => product.category)),
  ];
  const sizes = [...new Set(data.products.flatMap((product) => product.sizes))];
  const colors = [
    ...new Set(data.products.flatMap((product) => product.colors)),
  ];
  const productPrice = (product: (typeof data.products)[number]) =>
    Number(String(product.price).replace(/[^0-9.]/g, ""));
  const visibleProducts = useMemo(
    () =>
      data.products
        .filter(
          (product) =>
            (category === "All" || product.category === category) &&
            (size === "All" || product.sizes.includes(size)) &&
            (color === "All" || product.colors.includes(color)) &&
            (!minimumPrice || productPrice(product) >= Number(minimumPrice)) &&
            (!maximumPrice || productPrice(product) <= Number(maximumPrice)),
        )
        .sort((first, second) =>
          sort === "low"
            ? productPrice(first) - productPrice(second)
            : sort === "high"
              ? productPrice(second) - productPrice(first)
              : 0,
        ),
    [category, color, data.products, maximumPrice, minimumPrice, size, sort],
  );
  const pageSize = 9;
  const totalPages = Math.max(1, Math.ceil(visibleProducts.length / pageSize));
  const paginatedProducts = visibleProducts.slice((page - 1) * pageSize, page * pageSize);
  useEffect(() => setPage(1), [category, color, minimumPrice, maximumPrice, size, sort]);
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);
  const cartItems = useMemo(
    () =>
      Array.from(
        cart.reduce((items, product) => {
          const current = items.get(product.id) ?? { product, quantity: 0 };
          current.quantity += 1;
          items.set(product.id, current);
          return items;
        }, new Map<string, { product: (typeof data.products)[number]; quantity: number }>()),
      ).map(([, item]) => item),
    [cart],
  );
  const cartTotal = cart.reduce((sum, product) => sum + productPrice(product), 0);
  const selectedStore =
    data.locations.find((location) => location.name === selectedStoreName) ??
    data.locations[0];
  const whatsappNumber = data.contact.whatsapp.replace(/\D/g, "");
  const defaultHeaderWhatsAppMessage = selectedStore
    ? `Hello, I would like to know more about ${data.business.name}.\n\nI am interested in visiting ${selectedStore.name}.\nStore: ${selectedStore.address}${selectedStore.hours ? `\nHours: ${selectedStore.hours}` : ""}${selectedStore.mapUrl ? `\nMap: ${selectedStore.mapUrl}` : ""}\n\nPlease share more details.`
    : `Hello, I would like to know more about ${data.business.name}. Please share your store details and location.`;
  const headerWhatsAppMessage = (data.settings.menuWhatsappMessage || defaultHeaderWhatsAppMessage)
    .replaceAll("{{businessName}}", data.business.name)
    .replaceAll("{{storeName}}", selectedStore?.name ?? "")
    .replaceAll("{{storeAddress}}", selectedStore?.address ?? "")
    .replaceAll("{{storeHours}}", selectedStore?.hours ?? "")
    .replaceAll("{{mapUrl}}", selectedStore?.mapUrl ?? "");
  const addToCart = (product: (typeof data.products)[number]) => {
    setCart((current) => [...current, product]);
    setCartOpen(true);
  };
  const checkoutOnWhatsApp = () => {
    if (!cart.length) return;
    const items = cartItems.map(({ product, quantity }, index) => `${index + 1}. ${product.name} × ${quantity} — ${formatInr(productPrice(product) * quantity)}`).join("\n");
    const storeDetails = selectedStore
      ? `\n\nPreferred store: ${selectedStore.name}\n${selectedStore.address}${selectedStore.mapUrl ? `\nMap: ${selectedStore.mapUrl}` : ""}`
      : "";
    const message = `Hello, I am interested in these products:\n${items}\n\nEstimated total: ${formatInr(cartTotal)}${storeDetails}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };
  const effectsLevel = data.settings.effectsLevel ?? "fade";
  const menuEffect = data.settings.menuEffect ?? "smooth";
  const smoothScroll = data.settings.smoothScroll !== false;
  const slideDuration = Math.max(3, data.settings.heroSlideDuration ?? 5);
  const loadingAnimation = data.settings.loadingAnimation ?? "pulse";
  useEffect(() => {
    const icon = document.querySelector<HTMLLinkElement>("link[rel~='icon']") ?? document.head.appendChild(document.createElement("link"));
    icon.rel = "icon";
    icon.href = data.settings.faviconUrl || "/favicon.svg";
  }, [data.settings.faviconUrl]);
  useEffect(() => {
    if (loadingAnimation === "none") {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 520);
    return () => window.clearTimeout(timer);
  }, [loadingAnimation]);
  const navigateTo = (sectionId: string) => {
    setActiveMenu(sectionId);
    window.scrollTo({ top: 0, behavior: smoothScroll ? "smooth" : "auto" });
  };
  useEffect(() => {
    if (data.hero.length < 2) return;
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % data.hero.length),
      slideDuration * 1000,
    );
    return () => window.clearInterval(timer);
  }, [data.hero.length, slideDuration]);
  useEffect(() => {
    if (effectsLevel === "off") return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        }),
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [effectsLevel]);
  return (
    <div
      className={`site effects-${effectsLevel} menu-${menuEffect} page-${activeMenu}`}
      style={
        {
          "--brand": data.settings.primaryColor,
          "--accent": data.settings.accentColor,
          "--surface": data.settings.surfaceColor,
          "--ink": data.settings.textColor,
          "--body-size": `${data.settings.bodyFontSize ?? 16}px`,
          "--heading-scale": String(data.settings.headingScale ?? 1),
          "--heading-font": data.settings.headingFont ?? "serif",
          "--hero-width": `${data.settings.heroImageWidth ?? 100}%`,
          "--hero-height": `${data.settings.heroImageHeight ?? 650}px`,
          "--about-image-height": `${data.settings.aboutImageHeight ?? 500}px`,
          "--product-image-height": `${data.settings.productImageHeight ?? 390}px`,
          "--logo-width": `${data.settings.logoWidth ?? 30}px`,
          "--logo-height": `${data.settings.logoHeight ?? 30}px`,
          "--button-radius": data.settings.buttonStyle === "square" ? "0px" : "12px",
          "--nav-color": data.settings.navColor ?? data.settings.textColor,
          "--nav-opacity": String(data.settings.navOpacity ?? 1),
          "--announcement-color":
            data.settings.announcementColor ?? data.settings.primaryColor,
          "--home-text-color": data.settings.homeTextColor ?? "#ffffff",
          "--home-text-size": `${data.settings.homeTextSize ?? 16}px`,
          "--about-text-color": data.settings.aboutTextColor ?? data.settings.textColor,
          "--about-text-size": `${data.settings.aboutTextSize ?? 16}px`,
          "--shop-text-color": data.settings.shopTextColor ?? data.settings.textColor,
          "--shop-text-size": `${data.settings.shopTextSize ?? 16}px`,
          "--stores-text-color": data.settings.storesTextColor ?? data.settings.textColor,
          "--stores-text-size": `${data.settings.storesTextSize ?? 16}px`,
          "--contact-text-color": data.settings.contactTextColor ?? data.settings.textColor,
          "--contact-text-size": `${data.settings.contactTextSize ?? 16}px`,
        } as React.CSSProperties
      }
    >
      {isLoading && (
        <div className={`site-loader loader-${loadingAnimation}`} aria-label="Loading website">
          <span /><span /><span />
        </div>
      )}
      <div className="announcement">{data.business.announcement}</div>
      <header>
        <a
          className="logo"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            navigateTo("home");
          }}
        >
          {data.business.logoUrl ? (
            <img src={data.business.logoUrl} alt="" />
          ) : (
            <span>{data.business.logoText}</span>
          )}
          {data.business.name}
        </a>
        <button
          type="button"
          className={`hamburger ${menuOpen ? "open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "open" : ""} aria-label="Website sections">
          {[
            ["home", "Home"],
            ["about", "About"],
            ["products", "Shop"],
            ["stores", "Showrooms"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeMenu === id ? "active" : ""}
              onClick={(event) => {
                event.preventDefault();
                setMenuOpen(false);
                navigateTo(id);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="header-chat"
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(headerWhatsAppMessage)}`}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp ↗
        </a>
        <button type="button" className="cart-button" onClick={() => setCartOpen(true)} disabled={!cart.length}>
          Cart ({cart.length})
        </button>
      </header>
      <main id="home">
        <section className="hero page-section view-home">
          <img src={activeSlide.imageUrl} alt="Featured collection" />
          <div className="hero-gradient" />
          <div
            className="hero-copy"
            style={
              {
                "--hero-copy-color": activeSlide.textColor ?? data.settings.homeTextColor ?? "#ffffff",
                "--hero-copy-left": activeSlide.textPositionX === "left" ? "clamp(24px, 8vw, 120px)" : activeSlide.textPositionX === "center" ? "50%" : "auto",
                "--hero-copy-right": activeSlide.textPositionX === "right" || !activeSlide.textPositionX ? "clamp(24px, 8vw, 120px)" : "auto",
                "--hero-copy-top": activeSlide.textPositionY === "top" ? "clamp(48px, 9vw, 120px)" : activeSlide.textPositionY === "center" ? "50%" : "auto",
                "--hero-copy-bottom": activeSlide.textPositionY === "bottom" || !activeSlide.textPositionY ? "clamp(48px, 9vw, 120px)" : "auto",
                "--hero-copy-x": activeSlide.textPositionX === "center" ? "-50%" : "0",
                "--hero-copy-y": activeSlide.textPositionY === "center" ? "-50%" : "0",
                "--hero-copy-align": activeSlide.textPositionX === "left" ? "left" : activeSlide.textPositionX === "center" ? "center" : "right",
                "--hero-copy-margin": activeSlide.textPositionX === "left" ? "0" : activeSlide.textPositionX === "center" ? "auto" : "0 0 0 auto",
                "--hero-title-size": `${activeSlide.titleSize ?? 72}px`,
                "--hero-description-size": `${activeSlide.descriptionSize ?? 16}px`,
              } as React.CSSProperties
            }
          >
            <p>{activeSlide.eyebrow}</p>
            <h1>{activeSlide.title}</h1>
            <span>{activeSlide.description}</span>
            <div className="hero-actions">
              <a
                href="#products"
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo("products");
                }}
              >
                {activeSlide.primaryCta}
              </a>
              <a
                href="#lookbook"
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo("about");
                }}
              >
                {activeSlide.secondaryCta} →
              </a>
            </div>
          </div>
          {activeSlide.offer && (
            <div className="offer">{activeSlide.offer}</div>
          )}
          <div className="hero-dots">
            {data.hero.map((item, index) => (
              <button
                key={item.title}
                onClick={() => setSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={slide === index ? "active" : ""}
              />
            ))}
          </div>
        </section>
        <section id="about" className="about reveal page-section view-about">
          <div className="about-image">
            <img src={data.about.imageUrl} alt="Inside the studio" />
          </div>
          <div>
            <p>{data.about.eyebrow}</p>
            <h2>{data.about.title}</h2>
            <span>{data.about.copy}</span>
          </div>
        </section>
        <section className="categories reveal view-collections">
          <div className="section-intro">
            <p>SHOP BY CATEGORY</p>
            <h2>Made for your every day.</h2>
          </div>
          <div className="category-grid">
            {data.categories.map((item) => (
              <a href="#products" key={item.name}>
                <img src={item.imageUrl} alt={item.name} />
                <span>
                  {item.name} <b>→</b>
                </span>
              </a>
            ))}
          </div>
        </section>
        <section
          id="products"
          className="products reveal page-section view-collections"
        >
          <div className="workbench-heading">
            <div>
              <p>{data.pages?.shopEyebrow ?? "PRODUCT WORKBENCH"}</p>
              <h2>{data.pages?.shopTitle ?? "View products"}</h2>
              <span>
                {data.pages?.shopDescription ?? `Showing ${visibleProducts.length} of ${data.products.length} products`}
              </span>
            </div>
            <div className="workbench-actions">
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                aria-label="Sort products"
              >
                <option value="default">Default sorting</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </div>
          </div>
          <div className="shop-layout">
            <aside className="shop-filter-panel open">
              <p>Filters</p>
              <div className="filters">
                {["All", ...productCategories].map((item) => (
                  <button onClick={() => setCategory(item)} className={category === item ? "active" : ""} key={item}>
                    {item}
                  </button>
                ))}
              </div>
              <div className="filters product-options">
                <label>Size<select value={size} onChange={(event) => setSize(event.target.value)} aria-label="Filter by size"><option>All</option>{sizes.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label>Colour<select value={color} onChange={(event) => setColor(event.target.value)} aria-label="Filter by colour"><option>All</option>{colors.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label>From<input value={minimumPrice} onChange={(event) => setMinimumPrice(event.target.value)} inputMode="numeric" placeholder="₹ 0" aria-label="Minimum price" /></label>
                <label>To<input value={maximumPrice} onChange={(event) => setMaximumPrice(event.target.value)} inputMode="numeric" placeholder="Any" aria-label="Maximum price" /></label>
              </div>
            </aside>
            <div className="product-grid">
            {paginatedProducts.map((product) => (
              <article key={product.id} onClick={() => { setQuickView(product); setQuickViewImage(0); }}>
                <div className="product-image">
                  <img src={product.imageUrl} alt={product.name} />
                  {product.tag && <span>{product.tag}</span>}
                  <button type="button" onClick={(event) => { event.stopPropagation(); addToCart(product); }}>Add to cart</button>
                </div>
                <div className="product-copy">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <small>
                      {product.colors.join(" · ")} <b>—</b>{" "}
                      {product.sizes.join(" / ")}
                    </small>
                  </div>
                  <strong>{formatInr(product.price)}</strong>
                </div>
              </article>
            ))}
            </div>
          </div>
          {totalPages > 1 && <div className="pagination" aria-label="Product pages">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((item) => <button type="button" key={item} className={page === item ? "active" : ""} onClick={() => setPage(item)}>{item}</button>)}
          </div>}
        </section>
        {quickView && (() => {
          const images = quickView.galleryUrls?.length ? quickView.galleryUrls : [quickView.imageUrl];
          return <div className="quick-view-backdrop" role="dialog" aria-modal="true" aria-label={`View ${quickView.name}`} onClick={() => setQuickView(null)}>
            <div className="quick-view" onClick={(event) => event.stopPropagation()}>
              <button type="button" className="quick-close" onClick={() => setQuickView(null)}>×</button>
              <div className="quick-image"><img src={images[quickViewImage]} alt={quickView.name} />
                {images.length > 1 && <><button type="button" className="quick-prev" onClick={() => setQuickViewImage((current) => (current - 1 + images.length) % images.length)}>←</button><button type="button" className="quick-next" onClick={() => setQuickViewImage((current) => (current + 1) % images.length)}>→</button></>}
              </div>
              <div className="quick-copy"><p>{quickView.category}</p><h2>{quickView.name}</h2><strong>{formatInr(quickView.price)}</strong><span>{quickView.description}</span><small>{quickView.colors.join(" · ")} — {quickView.sizes.join(" / ")}</small><button type="button" onClick={() => { addToCart(quickView); setQuickView(null); }}>Add to cart</button></div>
            </div>
          </div>;
        })()}
        {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" aria-label="Shopping cart" onClick={(event) => event.stopPropagation()}>
            <div className="cart-heading"><div><p>Your selection</p><h2>Cart</h2></div><button type="button" onClick={() => setCartOpen(false)}>×</button></div>
            <div className="cart-items">
              {cartItems.map(({ product, quantity }) => <div className="cart-item" key={product.id}><img src={product.imageUrl} alt="" /><div><strong>{product.name}</strong><span>{quantity} × {formatInr(product.price)}</span></div><button type="button" onClick={() => setCart((current) => { const index = current.findIndex((item) => item.id === product.id); return index < 0 ? current : current.filter((_, itemIndex) => itemIndex !== index); })}>−</button></div>)}
            </div>
            {data.locations.length > 0 && <label className="cart-store">Preferred store<select value={selectedStore?.name ?? ""} onChange={(event) => setSelectedStoreName(event.target.value)}>{data.locations.map((location) => <option key={location.name} value={location.name}>{location.name}</option>)}</select></label>}
            <div className="cart-total"><span>Estimated total</span><strong>{formatInr(cartTotal)}</strong></div>
            <button type="button" className="cart-checkout" onClick={checkoutOnWhatsApp}>Checkout on WhatsApp</button>
          </aside>
        </div>}
        <section id="stores" className="visit reveal page-section view-stores">
          <div className="section-intro">
            <p>{data.pages?.storesEyebrow ?? "SHOWROOMS"}</p>
            <h2>{data.pages?.storesTitle ?? "Visit our stores."}</h2>
            <span>{data.pages?.storesDescription ?? "Find the showroom closest to you."}</span>
          </div>
          <div className="location-grid">
            {data.locations.map((location) => (
              <article key={location.name}>
                {location.mapUrl ? (
                  <iframe
                    src={location.mapUrl}
                    title={`Map for ${location.name}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <img src={location.imageUrl} alt={location.name} />
                )}
                <div>
                  <h3>{location.name}</h3>
                  <p>{location.address}</p>
                  <p>{location.hours}</p>
                  <a href={`tel:${location.phone.replace(/\s/g, "")}`}>
                    {location.phone}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          id="contact"
          className="contact reveal page-section view-contact"
        >
          <div className="section-intro">
            <p>{data.pages?.contactEyebrow ?? "CONTACT"}</p>
            <h2>{data.pages?.contactTitle ?? "Digital coordinates."}</h2>
            <span>{data.pages?.contactDescription ?? "For styling support, store enquiries, and everything in between."}</span>
          </div>
          <div className="contact-grid">
            <div className="contact-details">
              <p className="contact-label">DIGITAL COORDINATES</p>
              <div>
                <strong>Concierge Support:</strong>
                <a href={`mailto:${data.contact.email}`}>
                  {data.contact.email}
                </a>
              </div>
              <div>
                <strong>WhatsApp Coordinator:</strong>
                <a
                  href={`https://wa.me/${data.contact.whatsapp.replace(/\D/g, "")}`}
                >
                  {data.contact.whatsapp}
                </a>
              </div>
              <div>
                <strong>Follow Our Journey:</strong>
                <a
                  href={`https://instagram.com/${data.contact.instagram.replace(/^@/, "")}`}
                >
                  Instagram: {data.contact.instagram}
                </a>
                <a
                  href={
                    data.contact.facebook.startsWith("http")
                      ? data.contact.facebook
                      : "#"
                  }
                >
                  Facebook: {data.contact.facebook}
                </a>
              </div>
              <div>
                <strong>Store timings:</strong>
                <span>
                  {data.contact.storeHours ?? "10:00 AM – 11:00 PM Daily"}
                </span>
              </div>
            </div>
            <form
              className="enquiry-form"
              onSubmit={(event) => {
                event.preventDefault();
                setEnquirySent(true);
              }}
            >
              <label>
                Name
                <input required placeholder="Your name" />
              </label>
              <label>
                Email
                <input required type="email" placeholder="you@example.com" />
              </label>
              <label>
                What can we help with?
                <textarea
                  required
                  placeholder="Tell us about your enquiry"
                  rows={4}
                />
              </label>
              <button type="submit">
                {enquirySent ? "Enquiry received" : "Send enquiry"}
              </button>
            </form>
          </div>
        </section>
      </main>
      <footer>
        <div>
          <a className="logo" href="#home">
            {data.business.logoUrl ? (
              <img src={data.business.logoUrl} alt="" />
            ) : (
              <span>{data.business.logoText}</span>
            )}
            {data.business.name}
          </a>
          <p>{data.footer.description}</p>
          <div className="social">
            <a href="#contact">{data.contact.instagram}</a>
            <a href="#contact">{data.contact.facebook}</a>
          </div>
        </div>
        <div>
          <p>KEEP IN TOUCH</p>
          <a href={`mailto:${data.contact.email}`}>{data.contact.email}</a>
          <a href={`https://wa.me/${data.contact.whatsapp.replace(/\D/g, "")}`}>
            WhatsApp {data.contact.whatsapp}
          </a>
          <a href="#stores">Visit our stores</a>
        </div>
        <div className="newsletter">
          <p>{data.footer.newsletterTitle}</p>
          <div>
            <input placeholder="Email address" aria-label="Email address" />
            <button>Subscribe</button>
          </div>
        </div>
        <small>
          © {new Date().getFullYear()} {data.business.name}. All rights
          reserved.
        </small>
      </footer>
    </div>
  );
}
