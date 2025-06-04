"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { format } from 'date-fns';
import { 
  ArrowDownTrayIcon, 
  TrashIcon, 
  PencilIcon,
  ShareIcon
} from '@heroicons/react/24/outline';

export default function ImageCard({ 
  item, 
  type, 
  onDelete, 
  onDownload, 
  onEdit,
  onShare 
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleImageLoad = () => {
    setIsLoading(false);
    setError(false);
  };

  const handleImageError = () => {
    setIsLoading(false);
    setError(true);
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow">
      {/* Image Container */}
      <div className="aspect-square relative overflow-hidden bg-gray-100">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
          </div>
        )}
        
        {error ? (
          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
            <span>Failed to load image</span>
          </div>
        ) : (
          <Image
            src={item.imageUrl}
            alt={item.name || `${type} image`}
            fill
            className={`object-cover transition-opacity duration-300 ${
              isLoading ? 'opacity-0' : 'opacity-100'
            }`}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        )}
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDownload(item);
              }}
              className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
              title="Download"
            >
              <ArrowDownTrayIcon className="h-5 w-5 text-gray-600" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(item);
              }}
              className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
              title="Edit"
            >
              <PencilIcon className="h-5 w-5 text-gray-600" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onShare(item);
              }}
              className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
              title="Share"
            >
              <ShareIcon className="h-5 w-5 text-gray-600" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(item);
              }}
              className="p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
              title="Delete"
            >
              <TrashIcon className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Image Info */}
      <div className="p-4">
        <h3 className="font-medium text-gray-900 truncate">
          {item.name || `${type} ${item.id}`}
        </h3>
        <p className="text-sm text-gray-500">
          {format(new Date(item.createdAt), 'MMM d, yyyy')}
        </p>
      </div>
    </div>
  );
}