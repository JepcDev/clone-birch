'use client';

import Container from '../layout/Container';

export default function Header() {
  return (
    <header className="bg-birch-navy py-3">
      <Container>
        <div className="flex items-center justify-center space-x-2 md:space-x-4">
          <span className="text-sm md:text-base text-white">
            <strong className="font-bold text-white">Memorial Day Sale:</strong> 25% off sitewide (Ends 5/25)
          </span>
          <button className="text-sm md:text-base font-semibold text-white hover:underline transition">
            View Offer *
          </button>
        </div>
      </Container>
    </header>
  );
}