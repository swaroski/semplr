"use client";

import React from "react";
import Image from "next/image";

function PortraitList({ portraits = [] }) {
  // Helper function to safely format dates
  const formatDate = (createdAt) => {
    if (!createdAt) return "";
    
    try {
      // Handle Firestore Timestamp
      if (createdAt.toDate) {
        return createdAt.toDate().toLocaleDateString();
      }
      // Handle regular Date objects or timestamps
      return new Date(createdAt).toLocaleDateString();
    } catch (error) {
      console.error("Error formatting date:", error);
      return "";
    }
  };

  if (!portraits.length) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No portraits available</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {portraits.map((portrait, index) => (
        <div
          key={portrait.id || index}
          className="rounded-lg border border-gray-200 shadow-sm hover:shadow-lg p-4 flex flex-col items-center"
        >
          <div className="relative w-[150px] h-[150px]">
            {portrait.image ? (
              <Image
                src={portrait.image}
                alt={portrait.title || `Portrait ${index + 1}`}
                fill
                className="rounded-lg object-cover"
                sizes="150px"
                priority={index < 4}
                unoptimized
              />
            ) : (
              <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-gray-400">No image</span>
              </div>
            )}
          </div>
          <h2 className="text-center text-lg font-medium mt-2">
            {portrait.title || `Portrait ${index + 1}`}
          </h2>
          {portrait.createdAt && (
            <p className="text-sm text-gray-500 mt-1">
              {formatDate(portrait.createdAt)}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default PortraitList;