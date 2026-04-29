import React, { useState } from "react";
import img from "../assets/inbox.png";
import imgz from "../assets/profileme.jpg";
const Chat = () => {
  const [chatdata, setchatdata] = useState("");
  const [chat, setchat] = useState([]);

  const hanldesend = () => {
    if (chatdata.trim() === "") {
      return;
    }

    setchat([...chat, chatdata]);
    setchatdata("");

    console.log(chat);
  };

  return (
  
    <div className="h-screen bg-[rgb(6,27,9)] flex flex-col relative right-8  border-l border-[#142b24]  w-full">
      {/* Header */}
      <div className="flex items-center gap-3 p-5 border-b bg-[rgb(6,27,9)]  border-[#142b24] w
      -full">
             <div className='flex gap-3'>
            
               
                 <svg className='relative left-210 ' width="30px" height="30px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M17.0392 15.6244C18.2714 14.084 19.0082 12.1301 19.0082 10.0041C19.0082 5.03127 14.9769 1 10.0041 1C5.03127 1 1 5.03127 1 10.0041C1 14.9769 5.03127 19.0082 10.0041 19.0082C12.1301 19.0082 14.084 18.2714 15.6244 17.0392L21.2921 22.707C21.6828 23.0977 22.3163 23.0977 22.707 22.707C23.0977 22.3163 23.0977 21.6828 22.707 21.2921L17.0392 15.6244ZM10.0041 17.0173C6.1308 17.0173 2.99087 13.8774 2.99087 10.0041C2.99087 6.1308 6.1308 2.99087 10.0041 2.99087C13.8774 2.99087 17.0173 6.1308 17.0173 10.0041C17.0173 13.8774 13.8774 17.0173 10.0041 17.0173Z" fill="#9d9b9b"></path> </g></svg>
                   <img src={img} alt="image"
                     className='w-8 h-8 rounded-full relative left-210 '
                   />
              
        </div>
        <div className="flex relative right-23 gap-3 bg-[rgb(6,27,9)] w-full">
        <img src={img} alt="logo" className="w-10 h-10 rounded-full" />
        <div>
          <h2 className="text-white font-semibold text-2xl">Concierge</h2>
          <p className="text-gray-300 text-sm">Your Personal AI</p>
        </div>
        </div>
      </div>

      {/* Chat Area (Scrollable) */}
      <div className="chat-scroll flex-1 overflow-y-auto px-5 py-3 space-y-4">
        {/* Empty State */}

        <img src={img} alt="image" className="w-24 h-24 rounded-full mb-5" />

        <h1 className="text-white text-[36px] mb-3  font-serif">
          Ask me anything!
        </h1>
        <p className="text-gray-300 text-sm  max-w-md">
          This is your chat with Concierge, your personal AI agent. I can do
          almost anything, try me!
        </p>
       

        {/* Messages */}
        {chat.map((p, index) => (
          <div key={index} className="flex gap-3">
            <img src={imgz} className="h-10 w-10 rounded-full" />
            <div>
              <p className="text-sm font-semibold text-white">Nouman Ahmed</p>
              <p className="text-sm text-gray-300">{p}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input (Bottom Fixed Style via flex) */}
      <div className="p-4 border-t border-[#142b24] w-full flex gap-3">
        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 p-3 rounded-lg bg-[#0b2a1f] w-200 text-white outline-none"
          value={chatdata}
          onChange={(e) => setchatdata(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && hanldesend()}
        />

        <button
          className="text-white px-4 rounded-xl bg-green-800 hover:bg-green-700"
          onClick={hanldesend}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
