export default function Timeline() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      {/* Professional Heading */}
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-green drop-shadow-lg tracking-tight">
        Our Journey & Milestones
      </h1>

      {/* Vertical Timeline - Clean & Premium */}
      <div className="relative">
        {/* Center Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-solar-gold to-solar-green rounded-full"></div>

        {/* Timeline Entries */}
        <div className="space-y-24">
          {/* 2016 */}
          <div className="flex items-center justify-between">
            <div className="w-5/12 text-right pr-8">
              <div className="text-6xl font-black text-solar-gold mb-2">2016</div>
              <h3 className="text-2xl font-bold text-charcoal">Mesol Solar Founded</h3>
              <p className="text-gray-700 mt-2">The beginning of Pakistan’s trusted solar distribution journey.</p>
            </div>
            <div className="w-5/12"></div>
          </div>

          {/* 2017 */}
          <div className="flex items-center justify-between flex-row-reverse">
            <div className="w-5/12 text-left pl-8">
              <div className="text-6xl font-black text-solar-gold mb-2">2017</div>
              <h3 className="text-2xl font-bold text-charcoal">Launched Mono Solar Panels</h3>
              <p className="text-gray-700 mt-2">Introduced high-efficiency Mono technology in Pakistan.</p>
            </div>
            <div className="w-5/12"></div>
          </div>

          {/* 2018 */}
          <div className="flex items-center justify-between">
            <div className="w-5/12 text-right pr-8">
              <div className="text-6xl font-black text-solar-gold mb-2">2018</div>
              <h3 className="text-2xl font-bold text-charcoal">Distribution-Led Model</h3>
              <p className="text-gray-700 mt-2">Pioneered the industry-first distribution model.</p>
            </div>
            <div className="w-5/12"></div>
          </div>

          {/* 2019 */}
          <div className="flex items-center justify-between flex-row-reverse">
            <div className="w-5/12 text-left pl-8">
              <div className="text-6xl font-black text-solar-gold mb-2">2019</div>
              <h3 className="text-2xl font-bold text-charcoal">SMA Core 1 Inverter Launch</h3>
              <p className="text-gray-700 mt-2">Introduced advanced inverter technology.</p>
            </div>
            <div className="w-5/12"></div>
          </div>

          {/* 2020 */}
          <div className="flex items-center justify-between">
            <div className="w-5/12 text-right pr-8">
              <div className="text-6xl font-black text-solar-gold mb-2">2020</div>
              <h3 className="text-2xl font-bold text-charcoal">Leading Jinko Partner Award</h3>
              <p className="text-gray-700 mt-2">Recognized as top distributor by Jinko Solar.</p>
            </div>
            <div className="w-5/12"></div>
          </div>

          {/* 2021 */}
          <div className="flex items-center justify-between flex-row-reverse">
            <div className="w-5/12 text-left pl-8">
              <div className="text-6xl font-black text-solar-gold mb-2">2021</div>
              <h3 className="text-2xl font-bold text-charcoal">Multiple Awards & 655W Launch</h3>
              <p className="text-gray-700 mt-2">Awards from Jinko, Trina, LONGi + Pakistan’s largest panel.</p>
            </div>
            <div className="w-5/12"></div>
          </div>

          {/* 2022 */}
          <div className="flex items-center justify-between">
            <div className="w-5/12 text-right pr-8">
              <div className="text-6xl font-black text-solar-gold mb-2">2022</div>
              <h3 className="text-2xl font-bold text-charcoal">N-Type TOPCon & Bifacial Tech</h3>
              <p className="text-gray-700 mt-2">Introduced next-generation solar technologies.</p>
            </div>
            <div className="w-5/12"></div>
          </div>

          {/* 2025 */}
          <div className="flex items-center justify-between flex-row-reverse">
            <div className="w-5/12 text-left pl-8">
              <div className="text-6xl font-black text-solar-gold mb-2">2025</div>
              <h3 className="text-2xl font-bold text-charcoal">Jinko Champion Distributor Award</h3>
              <p className="text-gray-700 mt-2">Recognized as top performer in Pakistan.</p>
            </div>
            <div className="w-5/12"></div>
          </div>
        </div>
      </div>
    </div>
  );
}