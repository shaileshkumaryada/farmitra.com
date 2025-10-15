import React from 'react';

const Disclaimer = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-16 px-4">
      <div className="bg-white shadow-md max-w-4xl mx-auto p-10 text-gray-800">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Disclaimer</h1>

        <section className="mb-6">
          <p className="text-sm text-gray-600 font-medium">Last Updated: 20/06/2025</p>
          <p className="text-gray-600 mt-2">
            The information provided on <strong> Farmitra.com</strong> is for general informational and educational purposes only. 
            All content is provided in good faith; however,  Farmitra.com makes no representation or warranty of any kind, express or implied, 
            regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.
          </p>
        </section>

        <section className="mb-6">
          <p className="text-gray-600">
            Under no circumstance shall Farmitra.com be held liable for any loss or damage of any kind incurred as a result of the use 
            of the site or reliance on any information provided on the site. Your use of the site and your reliance on any information is 
            solely at your own risk.
          </p>
        </section>

        <section>
          <p className="text-gray-600">
             Farmitra.com may contain links to external websites that are not provided or maintained by or in any way affiliated with us. 
            Please note that we do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Disclaimer;
