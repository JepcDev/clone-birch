'use client';

import Container from '../layout/Container';
import Heading from '../ui/Heading';
import Text from '../ui/Text';
import Button from '../ui/Button';

export default function Warranty() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block px-4 py-1 bg-birch-greenLight rounded-full mb-5">
            <span className="text-birch-green font-semibold text-xs tracking-wide">LIMITED LIFETIME WARRANTY</span>
          </div>
          <Heading level={2} className="text-3xl md:text-4xl mb-4">
            Built to Last, Covered for Life
          </Heading>
          <Text size="lg" className="text-gray-600 mb-6">
            Your mattress is protected against defects in workmanship & materials, so you never have to worry. 
            Warranty claims are simple and straightforward.
          </Text>
          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <Text className="mb-2">
              Email our team at: <strong className="text-birch-green">warranty@birchliving.com</strong>
            </Text>
            <Text size="sm" className="text-gray-500">
              Our typical response time for warranty claims is 3-5 business days
            </Text>
          </div>
          <Button variant="outline">View the full warranty →</Button>
        </div>
      </Container>
    </section>
  );
}