export default function AboutPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold text-white mb-6">
            About BullDOGMATT!
          </h1>
          {/* <p className="text-xl text-gray-400">
            A 10-year proven system for transforming lives through integrated personal development.
          </p> */}
        </div>
      </section>

      {/* Hero Section2 */}
      <section className="relative pt-20 pb-12 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-sans font-bold text-white mb-6 tracking-tight">
            THE UNPARALLELED
            <br />
            GUARDIAN OF WELLNESS
          </h1>
          <div className="flex items-center justify-center gap-8 my-8">
            <div className="w-12 h-px bg-gray-100"></div>
            <div className="w-12 h-px bg-gray-100"></div>
          </div>
          <p className="text-lg text-gray-100 max-w-2xl mx-auto leading-relaxed font-sans">
            Built on a vision of holistic health, our wellness platform conjures
            a panoply of transformative experiences designed to indulge and
            forge unforgettable journeys toward optimal living.
          </p>
        </div>
      </section>

      {/* Monumental Vision Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-px bg-gray-400"></div>
                <h2 className="text-2xl md:text-3xl font-sans font-bold text-gray-800 tracking-wide">
                  A MONUMENTAL VISION
                </h2>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg mb-6 font-sans">
                Born from a passion for transformative health, our founder
                envisioned a comprehensive wellness ecosystem. What began as a
                personal mission to optimize every dimension of human potential
                evolved into a holistic platform integrating nutrition science,
                mental wellness, physical fitness, and longevity research.
              </p>
              <p className="text-gray-600 leading-relaxed font-sans">
                Today, our integrated approach combines proven methodologies
                from behavioral science, sports physiology, and nutritional
                excellence—distilled into accessible systems that empower
                individuals to achieve their highest potential across all life
                domains.
              </p>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden shadow-xl aspect-square md:aspect-auto h-80 md:h-full">
                <img
                  src="/BullDogmatHero.jpg"
                  alt="Wellness Expert"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-extrabold text-white mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              HI, I'M BullDOGMAT! My mission is simple: to empower individuals
              to build a stronger mind, healthier body, and balanced life
              through science-backed nutrition, mindful practices, and
              sustainable lifestyle systems. I aim to simplify wellness by
              combining cognitive health, emotional wellbeing, fitness,
              supplements, and personal transformation—so you can unlock
              longevity, confidence, and peak performance.
            </p>
          </div>

          <div className="mb-16">
            <h2 className="text-4xl font-extrabold text-white mb-6">
              The Story
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed mb-4">
              It all began with a passion for understanding how food, mindset,
              and movement shape the quality of our lives. Over the years, I
              explored nutrition science, mental health tools, fitness methods,
              and bio-hacking principles to rebuild my own lifestyle—naturally
              and sustainably.
            </p>
            <p className="text-xl text-gray-400 leading-relaxed">
              Today, BullDOGMAT exists to guide others on that same
              transformative journey. From tailored nutrition to mindset work,
              fitness, martial arts discipline, and powerful supplements, every
              pillar is designed to help you become the strongest version of
              yourself—inside and out.
            </p>
          </div>

          {/* <div className="mb-16">
            <h2 className="text-4xl font-extrabold text-white mb-6">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-800 p-6 rounded-2xl border border-blue-400/20">
                <h3 className="text-2xl font-bold text-blue-400 mb-3">
                  Science-Backed
                </h3>
                <p className="text-gray-400">
                  Every recommendation is grounded in peer-reviewed research and
                  real-world results.
                </p>
              </div>
              <div className="bg-gray-800 p-6 rounded-2xl border border-blue-400/20">
                <h3 className="text-2xl font-bold text-blue-400 mb-3">
                  Actionable
                </h3>
                <p className="text-gray-400">
                  Theory means nothing without execution. We focus on practical
                  systems you can implement today.
                </p>
              </div>
              <div className="bg-gray-800 p-6 rounded-2xl border border-blue-400/20">
                <h3 className="text-2xl font-bold text-blue-400 mb-3">
                  Holistic
                </h3>
                <p className="text-gray-400">
                  Peak performance requires integration across all life
                  domains—mind, body, and spirit.
                </p>
              </div>
            </div>
          </div> */}
        </div>
      </section>
    </main>
  );
}
