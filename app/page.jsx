"use client";
import React from 'react';

export default function Page() {
  const [showCookieConsent, setShowCookieConsent] = React.useState(true);
  
  React.useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (consent) {
      setShowCookieConsent(false);
    }
  }, []);
  
  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowCookieConsent(false);
  };
  
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b" style={{borderColor: '#334155', background: '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">codeothon</h1>
          <div className="flex gap-4 items-center">
            <a href="#features" className="hover:opacity-70 transition">Features</a>
            <a href="#products" className="hover:opacity-70 transition">Products</a>
            <a href="#faq" className="hover:opacity-70 transition">FAQ</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:opacity-90 transition" style={{background: '#8b5cf6'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{background: 'radial-gradient(circle at 50% 50%, #8b5cf6 0%, transparent 70%)'}}></div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">Empower Your Innovation with Codeothon</h1>
            <p className="text-2xl md:text-3xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed">The ultimate platform for managing hackathons, codethons, and coding challenges effortlessly.</p>
            <div className="flex gap-6 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-xl hover:scale-105 transition" style={{background: '#8b5cf6'}}>
                Get Started
              </button>
              <button className="rounded-xl border-2 px-10 py-5 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6">
          <div className="rounded-2xl p-12" style={{background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#8b5cf6'}}>
              10K+
            </div>
            <div className="text-xl opacity-80">Events Hosted</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#8b5cf6'}}>
              50K+
            </div>
            <div className="text-xl opacity-80">Participants</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#8b5cf6'}}>
              100+
            </div>
            <div className="text-xl opacity-80">Countries Reached</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#8b5cf6'}}>
              95%
            </div>
            <div className="text-xl opacity-80">Customer Satisfaction</div>
          </div>
            </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">About Us</h2>
              <p className="text-lg opacity-90 leading-relaxed mb-6">At Codeothon, we believe in the power of collaboration and coding to drive innovation. Founded with the mission to simplify hackathon management, our platform provides tools for organizers to create seamless coding competitions while empowering participants to showcase their skills. Whether you're hosting a corporate event, building community engagement, or encouraging academic competition, Codeothon is your all-in-one solution.</p>
              <div className="rounded-xl p-6 mb-4" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Mission</div><p className="opacity-80">To revolutionize coding competitions by enabling seamless management and inspiring creative breakthroughs.</p></div>
              <div className="rounded-xl p-6" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Vision</div><p className="opacity-80">To be the leading platform that transforms coding talent discovery through intuitive hackathon and codethon management.</p></div>
            </div>
            <div className="rounded-xl p-12 text-center" style={{background: '#1e293b'}}>
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-2xl font-bold mb-3">📋 Easy Event Creation</h3>
            <p className="opacity-80 leading-relaxed">Set up hackathons and coding competitions in minutes with our intuitive event creation wizard.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-2xl font-bold mb-3">🔒 Robust Security</h3>
            <p className="opacity-80 leading-relaxed">Ensure data safety and participant privacy with advanced security protocols.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-3">📊 Real-Time Analytics</h3>
            <p className="opacity-80 leading-relaxed">Track event progress, participant performance, and outcomes in real-time.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🌍</div>
            <h3 className="text-2xl font-bold mb-3">🌍 Global Collaboration</h3>
            <p className="opacity-80 leading-relaxed">Host virtual events and bring coders together from around the world.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-3">🚀 Seamless Integration</h3>
            <p className="opacity-80 leading-relaxed">Integrate with popular coding tools and platforms for a smooth experience.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🛠</div>
            <h3 className="text-2xl font-bold mb-3">🛠 Customizable Templates</h3>
            <p className="opacity-80 leading-relaxed">Use ready-made templates or create your own for branding your events.</p>
          </div>
          </div>
        </section>

        
        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Our Products</h2>
          <p className="text-xl text-center opacity-80 mb-12">Choose the perfect plan for your needs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #8b5cf6'}}>
            <h3 className="text-2xl font-bold mb-2">Codeothon Basic</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#8b5cf6'}}>
              $99
            </div>
            <p className="opacity-80 mb-6">Perfect for small events or beginners exploring hackathon management.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Event setup</span></li><li className="flex items-center gap-2"><span>✓</span><span>Basic analytics</span></li><li className="flex items-center gap-2"><span>✓</span><span>Email support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#8b5cf6'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #8b5cf6'}}>
            <h3 className="text-2xl font-bold mb-2">Codeothon Pro</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#8b5cf6'}}>
              $199
            </div>
            <p className="opacity-80 mb-6">Ideal for larger organizations needing advanced tools and security.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Advanced analytics</span></li><li className="flex items-center gap-2"><span>✓</span><span>Custom branding</span></li><li className="flex items-center gap-2"><span>✓</span><span>Priority support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#8b5cf6'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #8b5cf6'}}>
            <h3 className="text-2xl font-bold mb-2">Codeothon Enterprise</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#8b5cf6'}}>
              Contact for Pricing
            </div>
            <p className="opacity-80 mb-6">Tailored for global corporations hosting large-scale coding competitions.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Dedicated account manager</span></li><li className="flex items-center gap-2"><span>✓</span><span>Full platform integration</span></li><li className="flex items-center gap-2"><span>✓</span><span>24/7 support</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#8b5cf6'}}>
              Get Started
            </button>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-xl text-center opacity-80 mb-12">Don't just take our word for it</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Codeothon has completely transformed the way we manage coding competitions. It's user-friendly and packed with powerful features."</p>
            <div className="font-bold text-lg">Sarah Mitchell</div>
            <div className="opacity-70">Tech Event Organizer</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Participating in Codeothon events has been a game-changer for my career. The platform is seamless and easy to use."</p>
            <div className="font-bold text-lg">James Carter</div>
            <div className="opacity-70">Software Developer</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Codeothon made organizing our hackathon a breeze. The analytics and templates were invaluable!"</p>
            <div className="font-bold text-lg">Emily Jackson</div>
            <div className="opacity-70">Community Manager</div>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to know</p>
          <div>
            
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#8b5cf6'}}>
              What is Codeothon?
            </h3>
            <p className="opacity-80 leading-relaxed">Codeothon is a comprehensive platform for organizing and managing hackathons, codethons, and coding challenges.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#8b5cf6'}}>
              Who can use Codeothon?
            </h3>
            <p className="opacity-80 leading-relaxed">Codeothon is designed for corporate organizers, academic institutions, and community leaders hosting coding events.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#8b5cf6'}}>
              Can I host virtual events?
            </h3>
            <p className="opacity-80 leading-relaxed">Absolutely! Codeothon supports virtual events, allowing participants from around the world to join seamlessly.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#8b5cf6'}}>
              Is Codeothon secure?
            </h3>
            <p className="opacity-80 leading-relaxed">Yes, we prioritize security and implement advanced measures to protect participant data and event details.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#8b5cf6'}}>
              What support options are available?
            </h3>
            <p className="opacity-80 leading-relaxed">We offer email support for Basic plans, priority support for Pro plans, and dedicated account management for Enterprise customers.</p>
          </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12" style={{background: '#1e293b'}}>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold">Name</label>
                  <input type="text" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your name" />
                </div>
                <div>
                  <label className="block mb-2 font-semibold">Email</label>
                  <input type="email" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block mb-2 font-semibold">Message</label>
                <textarea rows="5" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="w-full rounded-lg px-8 py-4 text-lg font-bold shadow-lg hover:opacity-90 transition" style={{background: '#8b5cf6'}}>
                Send Message
              </button>
            </form>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center" style={{background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)'}}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <button className="rounded-xl px-10 py-4 text-lg font-bold shadow-2xl hover:scale-105 transition" style={{background: 'white', color: '#8b5cf6'}}>
              Get Started
            </button>
          </div>
        </section>
      </main>
      
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-6" style={{background: '#1e293b', borderTop: '1px solid #334155'}}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-90">
              🍪 We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold hover:opacity-90 transition" style={{background: '#8b5cf6'}}>
                Accept
              </button>
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold border hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">codeothon</h3>
              <p className="opacity-70">code for best</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="opacity-70">varshivarshith77@gmail.com</p>
              <p className="opacity-70">+1 (555) 123-4567</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition">Twitter</a>
                <a href="#" className="hover:opacity-70 transition">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p>© 2024 codeothon • Built with AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}