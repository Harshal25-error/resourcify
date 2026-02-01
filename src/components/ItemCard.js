'use client';

import Link from 'next/link';

export default function ItemCard({ item }) {
  const getBadgeStyle = (cat) => {
    switch(cat) {
      case 'Electronics': return 'bg-blue-100 text-blue-800';
      case 'Books': return 'bg-amber-100 text-amber-800';
      case 'Stationery': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-indigo-300 transition-all duration-200 flex flex-col p-5">
      
      <div className="flex justify-between items-start mb-3">
        <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${getBadgeStyle(item.category)}`}>
          {item.category}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">
          {item.name}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2">
          {item.description || "No description provided."}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-gray-100">
        <Link 
          href={`/items/${item.id}`}
          className="block w-full text-center py-2 rounded-lg bg-indigo-50 text-indigo-700 font-semibold text-sm hover:bg-indigo-600 hover:text-white transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}