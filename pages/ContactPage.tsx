
import React, { useEffect } from 'react';

const ContactPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="prose prose-lg max-w-none text-gray-700 prose-p:text-gray-700 prose-headings:text-black">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you! Whether you have a question, feedback, or a news tip, feel free to reach out.
        </p>
        <p>
          For general inquiries, please email us at: <a href="mailto:contact@voltforge.com" className="underline hover:text-gray-600">contact@voltforge.com</a>.
        </p>
        <p>
          You can also follow us on our social media channels to stay connected with the latest updates from VOLTFORGE.
        </p>
      </div>
    </div>
  );
};

export default ContactPage;
