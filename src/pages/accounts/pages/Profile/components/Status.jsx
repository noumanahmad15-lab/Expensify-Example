import React, { useState } from 'react';
import EmojiPicker from "emoji-picker-react";

const Status = () => {

    const [status, setstatus] = useState(false);
    const [message, setmessage] = useState("");
    const [statsdata, setstatsdata] = useState([]);

    const [showEmoji, setShowEmoji] = useState(false);
    const [selectedEmoji, setSelectedEmoji] = useState("😊");

    const handleStatus = () => {
        const data = {
            message,
            selectedEmoji
        };

        setstatsdata([data]);
        setstatus(false); // modal close
    };

    return (
        <div>

            <div className="flex items-center justify-between hover:cursor-pointer">

                {/* Left Side */}
                <div className="flex flex-col gap-1 mt-5">

                    <div onClick={() => setstatus(true)}>
                        <span className="text-gray-400 text-[15px]">Status</span>

                        {/* Show Data */}
                        {statsdata.length === 0 ? (
                            <p className="text-gray-500 text-sm">Set your status</p>
                        ) : (
                            statsdata.map((p, index) => (
                                <div key={index}>
                                    <h1 className="text-white">{p.message}</h1>
                                    <p>{p.selectedEmoji}</p>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Modal */}
                    {status && (
                        <div className="fixed inset-0 h-screen flex items-center justify-center bg-black/50 z-50">

                            <div className="bg-black w-105 h-137.5 relative left-107 rounded-xl shadow-xl p-5">

                                {/* Header */}
                                <div
                                    className="flex items-center gap-2 cursor-pointer mb-3"
                                    onClick={() => setstatus(false)}
                                >
                                    <span className="text-white gap-2 flex text-lg font-semibold">   <svg
                                        fill="#bababa"
                                        height="20px"
                                        width="20px"
                                        viewBox="0 0 477.18 477.18"
                                    >
                                        <path d="M145.188,238.575l215.5-215.5c5.3-5.3,5.3-13.8,0-19.1s-13.8-5.3-19.1,0l-225.1,225.1c-5.3,5.3-5.3,13.8,0,19.1l225.1,225c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4c5.3-5.3,5.3-13.8,0-19.1L145.188,238.575z" />
                                    </svg>
                                        Status</span>
                                </div>

                                <p className='text-[13px] text-gray-300 mb-4'>
                                    Add an emoji to let others know your status.
                                </p>

                                {/* Emoji Picker */}
                                <div className="relative mt-4">

                                    <button
                                        onClick={() => setShowEmoji(!showEmoji)}
                                        className="bg-green-950 rounded-full flex items-center gap-2 px-4 py-2"
                                    >
                                        <span className="text-xl">{selectedEmoji}</span>
                                        <span className="text-gray-400">▼</span>
                                    </button>

                                    {showEmoji && (
                                        <div className="absolute mt-2 z-50">
                                            <EmojiPicker
                                                onEmojiClick={(emojiData) => {
                                                    setSelectedEmoji(emojiData.emoji);
                                                    setShowEmoji(false);
                                                }}
                                            />
                                        </div>
                                    )}

                                </div>

                                {/* Input */}
                                <input
                                    className='w-full mt-5 text-sm p-3 border border-green-500 rounded-xl bg-transparent text-white'
                                    type="text"
                                    placeholder='Message'
                                    value={message}
                                    onChange={(e) => setmessage(e.target.value)}
                                />

                                {/* Save Button */}
                                <button
                                    className='bg-green-500 hover:bg-green-600 text-white rounded-3xl text-sm py-3 w-full mt-6'
                                    onClick={handleStatus}
                                >
                                    Save
                                </button>

                            </div>
                        </div>
                    )}

                </div>

                {/* Right Arrow */}
                <div className="text-gray-400 text-2xl mt-5">
                    <svg
                        width="25px"
                        height="30px"
                        viewBox="0 0 1024 1024"
                        className="icon"
                    >
                        <path
                            d="M364.8 106.666667L298.666667 172.8 637.866667 512 298.666667 851.2l66.133333 66.133333L768 512z"
                            fill="#b8b8b8"
                        />
                    </svg>
                </div>

            </div>

        </div>
    );
};

export default Status;