import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Check, Copy } from "lucide-react";

const ViewPaste = () => {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);

  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p._id === id);

  function handleCopy() {
    navigator.clipboard.writeText(paste?.content || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="m-6">
      {/* Title */}
      <div className="flex flex-row gap-4 place-content-between">
        <input
          className="p-2 border border-gray-300 rounded-xl shadow-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
          type="text"
          placeholder="Title"
          disabled
          value={paste?.title || ""}
        />
      </div>

      {/* Code block */}
      <div className="mt-4 rounded-xl overflow-hidden bg-[#1e1e1e] text-white shadow-lg border border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between bg-[#2d2d2d] px-4 py-2">
          {/* macOS dots */}
          <div className="flex gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
          </div>

          {/* Copy button */}
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md hover:bg-[#3a3a3a] active:bg-[#4a4a4a] transition"
            title="Copy code"
          >
            {copied ? (
              <Check className="w-5 h-5 text-green-400" />
            ) : (
              <Copy className="w-5 h-5 text-gray-300" />
            )}
          </button>
        </div>

        {/* Code content */}
        <pre className="p-4 text-sm font-mono overflow-x-auto h-96 leading-relaxed scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-[#1e1e1e]">
          <code>{paste?.content || ""}</code>
        </pre>
      </div>
    </div>
  );
};

export default ViewPaste;
