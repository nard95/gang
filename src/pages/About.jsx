function About() {
  return (
    <div className="py-20">
      
      {/* About Section */}
      <section className="container mx-auto px-4 mb-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="section-title">About Us</h1>

          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              ELEVATE stands for Empowering LEarners for VAlued Training and Excellence —  
              a platform built to inspire growth, enhance skills, and shape the future of every learner.
            </p>

            <p>
              At ELEVATE, we believe education does not stop in the classroom. We bridge the gap between
              learning and real-world application through innovative training, career development,
              and meaningful certifications.
            </p>

            <p>
              Whether you're a student seeking advancement, a professional pursuing growth, or an
              organization aiming to upskill your team — ELEVATE provides the pathway to success.
            </p>

            <p className="text-xl font-semibold text-primary-600">
              Together, let's rise beyond limits. Together, let's ELEVATE.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-primary-50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              To empower learners with valuable training, practical skills, and industry-aligned knowledge
              that promote professional growth, confidence, and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Vision</h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              To become a leading platform in the Philippines for transformative learning and career
              advancement — inspiring individuals to reach their highest potential through competence,
              innovation, and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">Tools</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: "Training", icon: TrainingIcon },
              { label: "Resources", icon: ResourcesIcon },
              { label: "Community", icon: CommunityIcon },
              { label: "Certification", icon: CertificationIcon }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center hover:shadow-lg transition"
              >
                <item.icon className="w-12 h-12 text-primary-600 mb-3" />
                <p className="text-sm font-medium text-gray-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

// SVG Components Below:
function TrainingIcon(props) {
  return (
    <svg {...props} viewBox="0 0 20 20" fill="currentColor">
      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84..." />
    </svg>
  )
}

function ResourcesIcon(props) {
  return (
    <svg {...props} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M6 2a2 2..." />
    </svg>
  )
}

function CommunityIcon(props) {
  return (
    <svg {...props} viewBox="0 0 20 20" fill="currentColor">
      <path d="M13 6a3 3 0 11-6 0..." />
    </svg>
  )
}

function CertificationIcon(props) {
  return (
    <svg {...props} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M6.267 3.455..." />
    </svg>
  )
}
