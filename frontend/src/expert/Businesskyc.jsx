import React from "react";
import { BsCheck2Circle } from "react-icons/bs";

const data = [
  {
    id: "1",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "GST Certificate",
    date: "2024-06-25",
    dision: "Approved",
  },
  {
    id: "2",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "Shop License",
    date: "2024-06-24",
    dision: "Pending",
  },
  {
    id: "1",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "GST Certificate",
    date: "2024-06-25",
    dision: "Approved",
  },
  {
    id: "2",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "Shop License",
    date: "2024-06-24",
    dision: "Pending",
  },
  {
    id: "1",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "GST Certificate",
    date: "2024-06-25",
    dision: "Approved",
  },
  {
    id: "2",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "Shop License",
    date: "2024-06-24",
    dision: "Pending",
  },
  {
    id: "1",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "GST Certificate",
    date: "2024-06-25",
    dision: "Approved",
  },
  {
    id: "2",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "Shop License",
    date: "2024-06-24",
    dision: "Pending",
  },
  {
    id: "1",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "GST Certificate",
    date: "2024-06-25",
    dision: "Approved",
  },
  {
    id: "2",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbBhiU7ffpCwugbFSjVQ592viO3kYRXMR1w&s",
    title: "Shop License",
    date: "2024-06-24",
    dision: "Pending",
  },
];

const Businesskyc = () => {
  return (
    <div className="p-4 max-w-6xl mx-auto w-full">
      <h1 className="text-xl text-green-500 font-bold mb-1">Business KYC</h1>
      <p className="text-gray-500 mb-4 ">Documents uploaded for KYC</p>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.map((item) => (
          <div
            key={item.id}
            className="border border-gray-300 shadow-md rounded-md bg-white flex flex-col
             transition-transform duration-300 ease-in-out transform hover:scale-120 hover:shadow-lg"
          >
            {/* Image Section */}
            <div className="relative w-full h-28 rounded-md overflow-hidden mb-2">
              {/* Status Chip */}
              <div className="absolute top-1 right-1 z-10">
                <p
                  className={`text-xs font-medium flex items-center gap-1 border rounded-xl px-2 py-0.5 bg-white shadow-sm ${
                    item.dision === "Approved"
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  <BsCheck2Circle size={12} /> {item.dision}
                </p>
              </div>

              {/* Background Image */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover filter blur-sm scale-110"
              />

              {/* KYC Text Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white bg-opacity-60 w-full flex justify-center py-0.5">
                  <span className="text-black text-sm font-semibold drop-shadow-sm">
                    KYC
                  </span>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-2">
              <h2 className="font-semibold text-base leading-tight">
                {item.title}
              </h2>
              <div className=" text-gray-600 mt-1 flex flex-col">
                <p>ID: {item.id}</p>
                <p className="">Date: {item.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Businesskyc;
