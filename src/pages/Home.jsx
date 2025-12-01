import { useState } from 'react';

// Header Component
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl md:text-3xl font-bold text-green-600">ELEVATE</div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection('home')} className="font-medium text-gray-700 hover:text-green-600 transition">Home</button>
            <button onClick={() => scrollToSection('about')} className="font-medium text-gray-700 hover:text-green-600 transition">About Us</button>
            <button onClick={() => scrollToSection('content')} className="font-medium text-gray-700 hover:text-green-600 transition">Content</button>
            <button onClick={() => scrollToSection('contact')} className="font-medium text-gray-700 hover:text-green-600 transition">Contact</button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-700 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 px-4 rounded text-gray-700 hover:bg-gray-100">Home</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 px-4 rounded text-gray-700 hover:bg-gray-100">About Us</button>
            <button onClick={() => scrollToSection('content')} className="block w-full text-left py-2 px-4 rounded text-gray-700 hover:bg-gray-100">Content</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 px-4 rounded text-gray-700 hover:bg-gray-100">Contact</button>
          </div>
        )}
      </nav>
    </header>
  );
}

// Hero Component
function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-green-500 via-green-600 to-green-700 text-white py-32 md:py-40">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight">ELEVATE</h1>
          <p className="text-2xl md:text-4xl mb-8 font-bold text-green-200">"Empowering LEarners for VAlued Training and Excellence"</p>
          <a href="https://forms.gle/registration/elevateofficialph" target="_blank" rel="noopener noreferrer" 
             className="inline-block bg-green-300 text-gray-900 font-bold py-4 px-12 rounded-full text-lg hover:bg-green-200 transition duration-300 shadow-2xl transform hover:scale-105">
            Register Now
          </a>
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-400">&copy; {new Date().getFullYear()} ELEVATE. All rights reserved.</p>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [showSuccess, setShowSuccess] = useState(false);

  const services = [
    {
      title: 'Professional Training Program',
      description: 'Comprehensive workshops designed to enhance skills in business, management, and leadership.',
      icon: '📚'
    },
    {
      title: 'Certification Courses',
      description: 'Recognized certifications that validate your knowledge and help boost your academic and professional credentials.',
      icon: '🎓'
    },
    {
      title: 'Career Development Sessions',
      description: 'Personal and career growth guidance through mentorship, resume building, and interview preparation.',
      icon: '💼'
    },
    {
      title: 'Internship and Partnership Opportunities',
      description: 'Connecting students and professionals with partner organizations for practical experience and exposure.',
      icon: '🤝'
    },
    {
      title: 'Continuing Professional Development (CPD) Programs',
      description: 'Accredited materials designed to help you stay updated and competitive in your field.',
      icon: '📈'
    }
  ];

  const reviews = [
    { name: 'Maria Santos', review: 'ELEVATE transformed my career! The training programs are top-notch.', rating: 5 },
    { name: 'John Dela Cruz', review: 'The mentorship helped me land my dream job. Highly recommended!', rating: 5 },
    { name: 'Ana Reyes', review: 'Professional, comprehensive, and truly valuable!', rating: 5 }
  ];

  const tools = [
    { name: 'Training', icon: '🎯' },
    { name: 'Resources', icon: '📖' },
    { name: 'Community', icon: '👥' },
    { name: 'Certification', icon: '✅' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields');
      return;
    }
    setShowSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl md:text-6xl font-bold text-center text-gray-900 mb-4">About Us</h2>
          <div className="max-w-4xl mx-auto text-center space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>
              <strong className="text-green-600">ELEVATE</strong> stands for <strong>Empowering LEarners for VAlued Training and Excellence</strong> — a platform built to inspire growth, enhance skills, and shape the future of every learner.
            </p>
            <p>
              At ELEVATE, we believe that education should not stop at the classroom. We are dedicated to bridging the gap between learning and real-world application by providing innovative training programs, career development opportunities, and certifications that truly matter.
            </p>
            <p>
              Whether you're a student seeking advancement, a professional pursuing growth, or an organization aiming to upskill your team, ELEVATE provides the pathway to success.
            </p>
            <p className="text-2xl font-bold text-green-600 pt-4">
              Together, let's rise beyond limits.<br />Together, let's ELEVATE.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-green-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-10 border-t-4 border-green-500">
              <h3 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                To empower learners with valuable training, practical skills, and industry-aligned knowledge that promote professional growth, confidence, and excellence in the business world.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-10 border-t-4 border-green-700">
              <h3 className="text-4xl font-bold text-gray-900 mb-6">Our Vision</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                To become a leading platform in the Philippines for transformative learning and career advancement, inspiring individuals to reach their highest potential and create a future driven by competence, innovation, and excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section - Service Offerings */}
      <section id="content" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl md:text-6xl font-bold text-center text-gray-900 mb-4">Service Offerings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">
            {services.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300 border border-green-100">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample of Work */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-4">Sample of Work</h2>
          <div className="max-w-4xl mx-auto text-center mt-12">
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white border-opacity-20">
              <div className="mb-6">
                <div className="text-7xl mb-4">🏆</div>
              </div>
              <h3 className="text-4xl font-bold mb-6">ELEVATE Certification</h3>
              <p className="text-xl leading-relaxed">
                Get recognized with an ELEVATE Certification—proof of your dedication, mastery, and readiness to succeed. Whether for career advancement or personal growth, this credential demonstrates your commitment to excellence and opens doors to new opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl md:text-6xl font-bold text-center text-gray-900 mb-12">Tools</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {tools.map((tool, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition duration-300">
                <div className="text-5xl mb-3">{tool.icon}</div>
                <p className="font-bold text-gray-900 text-lg">{tool.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Online Reviews */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl md:text-6xl font-bold text-center text-gray-900 mb-12">Online Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{review.review}"</p>
                <p className="font-bold text-gray-900">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Community CTA */}
      <section className="py-20 bg-gradient-to-r from-green-300 to-green-500 text-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Join Our Community Now!</h2>
          <p className="text-xl mb-8 font-semibold">Register today and start your journey towards excellence</p>
          <a href="https://forms.gle/registration/elevateofficialph" target="_blank" rel="noopener noreferrer" 
             className="inline-block bg-gray-900 text-white font-bold py-5 px-14 rounded-full text-xl hover:bg-gray-800 transition duration-300 shadow-2xl transform hover:scale-105">
            Register Here
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl md:text-6xl font-bold text-center text-gray-900 mb-12">Contact Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="text-3xl mr-4">📞</div>
                <div>
                  <p className="font-bold text-xl text-gray-900">Phone</p>
                  <p className="text-lg text-gray-700">+123-456-7890</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="text-3xl mr-4">🌐</div>
                <div>
                  <p className="font-bold text-xl text-gray-900">Website</p>
                  <a href="https://www.elevateofficialph.com" target="_blank" rel="noopener noreferrer" className="text-lg text-green-600 hover:underline">
                    www.elevateofficialph.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="text-3xl mr-4">📍</div>
                <div>
                  <p className="font-bold text-xl text-gray-900">Address</p>
                  <p className="text-lg text-gray-700">
                    173 Gabriela Silang ST., Sta. Cruz, Lubao, Pampanga, Philippines, 2005
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <p className="font-bold text-xl text-gray-900 mb-4">Follow Us</p>
                <div className="flex space-x-4">
                  <a href="https://www.facebook.com/share/elevateofficialph" target="_blank" rel="noopener noreferrer" 
                     className="bg-green-600 text-white p-4 rounded-full hover:bg-green-700 transition">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="https://www.tiktok.com/@elevateofficialph" target="_blank" rel="noopener noreferrer" 
                     className="bg-gray-900 text-white p-4 rounded-full hover:bg-gray-800 transition">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-10 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-900">Send Us a Message</h3>
              
              {showSuccess && (
                <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded">
                  ✓ Message sent successfully!
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-900 font-semibold mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg transition duration-300 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
