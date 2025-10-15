import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface HeroProps {
  onShopNow: () => void;
}

interface HeroImage {
  id: string;
  url: string;
  createdAt: string;
}

export function Hero({ onShopNow }: HeroProps) {
  const [heroImages] = useLocalStorage<HeroImage[]>('hero-images', [
    {
      id: '1',
      url: 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=1200',
      createdAt: '2024-01-01'
    },
    {
      id: '2',
      url: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200',
      createdAt: '2024-01-02'
    },
    {
      id: '3',
      url: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=1200',
      createdAt: '2024-01-03'
    }
  ]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length === 0) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroImages.length
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);

  if (heroImages.length === 0) {
    return (
      <div className="relative h-96 bg-gray-200 flex items-center justify-center">
        <p className="text-gray-500">No hero images available</p>
      </div>
    );
  }

  return (
    <div className="relative h-96 overflow-hidden">
      <div 
        className="w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${heroImages[currentImageIndex]?.url})`
        }}
      >
        {/* Optional overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        
      </div>

      {/* Image indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}