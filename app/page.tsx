import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-bistro-cream font-inter">

      {/* ── Navigation ── */}
      <header className="bg-bistro-espresso text-white py-4 px-6 fixed w-full top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-2xl animate-float inline-block">☕</span>
            <div>
              <span className="font-cormorant text-2xl font-bold tracking-wide italic">L&apos;Imprévu</span>
              <span className="hidden sm:block text-bistro-gold text-xs tracking-widest uppercase mt-0.5">Café · Bistrot · Guesthouse</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about"      className="hover:text-bistro-gold transition-colors duration-200">À propos</a>
            <a href="#menu"       className="hover:text-bistro-gold transition-colors duration-200">Menu</a>
            <a href="#guesthouse" className="hover:text-bistro-gold transition-colors duration-200">Hébergement</a>
            <a href="#contact"    className="bg-bistro-gold text-bistro-espresso px-5 py-2 rounded-full font-bold hover:opacity-90 transition shadow">
              Réserver
            </a>
          </nav>
          <a href="#contact" className="md:hidden bg-bistro-gold text-bistro-espresso px-4 py-1.5 rounded-full text-sm font-bold">
            Contact
          </a>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1920&q=80"
          alt="L'Imprévu café bistrot Cotonou"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-bistro-espresso/90 via-bistro-brown/75 to-bistro-espresso/60" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-bistro-cream" style={{ clipPath: "ellipse(55% 100% at 50% 100%)" }} />
        <div className="absolute top-24 right-10 w-80 h-80 rounded-full bg-bistro-gold/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 text-center text-white px-4 pt-24 pb-20 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 text-sm mb-8">
            <span className="text-bistro-gold text-base">★★★★☆</span>
            <span className="text-white/80">4,3 sur Google &nbsp;·&nbsp; 615 avis &nbsp;·&nbsp; 98% recommandent</span>
          </div>
          <h1 className="font-cormorant text-7xl md:text-9xl font-bold italic mb-4 leading-tight">L&apos;Imprévu</h1>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-bistro-gold/60" />
            <p className="text-bistro-gold text-sm md:text-base font-semibold tracking-[0.25em] uppercase">Café · Bistrot · Guesthouse</p>
            <div className="h-px w-12 bg-bistro-gold/60" />
          </div>
          <p className="text-white/75 text-lg md:text-xl mb-12 max-w-xl mx-auto leading-relaxed">
            Votre refuge chaleureux au cœur de Ganhi — pour savourer, se retrouver et séjourner à Cotonou.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#menu" className="bg-bistro-gold text-bistro-espresso px-9 py-4 rounded-full font-bold text-base hover:opacity-90 transition shadow-xl">
              Voir le menu
            </a>
            <a href="#guesthouse" className="border-2 border-white/40 text-white px-9 py-4 rounded-full font-semibold text-base hover:bg-white/10 transition">
              Hébergement
            </a>
          </div>
          <div className="mt-16 text-white/40 text-2xl animate-bounce">↓</div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "4,3 ★",  label: "Note Google" },
            { value: "615",    label: "Avis clients" },
            { value: "98 %",   label: "Recommandent" },
            { value: "6,6K",   label: "Abonnés Facebook" },
          ].map((s) => (
            <div key={s.label} className="text-center p-6 rounded-2xl border border-bistro-brown/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="font-cormorant text-4xl font-bold text-bistro-terracotta mb-1">{s.value}</div>
              <div className="text-gray-500 text-xs uppercase tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── À propos ── */}
      <section id="about" className="py-24 px-4 bg-bistro-cream">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-bistro-terracotta text-xs font-bold uppercase tracking-[0.2em] mb-3">Notre histoire</p>
              <h2 className="font-cormorant text-5xl md:text-6xl font-bold text-bistro-espresso mb-6 leading-tight italic">
                Un lieu où l&apos;on<br />aime revenir
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                L&apos;Imprévu est bien plus qu&apos;un restaurant — c&apos;est un lieu de vie chaleureux niché au cœur de Ganhi,
                face à ECOBANK, à Cotonou. Café le matin, bistrot le midi et le soir, et guesthouse pour
                ceux qui souhaitent prolonger le plaisir.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Avec plus de 6 600 abonnés et 98% de clients satisfaits, L&apos;Imprévu est devenu
                l&apos;une des adresses les plus appréciées de Cotonou — pour la qualité de sa cuisine,
                son ambiance unique et son accueil sincère.
              </p>
              <div className="flex flex-wrap gap-3">
                {["☕ Café & brunch", "🍽️ Bistrot", "🏨 Guesthouse", "🎵 Ambiance chaleureuse"].map((tag) => (
                  <span key={tag} className="bg-white text-bistro-brown text-sm px-4 py-2 rounded-full font-medium border border-bistro-brown/20 shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden h-56 shadow-lg">
                <Image src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80" alt="Café L'Imprévu" fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="relative rounded-2xl overflow-hidden h-56 shadow-lg mt-8">
                <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" alt="Bistrot L'Imprévu" fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="relative rounded-2xl overflow-hidden h-56 shadow-lg -mt-8">
                <Image src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80" alt="Terrasse L'Imprévu" fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="relative rounded-2xl overflow-hidden h-56 shadow-lg">
                <Image src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&q=80" alt="Cuisine L'Imprévu" fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Séparateur ── */}
      <div className="flex items-center justify-center gap-4 py-4">
        <div className="h-px flex-1 max-w-xs bg-bistro-gold/30" />
        <span className="text-bistro-gold text-2xl">✦</span>
        <div className="h-px flex-1 max-w-xs bg-bistro-gold/30" />
      </div>

      {/* ── Menu ── */}
      <section id="menu" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-bistro-terracotta text-xs font-bold uppercase tracking-[0.2em] mb-3">Nos spécialités</p>
            <h2 className="font-cormorant text-5xl md:text-6xl font-bold text-bistro-espresso italic">Notre Menu</h2>
            <p className="text-gray-500 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
              Du café du matin aux plats du soir, L&apos;Imprévu vous régale à chaque moment de la journée.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
                alt: "Café et petits-déjeuners",
                name: "Café & Petits-déjeuners",
                desc: "Expressos, cappuccinos, lattes onctueux et viennoiseries fraîches pour bien commencer la journée dans une atmosphère apaisante.",
                price: "À partir de 500 XOF",
                tag: "☕ Matin",
                tagColor: "bg-bistro-gold/15 text-bistro-brown",
              },
              {
                img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
                alt: "Plats du bistrot",
                name: "Plats du Bistrot",
                desc: "Cuisine du marché, grillades, salades composées et plats mijotés préparés chaque jour avec des produits locaux frais.",
                price: "À partir de 3 000 XOF",
                tag: "🍽️ Signature",
                tagColor: "bg-bistro-terracotta/10 text-bistro-terracotta",
              },
              {
                img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80",
                alt: "Burgers et snacks",
                name: "Burgers & Snacks",
                desc: "Burgers maison généreux, sandwichs gourmands et en-cas savoureux pour un repas rapide sans sacrifier la qualité.",
                price: "À partir de 2 000 XOF",
                tag: "🍔 Gourmand",
                tagColor: "bg-bistro-sage-light text-bistro-sage",
              },
            ].map((dish) => (
              <div key={dish.name} className="bg-bistro-cream rounded-3xl shadow-md overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="relative h-52 overflow-hidden">
                  <Image src={dish.img} alt={dish.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3 gap-2">
                    <h3 className="font-cormorant text-xl font-bold text-bistro-espresso">{dish.name}</h3>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${dish.tagColor}`}>{dish.tag}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{dish.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-bistro-brown/10">
                    <span className="text-bistro-terracotta font-bold text-sm">{dish.price}</span>
                    <a href="https://wa.me/22966974040" target="_blank" rel="noopener noreferrer" className="text-bistro-brown text-sm font-semibold hover:text-bistro-gold transition-colors">
                      Commander →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 bg-bistro-cream rounded-3xl p-8 shadow-sm border border-bistro-brown/10">
            <p className="text-bistro-terracotta text-xs font-bold uppercase tracking-[0.2em] mb-4">Boissons & desserts</p>
            <div className="flex flex-wrap gap-3">
              {["Smoothies frais", "Jus naturels", "Cocktails sans alcool", "Vins & bières", "Gâteau maison", "Glaces artisanales", "Thé & infusions", "Milkshakes"].map((item) => (
                <span key={item} className="bg-white text-bistro-brown text-sm px-4 py-2 rounded-full font-medium border border-bistro-brown/15 shadow-sm">
                  {item}
                </span>
              ))}
            </div>
            <p className="text-gray-400 text-xs mt-5">Menu complet disponible sur place · Spécialités du jour selon arrivage</p>
          </div>
        </div>
      </section>

      {/* ── Guesthouse ── */}
      <section id="guesthouse" className="py-24 px-4 bg-bistro-espresso text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-bistro-gold/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-bistro-terracotta/10 blur-2xl pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-bistro-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">Séjournez chez nous</p>
              <h2 className="font-cormorant text-5xl font-bold italic mb-6 leading-tight">
                La Guesthouse<br />L&apos;Imprévu
              </h2>
              <p className="text-white/75 leading-relaxed mb-5">
                Prolongez l&apos;expérience L&apos;Imprévu en séjournant dans notre guesthouse.
                Des chambres confortables et soigneusement décorées au cœur de Cotonou,
                idéales pour les voyageurs d&apos;affaires comme pour les touristes.
              </p>
              <p className="text-white/75 leading-relaxed mb-8">
                Profitez du petit-déjeuner inclus servi directement au café, d&apos;une connexion
                Wi-Fi haut débit et d&apos;un accueil personnalisé 7j/7.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["🛏️ Chambres confortables", "☕ Petit-déjeuner inclus", "📶 Wi-Fi haut débit", "🏙️ Centre-ville Cotonou"].map((f) => (
                  <span key={f} className="bg-white/10 border border-white/15 text-sm px-4 py-2 rounded-full">{f}</span>
                ))}
              </div>
              <a href="https://wa.me/22966974040" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-bistro-gold text-bistro-espresso px-8 py-4 rounded-full font-bold hover:opacity-90 transition shadow-xl">
                <span>💬</span> Réserver via WhatsApp
              </a>
            </div>
            <div className="relative rounded-3xl overflow-hidden h-96 shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80"
                alt="Guesthouse L'Imprévu Cotonou"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bistro-espresso/50 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-cormorant text-2xl font-bold italic">Guesthouse</p>
                <p className="text-bistro-gold text-sm">Ganhi, Cotonou</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Témoignage ── */}
      <section className="py-16 px-4 bg-white border-y border-bistro-brown/10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="font-cormorant text-bistro-gold text-5xl italic mb-4">❝</div>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-5 font-medium italic font-cormorant">
            L&apos;Imprévu est mon adresse préférée à Cotonou. L&apos;ambiance est incomparable,
            le café est excellent et le personnel toujours aux petits soins. Je recommande vivement !
          </p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-bistro-gold text-lg">★★★★★</span>
            <span className="text-gray-500 text-sm">— Avis Google · L&apos;Imprévu Cotonou</span>
          </div>
        </div>
      </section>

      {/* ── Horaires & Contact ── */}
      <section id="contact" className="py-24 px-4 bg-bistro-cream">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-bistro-terracotta text-xs font-bold uppercase tracking-[0.2em] mb-3">Venez nous voir</p>
            <h2 className="font-cormorant text-5xl font-bold text-bistro-espresso italic">Horaires &amp; Contact</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-8 shadow-md border border-bistro-brown/10 text-center">
              <div className="text-5xl mb-4">🕐</div>
              <h3 className="font-cormorant text-bistro-terracotta font-bold text-2xl italic mb-5">Horaires</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Lundi – Dimanche</span><span className="font-semibold text-bistro-espresso">10h – 23h</span></div>
              </div>
              <div className="mt-6 bg-bistro-gold/15 rounded-2xl px-4 py-3 text-bistro-brown font-bold text-sm">
                Ouvert 7j/7 · 10h à 23h
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-md border border-bistro-brown/10 text-center">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="font-cormorant text-bistro-terracotta font-bold text-2xl italic mb-5">Adresse</h3>
              <p className="text-sm leading-relaxed text-gray-600 mb-6">
                Face à ECOBANK<br />Direction Générale<br />
                <strong className="text-bistro-espresso">Ganhi, Cotonou</strong><br />Bénin
              </p>
              <a href="https://maps.google.com/?q=Ganhi+ECOBANK+Cotonou+Benin" target="_blank" rel="noopener noreferrer"
                className="inline-block border border-bistro-brown/30 text-bistro-brown text-sm px-6 py-2.5 rounded-full hover:bg-bistro-cream transition">
                Google Maps →
              </a>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-md border border-bistro-brown/10 text-center">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="font-cormorant text-bistro-terracotta font-bold text-2xl italic mb-5">Contact</h3>
              <p className="text-2xl font-bold text-bistro-espresso mb-2">+229 66 97 40 40</p>
              <p className="text-sm text-gray-400 mb-6">Réservations & renseignements</p>
              <a href="https://wa.me/22966974040" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-7 py-3 rounded-full font-bold text-sm hover:opacity-90 transition shadow-lg">
                <span>💬</span> WhatsApp
              </a>
            </div>
          </div>
          <div className="mt-10 rounded-3xl overflow-hidden border border-bistro-brown/15 shadow-xl">
            <iframe
              title="L'Imprévu sur Google Maps"
              src="https://maps.google.com/maps?q=Ganhi,+Cotonou,+Benin&z=15&output=embed"
              width="100%" height="260"
              style={{ border: 0, display: "block" }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-bistro-charcoal text-white py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <div className="flex items-center gap-3">
              <span className="text-3xl">☕</span>
              <div>
                <div className="font-cormorant font-bold text-2xl italic">L&apos;Imprévu</div>
                <div className="text-bistro-gold text-xs tracking-[0.2em] uppercase">Café · Bistrot · Guesthouse</div>
              </div>
            </div>
            <div className="text-center text-sm text-white/60 space-y-1">
              <p>Face à ECOBANK, Ganhi, Cotonou, Bénin</p>
              <p>+229 66 97 40 40 &nbsp;·&nbsp; 10h – 23h · 7j/7</p>
            </div>
            <div className="flex gap-4">
              <a href="https://wa.me/22966974040" target="_blank" rel="noopener noreferrer"
                className="bg-[#25D366] text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition">
                💬 WhatsApp
              </a>
              <a href="tel:+22966974040"
                className="bg-bistro-gold text-bistro-espresso px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition">
                📞 Appeler
              </a>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center text-white/30 text-xs">
            © 2026 L&apos;Imprévu · Café, Bistrot &amp; Guesthouse · Cotonou, Bénin
          </div>
        </div>
      </footer>

    </div>
  );
}
