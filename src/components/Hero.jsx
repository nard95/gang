function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white py-20 md:py-32">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            ELEVATE
          </h1>

          <p className="text-2xl md:text-3xl mb-4 font-semibold">
            "Empowering LEarners for VAlued Training and Excellence"
          </p>

          <p className="text-lg md:text-xl mb-10 text-gray-100 max-w-2xl mx-auto">
            A platform built to inspire growth, enhance skills, and shape the future of every learner.
          </p>

          {/* FIXED BUTTON */}
          <a
            href="https://forms.gle/registration/elevateofficialph"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-primary-600 font-bold py-4 px-10 rounded-lg text-lg hover:bg-gray-100 transition duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            Register Now
          </a>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}

export default Hero
