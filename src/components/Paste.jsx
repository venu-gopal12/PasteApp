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
  Search,
  FileText,
  Clock,
} from "lucide-react";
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6 py-8 max-w-6xl">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                All Pastes
              </h1>
              <p className="text-gray-600 text-sm">
                {pastes.length} paste{pastes.length !== 1 ? 's' : ''} saved
              </p>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl font-medium text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
              type="search"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Paste Cards */}
        {filteredData.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200/50 p-12 max-w-md mx-auto">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {searchTerm ? 'No pastes found' : 'No pastes yet'}
              </h3>
              <p className="text-gray-500 text-sm">
                {searchTerm 
                  ? `No pastes match "${searchTerm}". Try a different search term.`
                  : 'Create your first paste to get started!'
                }
              </p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredData.map((paste) => (
              <div
                key={paste._id}
                className="group bg-white rounded-2xl shadow-lg border border-gray-200/50 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <h2 className="text-xl font-semibold text-gray-800 truncate mb-1">
                        {paste.title}
                      </h2>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{formatDate(paste.createdAt)}</span>
                      </div>
                    </div>

                    {/* Action Icons */}
                    <div className="flex items-center gap-2 ml-4">
                      <Link 
                        title="Edit" 
                        to={`/?pasteId=${paste?._id}`}
                        className="p-2 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        title="Delete"
                        onClick={() => handleDelete(paste?._id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <Link 
                        title="Share" 
                        to={`/paste/${paste._id}`}
                        className="p-2 text-gray-400 hover:text-yellow-500 hover:bg-yellow-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                      >
                        <Share2 className="w-4 h-4" />
                      </Link>
                      <Link 
                        title="View" 
                        to={`/paste/${paste._id}`}
                        className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        title="Copy"
                        onClick={() => {
                          navigator.clipboard.writeText(paste?.content);
                          toast.success("Copied to clipboard!");
                        }}
                        className="p-2 text-gray-400 hover:text-purple-500 hover:bg-purple-50 rounded-lg transition-all duration-200 transform hover:scale-110"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <pre className="font-mono text-sm text-gray-700 whitespace-pre-wrap overflow-hidden">
                      <div className="line-clamp-4">
                        {paste.content || 'No content'}
                      </div>
                    </pre>
                  </div>
                  
                  {paste.content && paste.content.length > 200 && (
                    <div className="mt-3 text-center">
                      <Link 
                        to={`/paste/${paste._id}`}
                        className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                      >
                        <Eye className="w-4 h-4" />
                        View full content
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Paste;