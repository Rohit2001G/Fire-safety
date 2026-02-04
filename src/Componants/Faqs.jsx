import React, { useState } from "react";
import faqData from "../Componants/Faq.json";

const Faqs = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleFaq = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Frequently Asked Questions</h1>

      {faqData.map((faq) => (
        <div
          key={faq.id}
          className="border rounded-lg mb-4 p-4 cursor-pointer"
          onClick={() => toggleFaq(faq.id)}
        >
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-lg">{faq.question}</h2>
            <span className="text-xl">
              {activeId === faq.id ? "−" : "+"}
            </span>
          </div>

          {activeId === faq.id && (
            <p className="mt-3 text-gray-600">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Faqs;