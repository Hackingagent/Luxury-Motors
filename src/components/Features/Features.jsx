import './Features.css'

const Features = () => {
  const features = [
    {
      icon: "⚡",
      title: "Fast Delivery",
      description: "Get your dream car delivered to your doorstep in record time with our expedited delivery service."
    },
    {
      icon: "🛡️",
      title: "Extended Warranty",
      description: "Drive with peace of mind knowing your vehicle is protected by our comprehensive warranty coverage."
    },
    {
      icon: "🔧",
      title: "Premium Service",
      description: "Our certified technicians provide exceptional maintenance and repair services using genuine parts."
    },
    {
      icon: "💰",
      title: "Flexible Financing",
      description: "Customized financing options tailored to your budget with competitive rates and flexible terms."
    }
  ]

  return (
    <section id="features" className="features">
      <div className="container">
        <h2 className="section-title">Why Choose Us</h2>
        <p className="section-subtitle">Experience the difference of premium automotive service</p>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features