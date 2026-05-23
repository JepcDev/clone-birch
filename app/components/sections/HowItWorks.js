'use client';

import Container from '../layout/Container';

export default function HowItWorks() {
  return (
    <section className="bg-birch-beige py-12 md:py-16">
      <Container>
        
        {/* Título principal - text-2xl */}
        <h2 className="font-serif text-2xl md:text-3xl font-light text-birch-green text-center mb-12 md:mb-16">
          How Do Returns Work?
        </h2>
        
        {/* Grid de 3 columnas - sin bg white */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          
          {/* Paso 1 */}
          <div>
            <div className="font-serif text-3xl md:text-4xl font-light text-birch-green mb-4">1.</div>
            <h3 className="font-serif text-xl md:text-2xl font-light text-birch-green mb-3">
              Request a Return
            </h3>
            <p className="font-serif text-base md:text-lg text-birch-green leading-relaxed">
              Click here to contact our team to request a return within our 120 night sleep trial.
            </p>
          </div>
          
          {/* Paso 2 */}
          <div>
            <div className="font-serif text-3xl md:text-4xl font-light text-birch-green mb-4">2.</div>
            <h3 className="font-serif text-xl md:text-2xl font-light text-birch-green mb-3">
              We'll Organize a Quick Removal & Refund
            </h3>
            <p className="font-serif text-base md:text-lg text-birch-green leading-relaxed mb-3">
              Our sleep experts will reply to you via email within a few business days. We'll help you find a better fit, on us! Or let us know if you'd just like to return and we'll organize a quick refund.
            </p>
            <p className="font-serif text-sm md:text-base text-birch-green/70 italic">
              Note: If you decide to not keep your mattress, we will charge a pickup fee of $99, which will be withheld from your refund.
            </p>
          </div>
          
          {/* Paso 3 */}
          <div>
            <div className="font-serif text-3xl md:text-4xl font-light text-birch-green mb-4">3.</div>
            <h3 className="font-serif text-xl md:text-2xl font-light text-birch-green mb-3">
              We'll Remove Your Mattress
            </h3>
            <p className="font-serif text-base md:text-lg text-birch-green leading-relaxed">
              Don't keep your box, don't lift a finger: our movers will come get your mattress from your room & remove it from your home. Just tell us when you're available, and we'll take care of the rest.
            </p>
          </div>
          
        </div>
      </Container>
    </section>
  );
}