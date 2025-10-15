import React from 'react';

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-16 px-4 sm:px-6 lg:px-8 text-gray-800">
      <div className="bg-white shadow-md rounded-2xl max-w-4xl mx-auto p-10">
        <h1 className="text-4xl font-bold text-green-600 mb-10 text-center">Refund Policy</h1>

        <section className="mb-8">
          <p className="text-sm text-gray-500 font-medium mb-2">Effective Date: 20/06/2025</p>
          <p className="text-gray-700">
            At Farmitra.com, we strive to ensure customer satisfaction with all our products and services. However, if you
            are not entirely satisfied, we’re here to help.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-600 mb-2">1. Eligibility for Refunds</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Refunds are only applicable for eligible digital products/services or physical goods purchased directly through  Farmitra.com.</li>
            <li>Requests must be made within 7 days of purchase or delivery.</li>
            <li>You must provide proof of purchase and a valid reason for the refund.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-600 mb-2">2. Non-refundable Items</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Services that have already been rendered.</li>
            <li>Digital or downloadable products (if accessed).</li>
            <li>Customized or perishable items.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-600 mb-2">3. Processing Refunds</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>
              Once your refund request is approved, the amount will be processed to your original payment method within 7–10
              business days.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-green-600 mb-2">4. Cancellation Policy</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Orders can be canceled within 24 hours, provided they haven't been shipped or delivered.</li>
            <li>Subscriptions can be canceled before the start of the next billing cycle.</li>
          </ul>
        </section>

        <section>
          <p className="text-gray-700">
            If you have any questions or concerns about our policies, please contact us at{' '}
            <a href="mailto:support@Farmitra.com" className="text-green-600 underline">
              support@Farmitra.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default RefundPolicy;
