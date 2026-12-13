import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is Tab Ogaal?",
    answer:
      "Tab Ogaal is a technology solutions provider focused on delivering innovative software, digital acceleration, and tailored platforms to help businesses grow efficiently.",
  },
  {
    question: "What services does Tab Ogaal offer?",
    answer:
      "We offer custom software development, digital strategy, secure and scalable platforms, and we partner closely with you.",
  },
  {
    question: "Who can benefit from Tab Ogaal’s solutions?",
    answer:
      "Any business or organization looking to enhance their digital presence, automate workflows, or develop secure and scalable software can benefit from our services.",
  },
  {
    question: "How secure are your solutions?",
    answer:
      "Security is a top priority. All our platforms are designed with enterprise-grade security standards to ensure your data and users are fully protected.",
  },
  {
    question: "How long does it take to implement a project?",
    answer:
      "Timelines vary based on project complexity. Small projects may take a few weeks, while larger platforms may take several months. A detailed project plan is provided upfront.",
  },
  {
    question: "Can Tab Ogaal integrate with existing systems?",
    answer:
      "Yes! Our solutions integrate seamlessly with your existing tools and systems, ensuring minimal disruption and maximum efficiency.",
  },
  {
    question: "Do you offer support after deployment?",
    answer:
      "Absolutely. We provide ongoing support and maintenance to ensure your platform runs smoothly and adapts to future needs.",
  },
  {
    question: "What makes Tab Ogaal different from other software providers?",
    answer:
      "We combine innovation, security, and collaboration. Our solutions are designed to accelerate growth, improve efficiency, and deliver real business impact.",
  },
  {
    question: "Can I request a custom feature or solution?",
    answer:
      "Yes! We build custom features tailored to your business requirements, ensuring your solution is truly unique.",
  },
  {
    question: "How do I get started with Tab Ogaal?",
    answer:
      "Reach out to us via our contact form or email. We will schedule a consultation to understand your needs and provide a tailored solution.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-black text-[#c8b4a0] py-20 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-light mb-6 text-center text-[#e6e1d7]">
          Frequently Asked Questions
        </h2>
        <p className="text-center mb-12 text-[#c8b4a0]/80 text-lg">
          Get answers to common questions about Tab Ogaal's services and solutions.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-[#6b5545]/30 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="flex w-full items-center justify-between px-6 py-4 text-left font-medium hover:bg-[#1a1d18]/50 transition-colors"
              >
                {faq.question}
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Only show answer if this FAQ is open */}
              {openIndex === idx && (
                <div className="px-6 pb-4 text-[#e6e1d7]  pt-2">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
