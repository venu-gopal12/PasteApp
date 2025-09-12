import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Check, Copy, FileText, Calendar, ArrowLeft } from "lucide-react";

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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!paste) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200/50 p-12 max-w-md mx-auto text-center">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Paste not found</h3>
          <p className="text-gray-500 text-sm">The paste you're looking for doesn't exist or has been deleted.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <button 
              onClick={() => window.history.back()}
              className="p-2 text-gray-600 hover:text-gray-800 hover:bg-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                View Paste
              </h1>
              <p className="text-gray-600 text-sm">Read-only view of your paste</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200/50 overflow-hidden">
          {/* Paste Header */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl font-bold text-gray-800 truncate mb-2">
                  {paste.title || 'Untitled Paste'}
                </h2>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Created {formatDate(paste.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <span>{paste.content?.length || 0} characters</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy All
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Code Viewer */}
          <div className="relative">
            {/* Code block with terminal-style header */}
            <div className="bg-[#1e1e1e] text-white shadow-inner">
              {/* Terminal Header */}
              <div className="flex items-center justify-between bg-[#2d2d2d] px-6 py-3 border-b border-gray-700">
                {/* macOS-style dots */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500 shadow-sm"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500 shadow-sm"></span>
                  </div>
                  <span className="text-gray-400 text-sm font-medium ml-2">
                    {paste.title || 'untitled.txt'}
                  </span>
                </div>

                {/* Copy button in header */}
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white rounded-lg transition-all duration-200 font-medium"
                  title="Copy code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-green-400" />
                      <span className="text-green-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code content */}
              <div className="relative">
                <pre className="p-6 text-sm font-mono overflow-x-auto leading-relaxed min-h-96 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-[#1e1e1e] hover:scrollbar-thumb-gray-500">
                  <code className="text-gray-100 whitespace-pre-wrap break-words">
                    {paste.content || 'No content available'}
                  </code>
                </pre>
                
                {/* Gradient fade at bottom for long content */}
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#1e1e1e] to-transparent pointer-events-none"></div>
              </div>
            </div>
          </div>

          {/* Footer Stats */}
          <div className="bg-gray-50 border-t border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center gap-6">
                <span>Lines: {(paste.content || '').split('\n').length}</span>
                <span>Words: {(paste.content || '').split(/\s+/).filter(word => word.length > 0).length}</span>
                <span>Characters: {(paste.content || '').length}</span>
              </div>
              <div className="text-gray-500">
                Read-only mode
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;