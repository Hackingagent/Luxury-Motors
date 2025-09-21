import { useState } from 'react'
import './CarShowcase.css'

const CarShowcase = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  
  const cars = [
    {
      id: 1,
      name: "Audi RS7 Sportback",
      category: "sports",
      price: "$114,000",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      features: ["4.0L V8 Twin-Turbo", "591 HP", "0-60 in 3.5s"]
    },
    {
      id: 2,
      name: "BMW 7 Series",
      category: "luxury",
      price: "$86,800",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      features: ["3.0L Inline-6 Turbo", "335 HP", "Luxury Interior"]
    },
    {
      id: 3,
      name: "Mercedes-Benz S-Class",
      category: "luxury",
      price: "$111,000",
      image: "https://images.unsplash.com/photo-1563720223880-4d93eef1f1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      features: ["3.0L Inline-6 Turbo", "429 HP", "Advanced Tech"]
    },
    {
      id: 4,
      name: "Porsche 911 Carrera",
      category: "sports",
      price: "$101,200",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      features: ["3.0L Twin-Turbo Flat-6", "379 HP", "0-60 in 4.0s"]
    },
    {
      id: 5,
      name: "Range Rover Velar",
      category: "suv",
      price: "$56,000",
      image: "https://images.unsplash.com/photo-1567899378494-47b22b31356a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      features: ["2.0L Turbocharged I4", "247 HP", "All-Terrain Capability"]
    },
    {
      id: 6,
      name: "Tesla Model S",
      category: "electric",
      price: "$74,990",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      features: ["Dual Motor AWD", "670 HP", "396 Miles Range"]
    }
  ]

  const categories = [
    { id: 'all', name: 'All Vehicles' },
    { id: 'sports', name: 'Sports' },
    { id: 'luxury', name: 'Luxury' },
    { id: 'suv', name: 'SUV' },
    { id: 'electric', name: 'Electric' }
  ]

  const filteredCars = activeCategory === 'all' 
    ? cars 
    : cars.filter(car => car.category === activeCategory)

  return (
    <section id="showcase" className="showcase">
      <div className="container">
        <h2 className="section-title">Our Premium Collection</h2>
        <p className="section-subtitle">Discover the perfect vehicle that matches your lifestyle</p>
        
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
        
        <div className="cars-grid">
          {filteredCars.map(car => (
            <div key={car.id} className="car-card">
              <div className="car-image">
                <img src={car.image} alt={car.name} />
                <div className="car-overlay">
                  <button className="view-details-btn">View Details</button>
                </div>
              </div>
              <div className="car-info">
                <h3>{car.name}</h3>
                <p className="car-price">{car.price}</p>
                <div className="car-features">
                  {car.features.map((feature, index) => (
                    <span key={index} className="feature-tag">{feature}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CarShowcase