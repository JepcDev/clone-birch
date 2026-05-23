'use client';

import Container from '../layout/Container';
import Heading from '../ui/Heading';
import Text from '../ui/Text';

const testimonials = [
  {
    name: "Malia N.",
    text: "Great customer service. Great and healthy mattresses. I was so impressed with the company. I was worried about the money, but Birch backs it up with a guarantee if you don't like it. Worth the money because the mattresses are amazing and the customer service is excellent too. It's a win no matter what!",
    rating: 5
  },
  {
    name: "Rita M.",
    text: "Thank you for your courtesy and prompt response. Totally unexpected and very much appreciated. I really appreciated your customer service and eagerness to help. Thank you very much for everything.",
    rating: 5
  },
  {
    name: "Mark W.",
    text: "Quick fix to my problem. Very attentive and eager to help. Very happy with your customer service and concern. Thx so much! Love the mattress too!",
    rating: 5
  },
  {
    name: "Jonathan R.",
    text: "Not only do we LOVE our Birch mattress, we love the customer service that this company provides and follows through on. Thank you Birch for being a company that truly stands behind their products.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-20 bg-birch-beige">
      <Container>
        <Heading level={2} className="text-center mb-12 text-3xl md:text-4xl">
          Don't Just Take Our Word For It...
        </Heading>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 md:p-8 rounded-xl shadow-sm">
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-500 text-xl">★</span>
                ))}
              </div>
              <Text className="italic text-gray-700 mb-4">
                "{testimonial.text}"
              </Text>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">Birch Customer</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}