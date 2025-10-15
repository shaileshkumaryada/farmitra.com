import React from 'react';

const TermsOfUse = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-16 px-4">
      <div className="bg-white shadow-md max-w-4xl mx-auto p-10 text-gray-900">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Terms of Use</h1>

        <section className="mb-6">
          <p className="text-sm text-gray-800 font-medium">Effective Date: 20/06/2025</p>
          <p className="text-gray-800 mt-2">
            Welcome to  Farmitra.com! By accessing or using our website, you agree to comply with and be bound by the following Terms of Use. Please read them carefully.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Use of the Website</h2>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li>You must be at least 18 years old to use this website.</li>
            <li>You agree not to use the site for any unlawful purpose.</li>
            <li>Unauthorized use may give rise to a claim for damages and/or be a criminal offense.</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">2. Intellectual Property</h2>
          <p className="text-gray-800">
            All content on this website, including text, graphics, logos, images, and software, is the property of  Farmitra.com and is protected by applicable copyright and trademark laws. You may not reproduce, distribute, or transmit any content without prior written permission.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">3. User Conduct</h2>
          <p className="text-gray-800">
            You agree not to upload or share any content that is:
          </p>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li>Defamatory, obscene, or offensive</li>
            <li>Violates the rights of others</li>
            <li>Contains viruses or malicious code</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">4. Limitation of Liability</h2>
          <p className="text-gray-800">
             Farmitra.com will not be liable for any direct, indirect, incidental, or consequential damages arising out of your use or inability to use the website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">5. Modifications</h2>
          <p className="text-gray-800">
            We reserve the right to modify these terms at any time without prior notice. Changes will be effective immediately upon posting.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfUse;
