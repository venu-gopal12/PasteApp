import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    } else {
      setTitle("");
      setValue("");
    }
  }, [pasteId]);

  function createPaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="m-6 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
        {/* Title row */}
        <div className="flex flex-row gap-4 items-center">
          <input
            className="flex-1 p-3 border border-gray-300 rounded-xl shadow-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Enter a title for your paste"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={createPaste}
            className="px-5 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 active:bg-blue-800 transition font-medium"
          >
            {pasteId ? "Update My Paste" : "Create Paste"}
          </button>
        </div>

        {/* Code area */}
        <div className="mt-6">
          <textarea
            className="w-full h-96 p-4 border border-gray-300 rounded-xl font-mono text-sm shadow-inner bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            value={value}
            placeholder="Write or paste your code here..."
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
