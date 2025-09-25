
import React, { useEffect } from 'react';

const TermsOfServicePage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="prose prose-lg max-w-none text-gray-700 prose-p:text-gray-700 prose-headings:text-black">
        <h1>Terms of Service</h1>
        <p><em>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</em></p>
        
        <p>
          Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the VOLTFORGE website (the "Service") operated by VOLTFORGE ("us", "we", or "our").
        </p>

        <h2>Acceptance of Terms</h2>
        <p>
          By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.
        </p>

        <h2>Intellectual Property</h2>
        <p>
          The Service and its original content, features and functionality are and will remain the exclusive property of VOLTFORGE and its licensors. The content is protected by copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of VOLTFORGE.
        </p>

        <h2>Links To Other Web Sites</h2>
        <p>
          Our Service may contain links to third-party web sites or services that are not owned or controlled by VOLTFORGE.
        </p>
        <p>
          VOLTFORGE has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that VOLTFORGE shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, goods or services available on or through any such web sites or services.
        </p>
        
        <h2>Limitation of Liability</h2>
        <p>
          In no event shall VOLTFORGE, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
        </p>
        
        <h2>Changes</h2>
        <p>
          We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
        </p>
        
        <h2>Contact Us</h2>
        <p>
          If you have any questions about these Terms, please contact us.
        </p>
      </div>
    </div>
  );
};

export default TermsOfServicePage;
