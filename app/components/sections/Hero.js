'use client';

export default function Hero() {
  return (
    <section className="bg-birch-beige">
      
      {/* Imagen - con padding lateral de 16px */}
      <div className="w-full px-4 pt-3 md:pt-5">
        <div className="w-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1600&h=350&fit=crop"
            alt="Family sleeping peacefully"
            className="w-full h-auto object-cover rounded-sm"
            style={{ 
              aspectRatio: '16/5', 
              objectFit: 'cover',
              maxHeight: '300px'
            }}
          />
        </div>
      </div>

      {/* Contenido de texto - con padding lateral de 16px */}
      <div className="text-center py-5 md:py-6 px-4">
        
        {/* Título - línea 1 */}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-4xl font-light text-birch-green leading-tight">
          The Better With Birch
        </h1>
        
        {/* Título - línea 2 */}
        <h2 className="font-serif text-4xl md:text-5xl lg:text-4xl font-light text-birch-green leading-tight mt-1">
          Guarantee
        </h2>
        
        {/* Subtítulo */}
        <p className="text-sm md:text-base text-birch-green font-light max-w-2xl mx-auto mt-4">
          Rest easy with seamless returns and exchanges
        </p>
      </div>
    </section>
  );
}