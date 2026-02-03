export default function Home() {
  return (
    <div>
      {/* Hero Section - Keep as is or use your preferred image */}
      <section className="relative h-[90vh] flex items-center justify-center">
        <img
          src="https://www.shutterstock.com/image-photo/modern-house-solar-panels-standalone-260nw-2544402937.jpg"
          alt="Premium Modern Rooftop Solar Installation"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-6 max-w-5xl">
          <h1 className="text-5xl md:text-7xl font-black mb-4 drop-shadow-lg">
            Pakistan’s Pioneer Solar Distributor
          </h1>
          <p className="text-2xl md:text-4xl mb-8 font-medium drop-shadow-md">
            Bringing Tier-1 Global Technologies to Pakistan Since 2016
          </p>
          <a
            href="/contact"
            className="bg-solar-gold text-charcoal px-10 py-5 rounded-full text-xl font-bold hover:bg-yellow-500 transition-all shadow-xl"
          >
            Get Free Consultation
          </a>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black mb-12 text-center text-solar-green">Who We Are</h2>
        <p className="text-xl text-center max-w-4xl mx-auto leading-relaxed">
          Mesol Solar, founded in 2016, is Pakistan’s most trusted solar distributor. We pioneered the distribution-led model, introduced Tier-1 brands, and brought industry-first technologies to the market.
        </p>
      </section>

      {/* Product Categories - Only Solar Panels & Inverters */}
      <section className="py-24 bg-white">
        <h2 className="text-4xl font-black mb-12 text-center text-solar-green">Product Categories</h2>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12"> {/* Changed to md:grid-cols-2 since only 2 categories */}
          <div className="bg-off-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all">
            <h3 className="text-2xl font-black mb-4 text-solar-gold">Solar Panels</h3>
            <p>High-efficiency TOPCon, Mono, and Bifacial panels from leading brands.</p>
            <a href="/products" className="block mt-4 text-solar-green font-semibold hover:underline">Explore Panels</a>
          </div>
          <div className="bg-off-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all">
            <h3 className="text-2xl font-black mb-4 text-solar-gold">Solar Inverters</h3>
            <p>Reliable inverters for residential, commercial, and water pumping applications.</p>
            <a href="/products" className="block mt-4 text-solar-green font-semibold hover:underline">Explore Inverters</a>
          </div>
        </div>
      </section>

      {/* Global Brands - All Partners with Your Exact Images */}
<section className="py-24 max-w-7xl mx-auto px-6">
  <h2 className="text-4xl font-black mb-12 text-center text-solar-green">Global Brands We Partner With</h2>
  <div className="grid md:grid-cols-4 gap-12"> {/* 4 columns for better spacing */}
    
    {/* SMA - Size matched */}
    <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all">
      <div className="h-40 flex items-center justify-center mb-4">
        <img 
          src="https://meicosolar.com/wp-content/uploads/2023/08/SMA-1.png" 
          alt="SMA Solar"
          className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all"
        />
      </div>
      <p className="text-lg font-semibold">SMA Solar</p>
    </div>

    {/* Trina Solar - Your exact sent pic */}
    <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all">
      <div className="h-40 flex items-center justify-center mb-4">
        <img 
          src="https://www.trinasolar.com/sites/default/files/styles/image_text_720x611/public/US_VertexDE09_images_01.jpg?itok=tjmhUCOx" 
          alt="Trina Solar Vertex S"
          className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all"
        />
      </div>
      <p className="text-lg font-semibold">Trina Solar</p>
    </div>

    {/* Jinko Solar */}
    <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all">
      <div className="h-40 flex items-center justify-center mb-4">
        <img 
          src="https://image.made-in-china.com/365f3j00WpUvuKnragbR/Jinko-Tiger-Neo-Solar-Module-Panel-575w-580W-585W-590W-Jinko-Monocrystalline-Solar-Panel-Price.webp" 
          alt="Jinko Solar Tiger Neo 575W"
          className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all"
        />
      </div>
      <p className="text-lg font-semibold">Jinko Solar</p>
    </div>

    {/* Astro (Your sent pic) */}
    <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all">
      <div className="h-40 flex items-center justify-center mb-4">
        <img 
          src="https://datsolar.com/wp-content/uploads/2024/06/solar-panel-astronergy-545W-glass-1.jpg" 
          alt="Astroenergy Solar Panel"
          className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all"
        />
      </div>
      <p className="text-lg font-semibold">Astro</p>
    </div>

    {/* Mesol Alpha (Your sent pic) */}
    <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all">
      <div className="h-40 flex items-center justify-center mb-4">
        <img 
          src="https://pbs.twimg.com/media/F0vU5iuaIAA9ahb.jpg" 
          alt="Mesol Alpha Solar Panel"
          className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all"
        />
      </div>
      <p className="text-lg font-semibold">Mesol Alpha</p>
    </div>

    {/* Tongwei (Your sent pic) */}
    <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all">
      <div className="h-40 flex items-center justify-center mb-4">
        <img 
          src="https://www.pretapower.com/wp-content/uploads/2025/08/tongwei-solar-panels-144-cells-575-595W.jpg" 
          alt="Tongwei Solar Panel"
          className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all"
        />
      </div>
      <p className="text-lg font-semibold">Tongwei</p>
    </div>

    {/* Aiko (Your sent pic) */}
    <div className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all">
      <div className="h-40 flex items-center justify-center mb-4">
        <img 
          src="https://www.pscenergy.com.au/wp-content/uploads/content-block-6-scaled.jpg" 
          alt="Aiko Solar Panel"
          className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all"
        />
      </div>
      <p className="text-lg font-semibold">Aiko</p>
    </div>
  </div>
</section>

 
          

      {/* Timeline Teaser */}
      <section className="py-24 bg-white text-center">
        <h2 className="text-4xl font-black mb-8 text-solar-green">Our Journey & Achievements</h2>
        <p className="text-xl mb-8">Discover our industry-first milestones since 2016.</p>
        <a href="/timeline" className="bg-solar-green text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-green-700 transition-all">View Timeline</a>
      </section>

      {/* Why Mesol */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-black mb-12 text-center text-solar-green">Why Mesol Solar</h2>
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-black mb-4 text-solar-gold">Scale & Volume</h3>
            <p>Recognized by global manufacturers for leading volumes in Pakistan.</p>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-4 text-solar-gold">Technical Expertise</h3>
            <p>Industry-first technologies and long-term partnerships.</p>
          </div>
          <div>
            <h3 className="text-2xl font-black mb-4 text-solar-gold">Trust & Quality</h3>
            <p>Honesty, integrity, and sustainability at our core.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-solar-green text-white text-center">
        <h2 className="text-4xl font-black mb-8">Ready to Power Your Future?</h2>
        <a href="/contact" className="bg-solar-gold text-charcoal px-10 py-5 rounded-full text-xl font-bold hover:bg-yellow-500 transition-all">Contact Us Today</a>
      </section>
    </div>
  );
}