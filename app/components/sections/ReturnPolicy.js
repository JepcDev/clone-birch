'use client';

import Container from '../layout/Container';

export default function ReturnPolicy() {
  return (
    <section className="bg-white">
      {/* Grid: texto izquierda, imagen derecha - SIN padding interno en la imagen */}
      <div className="grid md:grid-cols-2">
        
        {/* Columna izquierda - Texto centrado verticalmente con padding */}
        <div className="flex items-center justify-center py-12 md:py-16 px-6 md:px-10">
          <div className="max-w-md mx-auto text-center">
            
            {/* Título - más grande y centrado */}
            <p className="text-birch-green text-xl md:text-2xl lg:text-3xl leading-relaxed mb-6">
              What is Our Mattress Return & Exchange Policy?
            </p>
            
            {/* Texto normal */}
            <div className="space-y-4 text-birch-green text-base md:text-lg leading-relaxed">
              <p>
                Open up the box, (no need to keep it!) you have 120 nights to try out your mattress. 
                We ask that you take a minimum of 30 nights to adjust to your mattress and break it in.
              </p>
              
              <p>
                If you don't love your mattress after 30 nights, our sleep experts will recommend a better match 
                and organize an exchange of equal or greater value.
              </p>
            </div>
            
            {/* Nota */}
            <p className="text-birch-green/70 text-sm md:text-base italic mt-6 pt-2">
              Note: Foundations, frames, & sleep accessories like pillows and sheets must be returned within 30 days.
            </p>
          </div>
        </div>
        
        {/* Columna derecha - Imagen SIN curvas, ocupa todo el espacio */}
        <div className="h-full">
          <img
            src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop"
            alt="Family sleeping peacefully"
            className="w-full h-full object-cover rounded-none"
          />
        </div>
      </div>
    </section>
  );
}