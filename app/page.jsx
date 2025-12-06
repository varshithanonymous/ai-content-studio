export default function Home() {
  return (
    <>
      <nav>
        <div className="container">
          <h2>AI Content Studio</h2>
        </div>
      </nav>

      <div className="hero">
        <div>
          <h1>AI Content Studio</h1>
          <p>Experience the power of AI to generate unique text and stunning visuals in seconds.</p>
          <a href="#contact" className="btn">Get Started</a>
        </div>
      </div>

      <section>
        <div className="container">
          <h2>Features</h2>
          <div className="grid">
            <div className="card"><h3>Easy Authentication</h3><p>Sign up and log in effortlessly with secure access.</p></div>
        <div className="card"><h3>AI-Powered Text</h3><p>Generate high-quality text content with a simple prompt.</p></div>
        <div className="card"><h3>Image Generation</h3><p>Create stunning AI-generated visuals tailored to your needs.</p></div>
        <div className="card"><h3>Token-Based Usage</h3><p>Track and manage your daily token-based API usage.</p></div>
        <div className="card"><h3>Chat History</h3><p>Access all past AI-generated text and images easily.</p></div>
        <div className="card"><h3>Responsive Design</h3><p>Enjoy a polished UI optimized for all device sizes.</p></div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <h2>Our Services</h2>
          <div className="grid">
            <div className="card"><h3>Text Generation</h3><p>Transform your ideas into engaging, high-quality written content.</p></div>
        <div className="card"><h3>Image Generation</h3><p>Produce AI-driven visuals for personal or professional use.</p></div>
        <div className="card"><h3>Token Management</h3><p>Monitor and control your API usage with a token-based system.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2>What People Say</h2>
          <div className="grid">
            <div className="card testimonial"><p>"This app completely transformed how I create content for my projects!"</p><h4>Jane Doe</h4><span>Content Creator</span></div>
        <div className="card testimonial"><p>"The AI-generated images are spot-on and save me so much time."</p><h4>John Smith</h4><span>Graphic Designer</span></div>
        <div className="card testimonial"><p>"The token system is perfect for managing my team's usage efficiently."</p><h4>Emily White</h4><span>Entrepreneur</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="about">
            <h2>About Us</h2>
            <p>AI Content Studio empowers creators to generate high-quality text and visuals effortlessly. With secure authentication, token-based usage, and chat history, it's the ultimate productivity tool.</p>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="cta">
            <h2>Start creating with AI today!</h2>
            <a href="#" className="btn">Contact Us</a>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2024 AI Content Studio. All rights reserved.</p>
      </footer>
    </>
  );
}