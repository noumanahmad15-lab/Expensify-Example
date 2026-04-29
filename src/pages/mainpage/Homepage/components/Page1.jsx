import React, { useState } from "react";
import FAQ from "./FAQ";
import {
  FaMoneyBillWave,
  FaSuitcase,
  FaCreditCard,
  FaPlane,
  FaReceipt,
  FaUniversity,
  FaGlobe,
  FaIdCard,
  FaFileAlt,
  FaRobot,
} from "react-icons/fa";
import { FcRules } from "react-icons/fc";
import Enteremail from "./Enteremail";
import Footer from "./Footer";
import hero from "../../../../assets/hero_screenshot_f1.png";
import { FiCheck } from "react-icons/fi";
import { motion } from "framer-motion";
import { MdManageAccounts } from "react-icons/md";
import { FaPaperPlane } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import img1 from "../../../../assets/1719.jpg";
import img2 from "../../../../assets/img2.jpg";
import img3 from "../../../../assets/img3.jpg";
import review1 from "../../../../../public/review1.jpg"
import review2 from "../../../../../public/review2.jpg"
import review3 from "../../../../../public/review3.jpg"
import int from '../../../../assets/bg_integrations--dark.png'
import { Disc } from "lucide-react";
import { details, div } from "framer-motion/client";
const Page1 = () => {
  const [active, setActive] = useState(0);
  const [index, setindex] = useState(0);
  const buttons = [
    "Organize my own expenses",
    "Manage expenses for 1-9 employees",
    "Manage expenses for 10+ employees",
  ];
  const logos = [
    {
      image:
        "https://d2k5nsl2zxldvw.cloudfront.net/images/homepage/2024/logo_uk.svg",
    },
    {
      image:
        "https://d2k5nsl2zxldvw.cloudfront.net/images/homepage/2024/logo_github.svg",
    },
    {
      image:
        "https://d2k5nsl2zxldvw.cloudfront.net/images/homepage/2024/logo_pinterest.svg",
    },
    {
      image:
        "https://d2k5nsl2zxldvw.cloudfront.net/images/homepage/2024/logo_swatch.svg",
    },
    {
      image:
        "https://d2k5nsl2zxldvw.cloudfront.net/images/homepage/2024/logo_warby.svg",
    },
    {
      image:
        "https://d2k5nsl2zxldvw.cloudfront.net/images/homepage/2024/logo_tribeca.svg",
    },
    {
      image:
        "https://d2k5nsl2zxldvw.cloudfront.net/images/homepage/2024/logo_xero.svg",
    },
  ];

  const carddata = [
    {
      icon: <FaMoneyBillWave className="text-4xl mb-6 text-green-400" />,
      title: "Expense management",
      discription:
        "Automatically create, submit, approve, and reimburse expenses. Reports automatically sync with accounting.",
    },
    {
      icon: <FaPlane className="text-4xl mb-6 text-green-400" />,
      title: "Travel",
      discription:
        "Book flights, hotels, cars, and rail right in the app. Every booking syncs with your expenses for total T&E.",
    },
    {
      icon: <FaCreditCard className="text-4xl mb-6 text-green-400" />,
      title: "Expensify Card",
      discription:
        "The Expensify Visa® Commercial Card earns cash back on US purchases and lowers your Expensify bill.",
    },
    {
      icon: <FaReceipt className="text-4xl mb-6 text-green-400" />,
      title: "Receipt scanning",
      discription:
        "Snap a photo, forward to receipts@expensify.com, or upload a file — we’ll scan the details!",
    },
    {
      icon: <FaUniversity className="text-4xl mb-6 text-green-400" />,
      title: "Bring your own cards (BYOC)",
      discription:
        "Link the corporate cards you already have for automatic reconciliation. 10k+ banks supported globally.",
    },
    {
      icon: <FaGlobe className="text-4xl mb-6 text-green-400" />,
      title: "Global reimbursements",
      discription:
        "Reimburse employees or independent contractors anywhere in the world, in their local currency.",
    },
    {
      icon: <FaIdCard className="text-4xl mb-6 text-green-400" />,
      title: "Virtual cards",
      discription:
        "Instantly issue unlimited virtual cards for employees, vendors, or projects. Free with every Expensify Card.",
    },
    {
      icon: <FaFileAlt className="text-4xl mb-6 text-green-400" />,
      title: "Expense reports",
      discription:
        "Submit, review, and approve expenses in seconds. Expensify handles the matching and policy checks.",
    },
    {
      icon: <FaRobot className="text-4xl mb-6 text-green-400" />,
      title: "AI-powered expenses",
      discription:
        "Automate expense categorization, flag policy violations, enforce rules, and reduce manual errors with Expensify's Concierge AI.",
    },
  ];

  const navigate = useNavigate();

  const TryExpensify = [
    {
      id: 1,
      icon:<FaReceipt className="text-4xl mb-6 text-white" />,
      rule: "1.Scan receipts",
      Disc: "Scan receipts via the mobile app, drag-and-drop, forwarding to receipts@expensify.com, or texting 47777.",
    },
    {
      id: 2,
      icon: <FaFileAlt className="text-4xl mb-6 text-white" />,
      rule: "1. Submit reports",
      Disc: "Concierge AI automatically categorizes and submits your expenses for reimbursement.",
    },

    {
      id: 3,
      icon:<FaPaperPlane className="text-white h-8 w-8" />,
      rule: "3.Get reimbursed",
      Disc: "Get paid back directly to your bank account in as little as one business day.",
    },

    {
      id: 4,
      icon: <FcRules className="text-white h-10 w-10"  />,
      rule: "4. Set rules",
      Disc: "Set category limits and other expense rules to keep employee spend under control.",
    },

    {
      id: 5,
      icon: <FaReceipt className="text-4xl mb-6 text-white" />,
      rule: "5.Approve reports",
      Disc: "Review and approve every expense report, or ask Concierge AI to only flag the outliers.",
    },

    {
      id: 6,
      icon: <FaPaperPlane className="text-white h-8 w-8" />,
      rule: "6.  Reimburse employees",
      Disc: "Pay employees back in as little as one business day.",
    },
    {
      id: 7,
      icon: <FcRules className="text-white h-10 w-10"  />,
      rule: "6. Set rules",
      Disc: "Set category limits and other expense rules to keep employee spend under control.",
    },
    {
      id: 8,
      icon:<FaReceipt className="text-4xl mb-6 text-white" />,
      rule: "6. Approve reports",
      Disc: "Pay employees back in as little as one business day.",
    },
    {
      id: 9,
      icon: <MdManageAccounts className="text-white h-8 w-8"   />,
      rule: "9. Sync accounting",
      Disc: "Automatically code, reconcile, and export expenses via a two-way sync with QuickBooks, Sage Intacct, NetSuite, Xero, and more.",
    },
  ];

  const itemperpage = 3;

  const handleclick = (page) => {
    setindex((page - 1) * itemperpage);
  };

  const selectedbtn = TryExpensify.slice(index, index + itemperpage);

  const reviewscards = [
  {
    id: 1,
    review: "The easiest expense tool I have ever used.",
    details: "It is very very easy, as soon as you get a receipt you can scan it, the AI will capture all relevant information and it is very little interaction to get to the final sumbmission of the expense. It is so easy!!!",
    image: review1
  },
  {
    id: 2,
    review: "Great Program!",
    details: "Expensify has a great UI interface and is very intuitive to use. I particularly like the funcitonality of taking a picture of a receipt and having it uploaded to my account. I also like that I can send an email and the smart-scanner puts it into my expenses.",
    image: review2
  },
  {
    id: 3,
    review: "Simple, Straight-forward Expenses!",
    details: "I've never met someone that enjoys doing their expenses. Following business trips or even a few weeks in the office, the last thing that someone wants to do is take time out of their day/week to sort through, and enter receipts. ",
    image: review3
  }
];

  return (
    <div>
      {/* hero page */}
      <section>
        <div className="parent absolute"></div>
        <div className="  relative z-10 text-white ">
          <div className=" flex justify-between items-center p-3 px-5">
            <h1 className="text-3xl font-bold text-white p-2 ml-10">
              Expensify
            </h1>
            <button
              onClick={() => navigate("/expensify")}
              className="bg-[#00b268] text-white rounded-full   hover:bg-green-500 transition cursor-pointer p-3"
            >
              {" "}
              Sign In
            </button>
          </div>
          <div className="ml-10">
            <p className="text-6xl font-serif m-5 p-3">
              The{" "}
              <span className="text-green-400 italic font-bold">easiest</span>{" "}
              way <br />
              to do your expenses
            </p>
          </div>
          <div>
            <div className="flex  justify-between ml-10">
              <div>
                <div className="mt-3 p-8 space-y-4">
                  <div className="flex items-start gap-3">
                    <FiCheck className="mt-1 text-green-500" />
                    <p>
                      All inclusive. AI-powered expenses, travel,
                      reimbursements, and corporate cards.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <FiCheck className="mt-1 text-green-500" />
                    <p>
                      Bring your own cards (BYOC). You don't have to switch
                      corporate cards to use Expensify.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <FiCheck className="mt-1 text-green-500" />
                    <p>
                      45+ integrations. QuickBooks, NetSuite, Sage Intacct,
                      Xero, Workday, Gusto, and so much more.
                    </p>
                  </div>
                </div>
                <div>
                  <div className="  flex items-center justify-center ">
                    <div className="flex gap-8">
                      {buttons.map((text, index) => (
                        <div
                          key={index}
                          onClick={() => setActive(index)}
                          className={`   relative cursor-pointer rounded-3xl 
            w-50 h-40
            p-8 flex flex-col justify-center
            transition-all duration-300
            ${
              active === index
                ? "bg-[#A7D7C5] border-2 border-[#00C46A]"
                : "bg-[#013B2F] border border-[#0f5132]"
            }`}
                        >
                          {/* Radio Circle */}
                          <div
                            className={`absolute top-6 left-6 w-7 h-7 rounded-full border-2 flex items-center justify-center
              ${active === index ? "border-[#00C46A]" : "border-gray-300"}`}
                          >
                            {active === index && (
                              <div className="w-4 h-4 bg-[#00C46A] rounded-full"></div>
                            )}
                          </div>

                          <h3
                            className={`text-center text-xl font-semibold leading-snug
              ${active === index ? "text-black" : "text-white"}`}
                          >
                            {text}
                          </h3>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Email Input */}
                  <div className="flex items-center justify-center bg-gray-200 rounded-full overflow-hidden w-150 mt-10">
                    <input
                      type="text"
                      placeholder="Enter your email or phone number"
                      className="flex-1 px-6 py-5 text-black outline-none bg-transparent"
                    />
                    <button className="bg-[#00C46A] hover:bg-green-600 text-white px-10 py-5 font-semibold rounded-full transition">
                      Get Started
                    </button>
                  </div>
                </div>
              </div>
              <div className="h-screen w-[45%] overflow-hidden">
                <img
                  src={hero}
                  alt=""
                  className="h-full w-[300] object-cover object-left"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join 15 million section */}
      <section>
        <div className="bg-[#085239] py-16 overflow-hidden">
          <p className="text-white text-3xl text-center p-7 font-semibold mb-10">
            Join 15 million+ members who trust Expensify
          </p>

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-20 text-white text-2xl whitespace-nowrap"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                ease: "linear",
                duration: 20,
                repeat: Infinity,
              }}
            >
              {/* Duplicate Content for Smooth Loop */}
              {[...logos, ...logos].map((logo) => (
                <img src={logo.image} className="w-24 h-24" />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/*Features  section*/}

      <section>
        <div className="bg-[#061b09] text-white py-20 px-6">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-semibold text-center mb-16">
            Features
          </h2>

          {/* Cards Container */}
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Cards */}
            {carddata.map((item) => (
              <div className="bg-[#093329] rounded-3xl p-8 hover:scale-105 transition duration-300">
                <span>{item.icon}</span>
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-gray-200 mb-6 leading-relaxed">
                  {item.discription}
                </p>
                <a href="#" className="text-blue-400 hover:underline">
                  Learn More
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Moving Card Section */}

      <section>
        <div className="bg-[#061b09] min-h-screen flex justify-between gap-1 px-15">
          {/* CARD 1 */}
          <div className="relative w-90 h-115 rounded-2xl overflow-hidden group">
            {/* Background Image */}
            <img
              src={img1}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-[#0b3d2e]/80"></div>

            {/* Gradient */}
            <div className="absolute inset-0 bg-linear-to-t from-[#06281f] via-[#0b3d2e]/70 to-transparent"></div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
              <h2 className="font-bold tracking-widest">PRECON</h2>

              <div>
                <h1 className="text-2xl font-semibold leading-tight">
                  <span className="text-[#2EF2A3]">Cut travel spend</span>
                  <br />
                  by 30%
                </h1>

                <button className="mt-4 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full">
                  Read more
                </button>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="relative w-90 h-115 rounded-2xl overflow-hidden group">
            <img
              src={img2}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-[#0b3d2e]/80"></div>
            <div className="absolute inset-0 bg-linear-to-t from-[#06281f] via-[#0b3d2e]/70 to-transparent"></div>

            <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
              <h2 className="font-bold tracking-widest">BUFFER</h2>

              <div>
                <h1 className="text-2xl font-semibold leading-tight">
                  <span className="text-[#2EF2A3]">Scaled from 10</span>
                  <br />
                  to 230 employees
                </h1>

                <button className="mt-4 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full">
                  Read more
                </button>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="relative w-90 h-115 rounded-2xl overflow-hidden group">
            <img
              src={img3}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-[#0b3d2e]/80"></div>
            <div className="absolute inset-0 bg-linear-to-t from-[#06281f] via-[#0b3d2e]/70 to-transparent"></div>

            <div className="absolute inset-0 flex flex-col justify-between p-6 text-white">
              <h2 className="font-bold tracking-widest">APRIO</h2>

              <div>
                <h1 className="text-2xl font-semibold leading-tight">
                  <span className="text-[#2EF2A3]">Saved ~45 accounting</span>
                  <br />
                  hours per month
                </h1>

                <button className="mt-4 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full">
                  Read more
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free trial section  */}

      <section>
        <div className="bg-[#093329] h-200">
          <h1 className="text-white font-serif text-4xl text-center p-23">
            Try Expensify free for 30 days
          </h1>

          <div className="flex  justify-center  w-full">
            <div className="flex gap-3">
              {" "}
              <button
                onClick={() => handleclick(1)}
                className=" border border-green-900 hover:bg-[#0f4231] text-white px-10 py-5 font-semibold rounded-full transition"
              >
                Employees
              </button>
              <button
                onClick={() => handleclick(2)}
                className=" border border-green-900 hover:bg-[#0f4231]  text-white px-10 py-5 font-semibold rounded-full transition"
              >
                Business owners
              </button>
              <button
                onClick={() => handleclick(3)}
                className="border border-green-900 hover:bg-[#0f4231]  text-white px-10 py-5 font-semibold rounded-full transition"
              >
                Finance/Accounting
              </button>
            </div>
          </div>

          <div className=" mt-15 ml-18 grid md:grid-cols-3 gap-1 items-center max-w-7xl ">
            {selectedbtn.map((item, index) => (
              <div key={index} className="bg-[rgb(6,27,9)] w-100 h-60  rounded-2xl p-8">
                <span>{item.icon}</span>
                <h3 className="text-2xl mt-6 text-white font-semibold mb-4">{item.rule}</h3>
                <p className="text-gray-200 mb-6 leading-relaxed">
                  {item.Disc}
                </p>
             
              </div>
            ))}
          </div>

           {/* Get started for free button */}

           <button className="bg-green-400 rounded-4xl text-white font-semibold ml-152 p-4 mt-12 hover:bg-green-500 cursor-pointer ">Get started for free</button>

        </div>
      </section>

  {/* Reviews Section */}
<section>
 
 <div className="bg-[#093329] py-20">

 <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto py-10">
  {reviewscards.map((item, index) => (
    <div key={index} className="bg-[rgb(6,27,9)] rounded-2xl p-6">
   <div className="flex"> <svg xmlns="http://www.w3.org/2000/svg" height="30" width="30" viewBox="0 0 640 640"><path fill="rgb(255, 212, 59)" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/></svg>
    <svg xmlns="http://www.w3.org/2000/svg" height="30" width="30" viewBox="0 0 640 640"><path fill="rgb(255, 212, 59)" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/></svg>
     <svg xmlns="http://www.w3.org/2000/svg" height="30" width="30" viewBox="0 0 640 640"><path fill="rgb(255, 212, 59)" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/></svg>
      <svg xmlns="http://www.w3.org/2000/svg" height="30" width="30" viewBox="0 0 640 640"><path fill="rgb(255, 212, 59)" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/></svg>
       <svg xmlns="http://www.w3.org/2000/svg" height="30" width="30" viewBox="0 0 640 640"><path fill="rgb(255, 212, 59)" d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z"/></svg></div>
      <h2 className="text-white font-semibold p-2 font-serif text-[20px]">
        {item.review}
      </h2>
      <p className="text-white text-sm mt-5">{item.details}</p>

      <div className="flex gap-6 ">
         <img
      src={item.image}
      alt="user"
      className="w-10 h-10 rounded-full object-cover mt-6"
    />
         <p className="text-white mt-8">XYZ</p>

       </div>

    </div>
  ))}
</div>

<div  className="bg-[rgb(6,27,9)] w-full mt-20 py-20">"
  <h1 className="text-white text-center relative top-40 font-serif font-semibold text-4xl ">45+ Integrations</h1>
<img src={int} alt="img"
className="relative top-20"
/>

</div >


 </div>

<FAQ/>
<Enteremail/>
<Footer/>
</section>





    </div>
  );
};

export default Page1;
