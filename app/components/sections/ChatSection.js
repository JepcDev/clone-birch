'use client';

import Container from '../layout/Container';
import Heading from '../ui/Heading';
import Text from '../ui/Text';
import Button from '../ui/Button';

export default function ChatSection() {
  return (
    <section className="py-16 md:py-20 bg-birch-green">
      <Container className="text-center">
        <Heading level={2} className="text-white mb-4 text-3xl md:text-4xl">
          Chat with a Sleep Expert
        </Heading>
        <Text size="lg" className="text-green-100 mb-6 max-w-2xl mx-auto">
          Not sure what Birch Mattress is right for you? Still have lingering questions? No problem. We're here to help.
        </Text>
        <div className="bg-white/10 rounded-lg p-5 max-w-md mx-auto mb-6">
          <Text className="text-white">
            📅 Mon-Sun: 10am - 10pm ET
          </Text>
          <Text size="sm" className="text-green-200 mt-1">
            Typical response time: 3-5 minutes
          </Text>
        </div>
        <Button variant="primary" className="bg-white text-birch-green hover:bg-gray-100">
          Chat with us →
        </Button>
      </Container>
    </section>
  );
}