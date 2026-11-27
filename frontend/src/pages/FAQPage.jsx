import React, { useState } from 'react';
import './FAQPage.css';

const FAQS = [
  {
    question: "What is Grand MAPA?",
    answer: "Grand MAPA is a free, simple digital learning website created specifically for Indian grandparents and senior citizens to learn everyday smartphone apps like WhatsApp, Phone calling, Google Pay, and YouTube."
  },
  {
    question: "How do I change the voice language to my native language?",
    answer: "You can change the language anytime by clicking 'Change Language' at the top of the website or using the Audio Selector on any lesson page. We support Hindi, English, Punjabi, Rajasthani, Marathi, Telugu, Gujarati, and Bengali!"
  },
  {
    question: "Do I need to register or pay money to use Grand MAPA?",
    answer: "No! Grand MAPA is 100% free for all senior citizens. There is no user login, no account registration, and no payments required."
  },
  {
    question: "Is Google Pay safe to use?",
    answer: "Yes, Google Pay uses official bank encryption. In our Google Pay tutorial, we teach you how to verify payment details safely and never share your secret UPI PIN with strangers or caller frauds."
  },
  {
    question: "What if the video doesn't play or stops?",
    answer: "Press the 'Full Screen' button under the video player for a larger view. If your internet is slow, pause the video for a few seconds to let it load comfortably."
  },
  {
    question: "Can I use Grand MAPA on my mobile phone and laptop?",
    answer: "Yes! Grand MAPA is fully responsive. It works smoothly on portrait mobile screens as well as desktop and laptop screens."
  }
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="faq-container fade-in">
      <div className="faq-card shadow-soft">
        <div className="faq-header text-center">
          <div className="faq-icon-circle">❓</div>
          <h1 className="faq-title">Frequently Asked Questions</h1>
          <p className="faq-subtitle">Clear, reassuring answers to common questions about using Grand MAPA and smartphone safety.</p>
        </div>

        <div className="accordion-list">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`accordion-item ${isOpen ? 'open' : ''}`}>
                <button className="accordion-trigger" onClick={() => toggleAccordion(idx)}>
                  <span className="faq-q-text">{faq.question}</span>
                  <span className="faq-icon">{isOpen ? '➖' : '➕'}</span>
                </button>

                {isOpen && (
                  <div className="accordion-body">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
