'use client';

import Container from '../layout/Container';
import Text from '../ui/Text';

export default function Footer() {
  return (
    <footer className="bg-birch-dark text-white py-12">
      <Container>
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-serif font-semibold mb-4">birch</h3>
            <Text color="light" size="sm">
              Better sleep, better world.
            </Text>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition">Returns</a></li>
              <li><a href="#" className="hover:text-white transition">Warranty</a></li>
              <li><a href="#" className="hover:text-white transition">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition">Reviews</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Certifications & Sustainability</h4>
            <Text color="light" size="sm" className="mb-2">
              Safety first, second, and third.
            </Text>
            <button className="text-birch-green hover:text-green-400 transition text-sm">
              Click to learn more →
            </button>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-xs">
          <p>© 2026 Birch Living. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}