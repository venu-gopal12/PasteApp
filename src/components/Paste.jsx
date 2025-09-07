import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import { toast } from "react-toastify";
import {
  Pencil,
  Trash2,
  Share2,
  Eye,
  Copy,
  Calendar,
} from "lucide-react"; // icons
import "react-toastify/dist/ReactToastify.css";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPastes(pasteId));
    toast.error("Paste deleted!");
  }

  return (
    <div className="container mx-auto p-6 text-gray-200 ">
      {/* Heading */}
      <h1 className="text-2xl font-bold mb-6 text-blue-400">All Pastes</h1>

      {/* Search Box */}
      <input
        className="p-3 border border-gray-600 rounded-xl mb-6 w-full text-gray-200 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50"
        type="search"
        placeholder="🔍 Search by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Paste Cards */}
      <div className="flex flex-col gap-6  bg-gray-50">
        {filteredData.map((paste) => (
          <div
            key={paste._id}
            className="border border-gray-700 rounded-xl p-5 shadow-md hover:shadow-lg transition bg-transparent"
          >
            {/* Title + Actions */}
            <div className="flex justify-between items-start mb-3">
              <h1 className="text-lg font-semibold text-black">
                {paste.title}
              </h1>

              {/* Action Icons */}
              <div className="flex gap-3">
                <Link title="Edit" to={`/?pasteId=${paste?._id}`}>
                  <Pencil className="w-5 h-5 text-green-400 hover:text-green-500 transition" />
                </Link>
                <button
                  title="Delete"
                  onClick={() => handleDelete(paste?._id)}
                >
                  <Trash2 className="w-5 h-5 text-red-400 hover:text-red-500 transition" />
                </button>
                <Link title="Share" to={`/paste/${paste._id}`}>
                  <Share2 className="w-5 h-5 text-yellow-400 hover:text-yellow-500 transition" />
                </Link>
                <Link title="View" to={`/paste/${paste._id}`}>
                  <Eye className="w-5 h-5 text-blue-400 hover:text-blue-500 transition" />
                </Link>
                <button
                  title="Copy"
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success("Copied to clipboard!");
                  }}
                >
                  <Copy className="w-5 h-5 text-purple-400 hover:text-purple-500 transition" />
                </button>
              </div>
            </div>
            <hr className="border-t-2 border-black my-4" />


            {/* Content */}
            <p className="text-black text-sm mb-4 truncate h-12 mt-5 whitespace-pre-wrap">
              {paste.content}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between text-sm text-gray-500">
              {/* Date moved to right side */}
              <div></div>
              <span className="flex items-center gap-2 text-gray-400">
                <Calendar className="w-4 h-4" />
                {new Date(paste.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Paste;
