import { BsPerson } from "react-icons/bs";
import { useState } from "react";

const EmailForm = () => {
  const [email, setEmail] = useState("");

  const handleChange = (event) => {
    setEmail(event.target.value);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3">
      <div className="flex items-center border border-gray-300 p-2 rounded-lg">
        <BsPerson className="text-xl" />
        <input
          type="email"
          placeholder="enter your email"
          className="text-sm px-7 outline-none w-full md:w-auto"
          value={email}
          onChange={handleChange}
        />
      </div>
      <div>
        <a href={`mailto:${email}`}>
          <button className="px-8 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary/75 transition-colors">
            Send
          </button>
        </a>
      </div>
    </div>
  );
};

export default EmailForm;
