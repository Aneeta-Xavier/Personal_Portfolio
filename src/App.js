import React, { useState } from 'react';
import { ArrowLeft, Mail, Linkedin, Github, Users, DollarSign, Award, Mic, ChevronDown } from 'lucide-react';

const AneetaPortfolio = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = {
    enterprise: {
      password: 'client2024',
      title: 'Enterprise AI Implementation',
      client: 'Fortune 500 Retail Company',
      challenge: 'Manual inventory management causing $2M annual losses',
      solution: 'Developed predictive AI system with 94% accuracy',
      impact: '40% reduction in waste, $800K annual savings',
      tech: 'Python, TensorFlow, AWS, React'
    },
    healthcare: {
      password: 'health123',
      title: 'Healthcare ML Platform',
      client: 'Regional Hospital Network',
      challenge: 'Inefficient patient flow causing 3-hour wait times',
      solution: 'Built ML model predicting patient volume and optimizing staff allocation',
      impact: 'Reduced wait times by 65%, improved patient satisfaction by 40%',
      tech: 'Python, Scikit-learn, PostgreSQL, Docker'
    }
  };

  const publicProjects = [
    {
      title: 'AI-Powered Customer Insights',
      description: 'Developed NLP model analyzing 100K+ customer reviews',
      impact: 'Improved product development cycle by 30%',
      category: 'ai'
    },
    {
      title: 'Supply Chain Optimization',
      description: 'Built predictive model for demand forecasting',
      impact: 'Reduced inventory costs by 25%',
      category: 'optimization'
    },
    {
      title: 'Real-time Fraud Detection',
      description: 'Implemented ML system detecting fraudulent transactions',
      impact: 'Prevented $1.2M in potential losses',
      category: 'ai'
    },
    {
      title: 'Marketing Attribution Model',
      description: 'Created multi-touch attribution system',
      impact: 'Increased marketing ROI by 45%',
      category: 'analytics'
    }
  ];

  const testimonials = [
    {
      quote: "Aneeta transformed our data strategy. Her AI solution saved us millions.",
      author: "CTO, Fortune 500 Company",
      rating: 5
    },
    {
      quote: "Exceptional problem-solver who delivers real business value.",
      author: "VP of Operations, Healthcare Network",
      rating: 5
    },
    {
      quote: "Her data insights revolutionized our marketing approach.",
      author: "CMO, E-commerce Platform",
      rating: 5
    }
  ];

  const handlePasswordSubmit = (projectKey) => {
    if (password === projects[projectKey].password) {
      setIsAuthenticated({ ...isAuthenticated, [projectKey]: true });
      setPassword('');
    } else {
      alert('Incorrect password');
    }
  };

  const filteredProjects = selectedCategory === 'all' 
    ? publicProjects 
    : publicProjects.filter(p => p.category === selectedCategory);

  if (currentPage === 'home') {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {/* Hero Section */}
        <div style={{ padding: '60px 20px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px' }}>
            Aneeta Xavier
          </h1>
          <p style={{ fontSize: '24px', marginBottom: '40px', opacity: 0.9 }}>
            Data Scientist & AI Solutions Architect
          </p>
          <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto 40px', lineHeight: '1.6' }}>
            Transforming businesses through intelligent data solutions. 
            Specialized in machine learning, predictive analytics, and AI implementation.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => setCurrentPage('projects')}
              style={{ padding: '12px 30px', fontSize: '16px', background: 'white', color: '#667eea', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              View Projects
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              style={{ padding: '12px 30px', fontSize: '16px', background: 'transparent', color: 'white', border: '2px solid white', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Get In Touch
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '40px 20px', backdropFilter: 'blur(10px)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', textAlign: 'center' }}>
            <div>
              <Users size={40} style={{ margin: '0 auto 10px' }} />
              <h3 style={{ fontSize: '32px', margin: '10px 0' }}>50+</h3>
              <p>Clients Served</p>
            </div>
            <div>
              <DollarSign size={40} style={{ margin: '0 auto 10px' }} />
              <h3 style={{ fontSize: '32px', margin: '10px 0' }}>$10M+</h3>
              <p>Value Generated</p>
            </div>
            <div>
              <Award size={40} style={{ margin: '0 auto 10px' }} />
              <h3 style={{ fontSize: '32px', margin: '10px 0' }}>95%</h3>
              <p>Success Rate</p>
            </div>
            <div>
              <Mic size={40} style={{ margin: '0 auto 10px' }} />
              <h3 style={{ fontSize: '32px', margin: '10px 0' }}>20+</h3>
              <p>Speaking Events</p>
            </div>
          </div>
        </div>

        {/* Services */}
        <div style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '36px', textAlign: 'center', marginBottom: '40px' }}>Services</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {[
              { title: 'Machine Learning Solutions', desc: 'Custom ML models tailored to your business needs' },
              { title: 'Data Strategy Consulting', desc: 'Comprehensive data transformation roadmaps' },
              { title: 'AI Implementation', desc: 'End-to-end AI system deployment and integration' },
              { title: 'Predictive Analytics', desc: 'Forecasting models for better decision making' }
            ].map((service, i) => (
              <div key={i} style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '30px', borderRadius: '10px', backdropFilter: 'blur(10px)' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>{service.title}</h3>
                <p style={{ lineHeight: '1.6', opacity: 0.9 }}>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '60px 20px' }}>
          <h2 style={{ fontSize: '36px', textAlign: 'center', marginBottom: '40px' }}>Client Testimonials</h2>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {testimonials.map((test, i) => (
              <div key={i} style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '30px', borderRadius: '10px' }}>
                <div style={{ marginBottom: '10px' }}>
                  {[...Array(test.rating)].map((_, j) => (
                    <span key={j} style={{ color: '#ffd700', fontSize: '20px' }}>★</span>
                  ))}
                </div>
                <p style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '20px', fontStyle: 'italic' }}>
                  "{test.quote}"
                </p>
                <p style={{ fontWeight: 'bold' }}>— {test.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'projects') {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', fontFamily: 'system-ui, -apple-system, sans-serif', padding: '40px 20px' }}>
        <button onClick={() => setCurrentPage('home')} style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '16px', cursor: 'pointer', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ArrowLeft size={20} /> Back to Home
        </button>
        
        <h1 style={{ fontSize: '36px', marginBottom: '40px', textAlign: 'center' }}>Portfolio Projects</h1>

        {/* Category Filter */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ padding: '10px 20px', fontSize: '16px', borderRadius: '5px', background: 'white', color: '#667eea', border: 'none', cursor: 'pointer' }}
          >
            <option value="all">All Projects</option>
            <option value="ai">AI/ML</option>
            <option value="analytics">Analytics</option>
            <option value="optimization">Optimization</option>
          </select>
        </div>

        {/* Public Projects */}
        <div style={{ maxWidth: '1200px', margin: '0 auto 60px' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '30px' }}>Public Case Studies</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {filteredProjects.map((project, i) => (
              <div key={i} style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '30px', borderRadius: '10px', backdropFilter: 'blur(10px)' }}>
                <h3 style={{ fontSize: '22px', marginBottom: '15px' }}>{project.title}</h3>
                <p style={{ marginBottom: '15px', lineHeight: '1.6' }}>{project.description}</p>
                <p style={{ fontWeight: 'bold', color: '#90EE90' }}>Impact: {project.impact}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Protected Projects */}
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '28px', marginBottom: '30px' }}>Protected Case Studies</h2>
          <p style={{ marginBottom: '30px', opacity: 0.9 }}>These detailed case studies require a password (provided to potential clients)</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
            {Object.entries(projects).map(([key, project]) => (
              <div key={key} style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '30px', borderRadius: '10px', backdropFilter: 'blur(10px)' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '20px' }}>{project.title}</h3>
                
                {!isAuthenticated[key] ? (
                  <div>
                    <p style={{ marginBottom: '20px', opacity: 0.9 }}>This case study contains confidential client information.</p>
                    <input
                      type="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      style={{ padding: '10px', fontSize: '16px', borderRadius: '5px', border: 'none', marginRight: '10px', width: '200px' }}
                    />
                    <button 
                      onClick={() => handlePasswordSubmit(key)}
                      style={{ padding: '10px 20px', fontSize: '16px', background: 'white', color: '#667eea', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                      Unlock
                    </button>
                  </div>
                ) : (
                  <div>
                    <div style={{ marginBottom: '20px' }}>
                      <h4 style={{ color: '#90EE90', marginBottom: '10px' }}>Client:</h4>
                      <p>{project.client}</p>
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                      <h4 style={{ color: '#90EE90', marginBottom: '10px' }}>Challenge:</h4>
                      <p>{project.challenge}</p>
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                      <h4 style={{ color: '#90EE90', marginBottom: '10px' }}>Solution:</h4>
                      <p>{project.solution}</p>
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                      <h4 style={{ color: '#90EE90', marginBottom: '10px' }}>Impact:</h4>
                      <p>{project.impact}</p>
                    </div>
                    <div>
                      <h4 style={{ color: '#90EE90', marginBottom: '10px' }}>Technologies:</h4>
                      <p>{project.tech}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'contact') {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', fontFamily: 'system-ui, -apple-system, sans-serif', padding: '40px 20px' }}>
        <button onClick={() => setCurrentPage('home')} style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '16px', cursor: 'pointer', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ArrowLeft size={20} /> Back to Home
        </button>
        
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: '36px', marginBottom: '40px' }}>Get In Touch</h1>
          
          <p style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '40px' }}>
            I'm always interested in discussing new opportunities and challenging data science projects. 
            Let's explore how I can help transform your business with data-driven solutions.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
            <a href="mailto:aneeta@aneetaxavier.com" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white', textDecoration: 'none', fontSize: '18px', padding: '15px 30px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '10px', backdropFilter: 'blur(10px)' }}>
              <Mail size={24} /> aneeta@aneetaxavier.com
            </a>
            
            <a href="https://linkedin.com/in/aneetaxavier" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white', textDecoration: 'none', fontSize: '18px', padding: '15px 30px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '10px', backdropFilter: 'blur(10px)' }}>
              <Linkedin size={24} /> LinkedIn Profile
            </a>
            
            <a href="https://github.com/aneetaxavier" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white', textDecoration: 'none', fontSize: '18px', padding: '15px 30px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '10px', backdropFilter: 'blur(10px)' }}>
              <Github size={24} /> GitHub Projects
            </a>
          </div>

          <div style={{ marginTop: '60px', padding: '30px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '10px', backdropFilter: 'blur(10px)' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '20px' }}>Consultation Services</h2>
            <ul style={{ textAlign: 'left', lineHeight: '2', fontSize: '16px', listStyle: 'none', padding: 0 }}>
              <li>✓ Data Strategy Assessment</li>
              <li>✓ AI Readiness Evaluation</li>
              <li>✓ Custom ML Model Development</li>
              <li>✓ Team Training & Workshops</li>
              <li>✓ Long-term Partnership Programs</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }
};

export default AneetaPortfolio;