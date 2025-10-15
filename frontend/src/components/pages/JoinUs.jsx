import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMobileAlt } from "react-icons/fa";
import { GiBrain } from "react-icons/gi";
import { FaSearch } from "react-icons/fa";
import { FaBoxOpen } from "react-icons/fa6";
import { FaCloudRain } from "react-icons/fa";
import { FaHelicopter } from "react-icons/fa6";
import { FaMobileRetro } from "react-icons/fa6";

const JoinUs = () => {
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(1); // 1: Mobile, 2: OTP
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const navigate = useNavigate();

  const handleSendOTP = () => {
    if (mobile.length === 10) {
      setStep(2);
    } else {
      alert("Enter valid 10-digit mobile number");
    }
  };

  const handleVerifyOTP = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp === "1234") {
      setShowModal(false);
      navigate("/Natureofbusiness");
    } else {
      alert("Incorrect OTP. Try 1234 for demo.");
    }
  };

  return (
    <section className="w-full bg-gradient-to-b from-green-100 to-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-green-500 mb-6">
          Join the Future of Farming 
        </h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-10">
          Become a part of India's fastest-growing agri-tech community. Get access to mandi rates, expert advice, weather forecasts, and modern tools — all in one app.
        </p>
        <button
          onClick={() => {
            setShowModal(true);
            setStep(1);
            setMobile("");
            setOtp(["", "", "", ""]);
          }}
          className="hover:scale-75 inline-block bg-green-500 text-white text-lg font-semibold px-8 py-3 rounded-full shadow-md hover:bg-green-600 transition"
        >
          Join Now
        </button>

        {showModal && (
          <div className="fixed flex-col inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <h1 className="text-4xl font-bold text-white mb-10">Connect with Farmitra</h1>
            <div className="bg-white p-6 rounded-xl w-96 text-center shadow-lg relative">
              <h3 className="text-lg font-bold mb-4 text-green-600">
                {step === 1 ? "Enter Your Mobile Number" : "Enter OTP"}
              </h3>

              {step === 1 ? (
                <>
                  <div className="flex items-center border border-gray-300 rounded p-2 mb-4">
                    <FaMobileAlt className="text-green-600 text-lg mr-2" />
                    <input
                      type="tel"
                      maxLength="10"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/, ""))}
                      className="outline-none w-full"
                      placeholder="Enter 10-digit number"
                    />
                  </div>
                  <button
                    onClick={handleSendOTP}
                    className="bg-green-500 text-white px-4 py-2 rounded w-full hover:bg-green-600"
                  >
                    Send OTP
                  </button>
                </>
              ) : (
                <>
                  <div className="flex justify-between gap-2 mb-4">
                    {otp.map((val, i) => (
                      <input
                        key={i}
                        id={`otp-${i}`}
                        type="text"
                        inputMode="numeric"
                        maxLength="1"
                        value={val}
                        onChange={(e) => {
                          const value = e.target.value.replace(/[^0-9]/g, "");
                          if (!value) return;
                          const newOtp = [...otp];
                          newOtp[i] = value;
                          setOtp(newOtp);

                          const next = document.getElementById(`otp-${i + 1}`);
                          if (next) next.focus();
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Backspace" && !otp[i]) {
                            const prev = document.getElementById(`otp-${i - 1}`);
                            if (prev) prev.focus();
                          }
                        }}
                        className="w-12 h-12 text-center text-xl border-b-2 border-green-500 focus:outline-none"
                      />
                    ))}
                  </div>
                  <button
                    onClick={handleVerifyOTP}
                    className="bg-green-500 text-white px-4 py-2 rounded w-full hover:bg-green-600"
                  >
                    Verify & Register
                  </button>
                </>
              )}
              <button
                onClick={() => setShowModal(false)}
                className="text-sm text-gray-500 mt-4 hover:underline"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left    ">
          {[
            {
              icon: <FaSearch />,
              title: " Discover Mandi Rates",
              desc: "Live crop prices from mandis across India to help you make smart decisions.",
            },
            {
              icon: <GiBrain />,
              title: " Expert Advice",
              desc: "24/7 personalized recommendations from AI-driven farming assistants.",
            },
            {
              icon: <FaBoxOpen />,
              title: " Buy Inputs Online",
              desc: "Seeds, fertilizers, and tools delivered right to your village.",
            },
            {
              icon: <FaCloudRain />,
              title: " Weather Alerts",
              desc: "Get timely weather updates to protect your harvest.",
            },
            {
              icon: <FaHelicopter />,
              title: " Drone Services",
              desc: "Access to modern drone-based crop care at low cost.",
            },
            {
              icon: <FaMobileRetro />,
              title: " App Support in Local Languages",
              desc: "Use our app in your preferred language for ease of use.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow   transition-transform duration-300 ease-in-out transform hover:scale-120 hover:shadow-lg"
            >
              <div className="flex items-center gap-2">
                <h4 className="text-2xl">{item.icon}</h4>
                <h4 className="text-lg font-bold text-green-500 mb-2">
                  {item.title}
                </h4>
              </div>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JoinUs;
