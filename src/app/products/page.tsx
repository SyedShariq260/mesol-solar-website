export default function Products() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      {/* Professional Heading */}
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-green drop-shadow-lg tracking-tight">
        Our Premium Solar Solutions
      </h1>

      {/* Solar Panels */}
      <h2 className="text-4xl font-black mb-12 text-center text-solar-gold">
        Solar Panels
      </h2>

      <div className="grid md:grid-cols-3 gap-12 mb-24">
        {/* Jinko */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center">
          <img
            src="https://image.made-in-china.com/365f3j00WpUvuKnragbR/Jinko-Tiger-Neo-Solar-Module-Panel-575w-580W-585W-590W-Jinko-Monocrystalline-Solar-Panel-Price.webp"
            alt="Jinko Solar 585W to 720W"
            className="mx-auto mb-6 h-48 object-contain rounded-lg"
          />
          <h3 className="text-2xl font-bold mb-4 text-solar-gold">
            Jinko 585W to 720W
          </h3>
          <p className="mb-6">
            High-efficiency Tiger Neo N-Type series
          </p>

          {/* ✅ UPDATED LINK ONLY */}
          <a
            href="/datasheets/jinko"
            className="text-solar-green font-semibold hover:underline"
          >
            View Datasheet
          </a>
        </div>

        {/* Trina */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center">
          <img
            src="https://www.trinasolar.com/sites/default/files/styles/image_text_720x611/public/US_VertexDE09_images_01.jpg?itok=tjmhUCOx"
            alt="Trina Solar 585W to 720W"
            className="mx-auto mb-6 h-48 object-contain rounded-lg"
          />
          <h3 className="text-2xl font-bold mb-4 text-solar-gold">
            Trina 585W to 720W
          </h3>
          <p className="mb-6">
            Vertex series high power output
          </p>
          <a
            href="/datasheets/trina-vertex.pdf"
            target="_blank"
            className="text-solar-green font-semibold hover:underline"
          >
            View Datasheet
          </a>
        </div>

        {/* Astro */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center">
          <img
            src="https://datsolar.com/wp-content/uploads/2024/06/solar-panel-astronergy-545W-glass-1.jpg"
            alt="Astro 585W to 590W"
            className="mx-auto mb-6 h-48 object-contain rounded-lg"
          />
          <h3 className="text-2xl font-bold mb-4 text-solar-gold">
            Astro 585W to 590W
          </h3>
          <p className="mb-6">
            Reliable high-efficiency panels
          </p>
          <a
            href="/datasheets/astro-585-590w.pdf"
            target="_blank"
            className="text-solar-green font-semibold hover:underline"
          >
            View Datasheet
          </a>
        </div>

        {/* Mesol Alpha */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center">
          <img
            src="https://pbs.twimg.com/media/F0vU5iuaIAA9ahb.jpg"
            alt="Mesol Alpha 585W to 720W"
            className="mx-auto mb-6 h-48 object-contain rounded-lg"
          />
          <h3 className="text-2xl font-bold mb-4 text-solar-gold">
            Mesol Alpha 585W to 720W
          </h3>
          <p className="mb-6">
            Proprietary high-performance series
          </p>
          <a
            href="/datasheets/mesol-alpha.pdf"
            target="_blank"
            className="text-solar-green font-semibold hover:underline"
          >
            View Datasheet
          </a>
        </div>

        {/* Tongwei */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center">
          <img
            src="https://www.pretapower.com/wp-content/uploads/2025/08/tongwei-solar-panels-144-cells-575-595W.jpg"
            alt="Tongwei 605W to 620W"
            className="mx-auto mb-6 h-48 object-contain rounded-lg"
          />
          <h3 className="text-2xl font-bold mb-4 text-solar-gold">
            Tongwei 605W to 620W
          </h3>
          <p className="mb-6">
            Advanced N-Type panels
          </p>
          <a
            href="/datasheets/tongwei-605-620w.pdf"
            target="_blank"
            className="text-solar-green font-semibold hover:underline"
          >
            View Datasheet
          </a>
        </div>

        {/* Aiko */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center">
          <img
            src="https://cdn.enfsolar.com/Product/logo/Crystalline/6523ad4c6ef07.jpg"
            alt="Aiko 590W to 635W"
            className="mx-auto mb-6 h-48 object-contain rounded-lg"
          />
          <h3 className="text-2xl font-bold mb-4 text-solar-gold">
            Aiko 590W to 635W
          </h3>
          <p className="mb-6">
            Innovative ABC technology panels
          </p>
          <a
            href="/datasheets/aiko-590-635w.pdf"
            target="_blank"
            className="text-solar-green font-semibold hover:underline"
          >
            View Datasheet
          </a>
        </div>
      </div>

      {/* Solar Inverters */}
      <h2 className="text-4xl font-black mt-24 mb-12 text-center text-solar-gold">
        Solar Inverters
      </h2>

      <div className="grid md:grid-cols-2 gap-12">
        {/* SMA */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center">
          <img
            src="https://cdn.sma.de/fileadmin/_processed_/7/3/csm_SMA-Sunny-Central-2750-EV-US-1170x656_9739377e5d.jpg"
            alt="SMA Sunny Central 110kW Inverter"
            className="mx-auto mb-6 h-64 object-contain rounded-lg"
          />
          <h3 className="text-2xl font-bold mb-4 text-solar-gold">
            SMA 110 kW
          </h3>
          <p className="mb-6">
            High-performance utility-scale inverter
          </p>
          <a
            href="/datasheets/sma-110kw.pdf"
            target="_blank"
            className="text-solar-green font-semibold hover:underline"
          >
            View Datasheet
          </a>
        </div>

        {/* Chint */}
        <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all text-center">
          <img
            src="https://sunergyx.com/wp-content/uploads/2024/10/Chint-inverters.jpg"
            alt="CHINT 20kW Inverter"
            className="mx-auto mb-6 h-64 object-contain rounded-lg"
          />
          <h3 className="text-2xl font-bold mb-4 text-solar-gold">
            CHINT 20 kW
          </h3>
          <p className="mb-6">
            Reliable three-phase string inverter
          </p>
          <a
            href="/datasheets/chint-20kw.pdf"
            target="_blank"
            className="text-solar-green font-semibold hover:underline"
          >
            View Datasheet
          </a>
        </div>
      </div>
    </div>
  );
}

