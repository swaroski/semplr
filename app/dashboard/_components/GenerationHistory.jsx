"use client";

import React, { useContext } from 'react';
import { RealtimeContext } from '../../_context/RealtimeContext';
import { format } from 'date-fns';
import Image from 'next/image';

export default function GenerationHistory() {
  const { logos, stickers, portraits } = useContext(RealtimeContext);

  const allGenerations = [...logos, ...stickers, ...portraits]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 50);

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Recent Generations</h3>
      </div>
      <div className="divide-y divide-gray-200">
        {allGenerations.map((item) => (
          <div key={item.id} className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 relative">
                <Image
                  src={item.imageUrl || item.image}
                  alt={item.name || 'Generated image'}
                  width={48}
                  height={48}
                  className="rounded-md object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {item.name || `${item.type} generation`}
                </p>
                <p className="text-sm text-gray-500">
                  {format(new Date(item.createdAt), 'MMM d, yyyy h:mm a')}
                </p>
              </div>
            </div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
              ${item.type === 'logo' ? 'bg-blue-100 text-blue-800' : 
                item.type === 'sticker' ? 'bg-pink-100 text-pink-800' : 
                'bg-green-100 text-green-800'}`}
            >
              {item.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}