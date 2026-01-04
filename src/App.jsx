import React from "react";
import pic from "./assets/web.jpg";
import mobilePic from "./assets/mobile.jpg";
import pwIcon from "./assets/pw-skills-icon-filled-256.png";
import footerImg from "./assets/Screenshot 2025-10-19 003220.png";
import book from "./assets/bookmark_stacks_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import circle from "./assets/account_circle_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import creditCard from "./assets/credit_card_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import settingsIcon from "./assets/settings_applications_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import captivePortalIcon from "./assets/captive_portal_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import workIcon from "./assets/work_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import tenancyIcon from "./assets/tenancy_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import workspacePremiumIcon from "./assets/workspace_premium_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
const App = () => {
  return (
    <div className="bg-slate-950 min-h-screen">
      {/* Navbar */}
      <nav className="w-full h-14 bg-indigo-200 flex justify-between px-4 md:px-5 items-center">
        <div className="text-2xl text-indigo-700 font-bold">PW Skills</div>

        <ul className="md:flex font-semibold hidden">
          <li className="mx-2.5 cursor-pointer">Home</li>
          <li className="mx-2.5 cursor-pointer">About Us</li>
          <li className="mx-2.5 cursor-pointer">Contact</li>
        </ul>

        <div className="hidden md:block px-2 py-2 bg-indigo-700 text-white rounded font-bold cursor-pointer">
          Login/Signup
        </div>

        <div className="md:hidden">
          <span className="text-4xl cursor-pointer">&#8801;</span>
        </div>
      </nav>

      {/* Header */}
      <header className="w-full h-auto">
        <img className="w-full hidden md:block" src={pic} alt="web" />
        <img className="w-full md:hidden" src={mobilePic} alt="mobile" />
      </header>

      {/* Stats Section */}
      <section className="h-auto w-full flex flex-col items-center justify-center p-10">
        <div className="text-center">
          <p className="text-indigo-800 font-bold text-3xl md:text-4xl">
            Pure Hardwork , No Shortcuts!
          </p>
          <div className="w-36 h-1 border-b-4 border-yellow-400 mt-2 rounded-2xl mx-auto mb-12"></div>
        </div>
        <div class="w-full flex flex-wrap justify-evenly">
          <div class="w-44 flex flex-col mb-12 text-center">
            <img src={book} class="w-44 h-44" />
            <p class="text-3xl font-bold text-white">600+</p>
            <p class="text-3xl font-bold text-gray-500">Different Courses</p>
          </div>
          <div class="w-44 flex flex-col items-center mb-12 text-center">
            <img src={circle} class="w-44 h-44"></img>
            <p class="text-3xl font-bold text-white">700,000+</p>
            <p class="text-3xl font-bold text-gray-500">Students Enrolled</p>
          </div>
          <div class="w-44 flex flex-col items-center mb-12 text-center">
            <img src={creditCard} class="w-44 h-44"></img>
            <p class="text-3xl font-bold text-white">10,000+</p>
            <p class="text-3xl font-bold text-gray-500">
              Successful Transaction
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <div class="h-auto w-full flex flex-wrap flex-col items-center justify-center p-10">
        <div class="w-full h-auto flex flex-col items-center justify-center">
          <p class="text-indigo-800 font-bold text-3xl md:text-4xl text-center">
            Our Products
          </p>
          <div class="w-36 h-1 border-b-4 border-yellow-400 mt-2 rounded-2xl md:mt-4 mb-12"></div>
        </div>
        <div class="w-[90%] h-auto flex justify-center gap-8 flex-nowrap overflow-x-auto px-4">
          <div class="w-56 flex flex-col items-center mb-12 border-white border-2 rounded-xl p-2">
            <img
              src={settingsIcon}
              class=""
            ></img>
            <p class="text-3xl font-bold text-white text-center">
              PW Skills Lab
            </p>
            <p class="text-xl font-bold text-gray-500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo modi
              veniam in facere cupiditate voluptatibus.
            </p>
          </div>
          <div class="w-56 flex flex-col items-center mb-12 border-white border-2 rounded-xl  p-2">
            <img
              src={captivePortalIcon}
              class=""
            ></img>
            <p class="text-3xl font-bold text-white text-center">Job Portal</p>
            <p class="text-xl font-bold text-gray-500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit
              odio nostrum ratione est culpa doloremque!
            </p>
          </div>
          <div class="w-56 flex flex-col items-center mb-12 border-white border-2 rounded-xl  p-2">
            <img
              src={workIcon}
              class=""
            ></img>
            <p class="text-3xl font-bold text-white text-center">
              Experience Portal
            </p>
            <p class="text-xl font-bold text-gray-500">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam
              ipsam, iusto mollitia blanditiis consectetur asperiores.
            </p>
          </div>
          <div class="w-56 flex flex-col items-center mb-12 border-white border-2 rounded-xl  p-2">
            <img
              src={tenancyIcon}
              class=""
            ></img>
            <p class="text-3xl font-bold text-white text-center">Affiliate</p>
            <p class="text-xl font-bold text-gray-500">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Odit
              similique voluptatibus officiis at, perspiciatis mollitia.
            </p>
          </div>
          <div class="w-56 flex flex-col items-center mb-12 border-white border-2 rounded-xl  p-2">
            <img
              src={workspacePremiumIcon}
              class=""
            ></img>
            <p class="text-3xl font-bold text-white text-center">
              Hall Of Fame
            </p>
            <p class="text-xl font-bold text-gray-500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi hic
              quod qui ducimus dolorem odit?
            </p>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="w-full bg-gray-900 px-4 text-white pt-8 flex flex-col md:flex-row flex-wrap justify-between md:px-12">
        <div>
          <img className="w-40 h-16" src={pwIcon} alt="" />
          <p className="my-4">Email us: support@pwskills.com</p>
          <img className="w-32 h-32" src={footerImg} />
        </div>

        <FooterColumn
          title="PW Skills"
          items={["About Us", "FAQs", "Privacy Policy"]}
        />
        <FooterColumn
          title="Products"
          items={[
            "PW Skills Lab",
            "Job Portal",
            "Experience Portal",
            "Become an Affiliate",
            "Hall of Fame",
          ]}
        />
        <FooterColumn
          title="Links"
          items={["Discord Channel", "PW Youtube", "Careers"]}
        />
      </footer>
    </div>
  );
};

/* Reusable Components */

const StatCard = ({ img, count, text }) => (
  <div className="w-44 flex flex-col items-center mb-12 text-center">
    <img src={img} className="w-44 h-44" alt="" />
    <p className="text-3xl font-bold text-white">{count}</p>
    <p className="text-3xl font-bold text-gray-500">{text}</p>
  </div>
);

const ProductCard = ({ img, title }) => (
  <div className="w-56 flex flex-col items-center mb-12 border-white border-2 rounded-xl p-2">
    <img src={img} alt="" />
    <p className="text-3xl font-bold text-white text-center">{title}</p>
    <p className="text-xl font-bold text-gray-500 text-center">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
    </p>
  </div>
);

const FooterColumn = ({ title, items }) => (
  <div>
    <h2 className="font-bold text-xl mt-4">{title}</h2>
    <div className="w-32 h-1 border-b-2 border-yellow-400 rounded-2xl my-2"></div>
    {items.map((item, i) => (
      <p key={i}>{item}</p>
    ))}
  </div>
);

export default App;
