import React, { useState } from "react";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const data = [
    {
      id: 1,
      title: "What is Expensify?",
      details:
        "Expensify is an all-in-one expense management platform. You can track every receipt, manage expenses, and handle reimbursement, all with a couple of clicks.",
    },
    {
      id: 2,
      title: "What does Expensify integrate with?",
      details:
        "Expensify integrates with many apps like QuickBooks, Xero, and more.",
    },
    {
      id: 3,
      title: "Who is Expensify for?",
      details: "Perfect for employees, employers, and accounting teams.",
    },
    {
      id: 4,
      title: "Can Expensify help with compliance?",
      details:
        "Yes! It helps detect duplicate receipts and ensures policy compliance.",
    },
    {
      id: 5,
      title: "What kind of expenses can I track?",
      details: "You can track receipts, mileage, travel, and more.",
    },
    {
      id: 6,
      title: "How do I upload expenses?",
      details: "Scan receipts or upload manually in seconds.",
    },
    {
      id: 7,
      title: "Can I use Expensify if my company doesn’t use it?",
      details: "Yes, individuals can use it independently.",
    },
    {
      id: 8,
      title: "How much does it cost?",
      details: "Free for individuals, paid plans for companies.",
    },
    {
      id: 9,
      title: "How quickly can I get set up?",
      details: "You can get started in seconds.",
    },
    {
      id: 10,
      title: "How do I get started?",
      details: "Sign up and start uploading receipts instantly.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-[#093329] min-h-screen py-16">
      <h1 className="text-white text-5xl text-center mb-14 font-serif">FAQ</h1>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 px-1">
        {data.map((item, index) => (
          <div>
            <div
              key={index}
              onClick={() => toggleFAQ(index)}
              className="bg-[rgb(6,27,9)] rounded-2xl p-6 cursor-pointer "
            >
              {/* HEADER */}
              <div className="flex justify-between items-center">
                <h2 className="text-white font-semibold text-lg">
                  {item.title}
                </h2>

                {/* Arrow */}
                <span className="text-white text-xl">
                  {activeIndex === index ? (
                    <svg
                      width="30px"
                      height="30px"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      stroke="#a3a3a3"
                      stroke-width="2.4"
                    >
                      <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        {" "}
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M12 7C12.2652 7 12.5196 7.10536 12.7071 7.29289L19.7071 14.2929C20.0976 14.6834 20.0976 15.3166 19.7071 15.7071C19.3166 16.0976 18.6834 16.0976 18.2929 15.7071L12 9.41421L5.70711 15.7071C5.31658 16.0976 4.68342 16.0976 4.29289 15.7071C3.90237 15.3166 3.90237 14.6834 4.29289 14.2929L11.2929 7.29289C11.4804 7.10536 11.7348 7 12 7Z"
                          fill="#cccccc"
                        ></path>{" "}
                      </g>
                    </svg>
                  ) : (
                    <svg
                      width="30px"
                      height="30px"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      stroke="#999999"
                    >
                      <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        {" "}
                        <path
                          d="M7 10L12 15L17 10"
                          stroke="#bababa"
                          stroke-width="2.4"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        ></path>{" "}
                      </g>
                    </svg>
                  )}
                </span>
              </div>
            </div>
            {/* CONTENT */}
            <div  className=" bg-[rgb(6,27,9)] relative rounded-2xl bottom-4 p-0.5 ">
              <div
                className={` overflow-hidden transition-all duration-300 ${
                  activeIndex === index ? "max-h-40 mt-4 " : "max-h-0"
                }`}
              >
                <p className="text-gray-300 font-semibold text-sm p-4">
                  {item.details}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
