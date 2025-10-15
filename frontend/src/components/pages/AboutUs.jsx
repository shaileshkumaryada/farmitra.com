import React from 'react';

const AboutUs = () => {
  return (
    <div className="flex flex-col">
      {/* Top full-width background image */}
      <div className="relative">
        <img
          src="https://gramophone.in/wp-content/uploads/2021/09/Untitled-2.jpg"
          alt="Banner"
          className="w-full object-cover"
        />

        {/* Centered logo at the bottom of image */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <img
            src="https://gramophone.in/wp-content/themes/gramophone-wp/images/icons/gp-logo.svg"
            alt="Logo"
            className="w-28 md:w-36"
          />
        </div>
      </div>

      {/* Mission Text */}
      <div className="text-center font-bold text-4xl text-[rgb(5,43,153)] mt-12 space-y-2">
        <div>We are on a Mission to transform</div>
        <div>the Agriculture in India</div>
      </div>

      {/* Decorative Line */}
      <div className="flex justify-center py-6">
        <img
          src="https://gramophone.in/wp-content/themes/gramophone-wp/images/design-line.png"
          alt="Design Line"
        />
      </div>

      {/* Main Content Section */}
      <div className="flex flex-col md:flex-row justify-around px-4 md:px-16 py-10 gap-10">
        {/* Text Content */}
        <div className="max-w-xl space-y-4 text-gray-700 text-justify">
          <h3 className="text-2xl font-semibold text-[rgb(5,43,153)]">Who we are</h3>
          <p>
            Gramophone is a data-driven full-stack technology platform that makes farming intelligent and empowers farmers to double their income. We work directly with farmers and aim to improve their way of farming with the help of the right Agri-knowledge and technology.
          </p>
          <p>
            At Gramophone, we strive to create a difference in farming by bringing timely information, technology, and the right kinds of inputs to achieve better yields for farmers.
          </p>
          <p>
            Gramophone is a one-stop solution for all kinds of inputs for the farmers — crop protection, nutrition, seeds, implements, and more. With Gram Vyapaar, we also help them sell crops to vyapaaris directly across India.
          </p>
        </div>

        {/* Image */}
        <div className="flex justify-center items-start">
          <img
            src="https://gramophone.in/wp-content/uploads/2021/05/experience.png"
            alt="Experience"
            className="w-full max-w-sm"
          />
        </div>
      </div>

      {/* Vision & Mission Section */}
      <div className="flex flex-col md:flex-row items-center justify-around bg-[rgb(5,43,153)] px-6 py-10 gap-8">
        {/* Left Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://gramophone.in/wp-content/uploads/2021/09/img-2.jpg"
            alt="Mission Visual"
            className="w-full max-w-md"
          />
        </div>

        {/* Right Text */}
        <div className="w-full md:w-1/2 text-white space-y-4">
          <h3 className="text-xl font-semibold">
            <span>
              <img
                src="https://gramophone.in/wp-content/themes/gramophone-wp/images/icons/front-double-quote.png"
                alt="Quote start"
                className="inline-block w-6 mr-1"
              />
            </span>
            We believe that technology can remove information asymmetry in the agriculture system. Our focus is to improve crop productivity and help farmers sustainably increase their income from agriculture.
            <span>
              <img
                src="https://gramophone.in/wp-content/themes/gramophone-wp/images/icons/back-double-quote.png"
                alt="Quote end"
                className="inline-block w-6 ml-1"
              />
            </span>
          </h3>
          <div>
            <h4 className="text-lg font-bold">Vision</h4>
            <p>Our vision is to reinvent the agriculture sector to make the farmer’s life better.</p>
          </div>
          <div>
            <h4 className="text-lg font-bold">Mission</h4>
            <p>Empower farmers to maximize their income and reduce risks by providing them technology-driven access to the best of agriculture intelligence, products, services, and buyers’ connect tools in a convenient manner.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
