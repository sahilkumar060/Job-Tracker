import React from 'react';

function Navbar() {

    return (
        <nav className="sticky top-0 z-10 h-16 bg-white border-b border-gray-200 px-4 md:px-8 flex items-center justify-between">

            <div className="relative flex items-center">
                <input
                    type="text"
                    className="w-48 sm:w-80 h-10 pl-3.5 pr-8 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    placeholder="🔍 Search companies or roles..."
                />
            </div>

            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center">
                    SK
                </div>
                <div className="leading-tight hidden sm:block">
                    <p className="font-semibold text-sm text-gray-900">Sahil Kumar</p>
                    <p className="text-xs text-gray-500">Student</p>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
