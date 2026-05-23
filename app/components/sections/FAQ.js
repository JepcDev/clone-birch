'use client';

import { useState } from 'react';
import Container from '../layout/Container';
import Heading from '../ui/Heading';
import Text from '../ui/Text';

const faqs = [
  {
    question: "Do I need to keep the box? If I have a return, will I need to put the mattress back inside?",
    answer: "Nope! Once your mattress arrives, feel free to dispose of your box. In the case of a return, we'll come collect your mattress. It will not go back into the box."
  },
  {
    question: "What if my mattress arrives damaged?",
    answer: "If your mattress or any other product arrives damaged, please click here to let our team know and we will be happy to help with either a replacement or other solution right away."
  },
  {
    question: "How long does it take to process a return?",
    answer: "If you'd like to return your mattress, our team will be in contact right away to explore your exchange options or to help schedule a pickup of your mattress at your earliest convenience. The returns process typically takes 5-7 business days to complete."
  },
  {
    question: "How long does it take to get a refund?",
    answer: "If you opt to return your mattress, we will just ask for confirmation that your mattress has been picked up and we will issue a refund back to your original method of payment. Refunds typically take 3-5 business days, depending on your method of payment. Note: If you decide to not keep your mattress, we will charge a pickup fee of $99, which will be withheld from your refund."
  },
  {
    question: "Still need help?",
    answer: "Contact our support team and we'll get back to you as soon as possible."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-16 md:py-20 bg-white">
      <Container>
        <Heading level={2} className="text-center mb-12 text-3xl md:text-4xl">
          Frequently Asked Questions
        </Heading>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left px-6 py-4 font-semibold text-gray-800 flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span>{faq.question}</span>
                <span className="text-birch-green text-2xl ml-4">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 pt-2 border-t border-gray-100">
                  <Text className="text-gray-600">{faq.answer}</Text>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}