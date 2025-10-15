import React from 'react';

const Privacypolicy = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-16 px-4">
      <div className="bg-white shadow-md rounded-xl max-w-3xl mx-auto p-10 text-gray-800">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Who we are</h2>
          <p className="text-gray-600">Our website address is: <strong>https://greenlets.in</strong>.</p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Comments</h2>
          <p className="text-gray-600">
            When visitors leave comments on the site, we collect the data shown in the comments form, along with the
            visitor’s IP address and browser user agent string to help spam detection.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Media</h2>
          <p className="text-gray-600">
            If you upload images to the website, avoid uploading images with embedded location data (EXIF GPS). Visitors
            can extract this data.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Cookies</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Your name, email, and website may be saved in cookies when commenting (for convenience).</li>
            <li>Login pages may set temporary cookies to detect browser support.</li>
            <li>Login cookies last 2 days (or 2 weeks with “Remember Me”).</li>
            <li>Article edits store a temporary post ID cookie for 1 day.</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Embedded content from other websites</h2>
          <p className="text-gray-600">
            Articles may include embedded content (e.g. videos, images). Such content behaves as if you visited that site directly.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Who we share your data with</h2>
          <p className="text-gray-600">If you request a password reset, your IP address will be included in the reset email.</p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">How long we retain your data</h2>
          <p className="text-gray-600">
            Comments and metadata are stored indefinitely. Registered users can view/edit their data anytime (except usernames).
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">What rights you have over your data</h2>
          <p className="text-gray-600">
            You may request an exported file of your personal data, or request deletion. This excludes legally required data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Where your data is sent</h2>
          <p className="text-gray-600">Visitor comments may be filtered by an automated spam detection service.</p>
        </section>
      </div>
    </div>
  );
};

export default Privacypolicy;
