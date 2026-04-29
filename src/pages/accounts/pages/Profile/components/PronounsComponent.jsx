import { useState } from "react";

  function PronounsComponent() {
  const [pronouns, setpronouns] = useState(false);
  const [pn, setpn] = useState("");
  const [selectedPn, setSelectedPn] = useState("");

  // Suggestions list
  const pronounsList = [
    "He / Him / His",
    "She / Her / Hers",
    "They / Them / Theirs",
    "He / Him / His / They / Them / Theirs",
    "She / Her / Hers / They / Them / Theirs",
    "Prefer not to say",
  ];

  // Filter suggestions
  const filteredPronouns = pronounsList.filter((p) =>
    p.toLowerCase().includes(pn.toLowerCase())
  );

  // Save handler
  const handlepn = () => {
    setSelectedPn(pn);
    setpronouns(false);
  };

  return (
    <div className=" text-white p-5">

      {/* PROFILE SECTION */}
      <div className="   flex items-center justify-between hover:cursor-pointer">
        <div className="flex flex-col gap-1 ">
          <div onClick={() => setpronouns(true)}>
            <span className="text-gray-400 text-[15px] relative right-5">Pronouns</span>

            <span className="text-white text-[15px] relative right-5 font-medium flex">
              {selectedPn || "Select your pronouns"}
            </span>
          </div>
        </div>

        {/* Arrow */}
        <div className="text-gray-400 text-2xl absolute right-11">  <svg className="relative left-5" width="25px" height="30px" viewBox="0 0 1024 1024" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M364.8 106.666667L298.666667 172.8 637.866667 512 298.666667 851.2l66.133333 66.133333L768 512z" fill="#b8b8b8"></path></g></svg></div>
      </div>

      {/* MODAL */}
      {pronouns && (
        <div className="fixed inset-0 flex  h-screen items-center justify-center bg-black/50 z-50">

          <div className="absolute  right-1  h-screen  bg-[#121212] w-105 rounded-xl shadow-xl p-6">

            {/* HEADER */}
            <div
              onClick={() => setpronouns(false)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <span><svg
                      fill="#bababa"
                      height="20px"
                      width="20px"
                      viewBox="0 0 477.18 477.18"
                    >
                      <path d="M145.188,238.575l215.5-215.5c5.3-5.3,5.3-13.8,0-19.1s-13.8-5.3-19.1,0l-225.1,225.1c-5.3,5.3-5.3,13.8,0,19.1l225.1,225c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4c5.3-5.3,5.3-13.8,0-19.1L145.188,238.575z" />
                    </svg></span>
              <h2 className="text-lg font-semibold">Pronouns</h2>
            </div>

            <p className="text-sm mt-3">
              Your pronouns are shown on your profile.
            </p>

            {/* INPUT + SUGGESTIONS */}
            <div className="relative mt-4">
              <input
                className="w-full border text-sm font-light border-green-500 rounded-xl p-3 bg-transparent outline-none"
                type="text"
                placeholder="Pronouns"
                value={pn}
                onChange={(e) => setpn(e.target.value)}
              />

              {/* Suggestions */}
              {pn && (
                <div className="absolute w-full bg-black border border-gray-600 rounded-xl mt-1 max-h-90 overflow-y-auto">
                  {filteredPronouns.length > 0 ? (
                    filteredPronouns.map((item, index) => (
                      <div
                        key={index}
                        onClick={() => {
                          setSelectedPn(item);
                          setpn(item);
                          setpronouns(false)
                        }}
                        className={`p-3 cursor-pointer flex text-sm font-light justify-between ${
                          selectedPn === item
                            ? "bg-green-900"
                            : "hover:bg-green-800"
                        }`}
                      >
                        <span>{item}</span>

                        {selectedPn === item && (
                          <span className="text-green-400">✔</span>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="p-3 text-gray-400">
                      No results found
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* SAVE BUTTON */}
            <button
              className="bg-green-500 text-white rounded-3xl text-sm p-3 w-full mt-4"
              onClick={handlepn}
            >
              Save
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default PronounsComponent