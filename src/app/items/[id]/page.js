'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useParams, useRouter } from 'next/navigation';

export default function ItemDetails() {
  const { id } = useParams();
  const router = useRouter();
  
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [requestStatus, setRequestStatus] = useState(null);

  useEffect(() => {
    const getData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setCurrentUser(user);

      const { data: itemData, error } = await supabase
        .from('items')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching item:', error);
      } else {
        setItem(itemData);
      }

      if (user) {
        const { data: requestData } = await supabase
          .from('requests')
          .select('status')
          .eq('item_id', id)
          .eq('borrower_id', user.id)
          .maybeSingle();

        if (requestData) {
          setRequestStatus(requestData.status);
        }
      }
      setLoading(false);
    };

    getData();
  }, [id]);

  const handleRequest = async () => {
    if (!currentUser) {
      alert('Please login to request items!');
      router.push('/login');
      return;
    }

    const confirmRequest = window.confirm(`Do you want to request to borrow "${item.name}"?`);
    if (!confirmRequest) return;

    const { error } = await supabase
      .from('requests')
      .insert([{ item_id: item.id, borrower_id: currentUser.id, status: 'Pending' }]);

    if (error) {
      alert('Error: ' + error.message);
    } else {
      alert('Request Sent!');
      setRequestStatus('Pending');
    }
  };

  if (loading) return <div className="p-12 text-center text-gray-500">Loading details...</div>;
  if (!item) return <div className="p-12 text-center text-red-500">Item not found.</div>;

  const isOwner = currentUser && currentUser.id === item.owner_id;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-8 md:p-12">
        
        <div className="text-center mb-8 border-b border-gray-100 pb-8">
          <span className="inline-block bg-indigo-50 text-indigo-700 text-sm font-bold px-4 py-1.5 rounded-full mb-4">
            {item.category}
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{item.name}</h1>
          <span className={`text-sm font-medium px-3 py-1 rounded-full ${
            item.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
          }`}>
            Status: {item.status}
          </span>
        </div>

        <div className="mb-10 text-center">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Description</h3>
          <p className="text-lg text-gray-600 leading-relaxed">
            {item.description || "No description provided."}
          </p>
        </div>

        <div className="max-w-md mx-auto">
          {isOwner ? (
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl text-center text-gray-500 text-sm">
              You own this item.
            </div>
          ) : (
            <>
              {requestStatus ? (
                <button disabled className="w-full bg-yellow-50 border border-yellow-200 text-yellow-800 py-4 rounded-xl font-bold cursor-not-allowed">
                  Request Status: {requestStatus}
                </button>
              ) : (
                <button
                  onClick={handleRequest}
                  disabled={item.status !== 'Available'}
                  className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 hover:shadow-lg transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Request to Borrow
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}