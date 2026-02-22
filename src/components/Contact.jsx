import React, { useState } from "react";
import Title from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.target);
    formData.append("access_key", "2c770da0-f0ba-4476-8534-8d2823590fc7");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        toast.success("Thank you for your submission");
        event.target.reset();
        setLoading(false)
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      {
        toast.error(error.message);
      }
    }
  };

  return (
    <div
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12
    lg:px-21 xl:px-40 pt-30 pb-6 text-gray-800 dark:text-white"
    >
      <Title
        title="Reach out to us"
        desc="Form strategy to execution, we craft digital solutions
that move your business forward."
      />

      <form
        onSubmit={onSubmit}
        className=" grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full"
      >
        <div>
          <p className="mb-2 text-sm font-medium opacity-80">Your Name</p>
          <div className="flex pl-3 rounded-lg border border-gray-200 dark:border-gray-600">
            <img src={assets.person_icon} alt="" />
            <input
              type="text"
              placeholder="Enter You Name..."
              name="name"
              required
              className="w-full p-3 text-sm outline-none"
            />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium opacity-80">Email ID</p>
          <div className="flex pl-3 rounded-lg border border-gray-200 dark:border-gray-600">
            <img src={assets.email_icon} alt="" />
            <input
              type="email"
              placeholder="Enter Your Email..."
              name="email"
              required
              className="w-full p-3 text-sm outline-none"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium opacity-80">Message</p>
          <textarea
            rows={8}
            name="message"
            required
            placeholder="Enter Your Message..."
            className="w-full p-3 text-sm
          outline-none rounded-lg border border-gray-300 dark:border-gray-600"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-max flex gap-2 bg-primary text-white text-sm
        px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all"
        >
          {loading ? 'Submitting...' : 'Submit'} <img src={assets.arrow_icon} className="w-4" />
        </button>
      </form>
    </div>
  );
};

export default Contact;
