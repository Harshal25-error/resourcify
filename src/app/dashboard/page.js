'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [myItems, setMyItems] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const getData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/login');
        return;
      }
      setUser(user);

      const { data: itemsData } = await supabase
        .from('items')
        .select('*')
        .eq('owner_id', user.id)
        .order('created_at', { ascending: false });

      if (itemsData) setMyItems(itemsData);

      const { data: requestsData } = await supabase
        .from('requests')
        .select('*, items!inner(*)')
        .eq('items.owner_id', user.id); 

      if (requestsData) setIncomingRequests(requestsData);
      
      setLoading(false);
    };

    getData();
  }, [router]);

  const handleRequestAction = async (requestId, newStatus) => {
    const { error } = await supabase
      .from('requests')
      .update({ status: newStatus })
      .eq('id', requestId);

    if (error) {
      alert('Error updating request');
    } else {
      setIncomingRequests((prev) => 
        prev.map(req => req.id === requestId ? { ...req, status: newStatus } : req)
      );
    }
  };

  const handleDeleteItem = async (itemId) => {
    const isConfirmed = window.confirm("Are you sure? This will delete the item and all its requests.");
    
    if (!isConfirmed) return;

    await supabase
      .from('requests')
      .delete()
      .eq('item_id', itemId);

    const { error } = await supabase
      .from('items')
      .delete()
      .eq('id', itemId);

    if (error) {
      alert("Error deleting item: " + error.message);
    } else {
      setMyItems((prev) => prev.filter((item) => item.id !== itemId));
    }
  };

  const getCategoryColor = (cat) => {
    switch(cat) {
      case 'Electronics': return 'bg-blue-100 text-blue-700';
      case 'Books': return 'bg-yellow-100 text-yellow-700';
      case 'Stationery': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) return <div className="p-12 text-center text-gray-500">Loading dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 mt-1">Manage your items and requests</p>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link 
              href="/items/create" 
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition flex items-center gap-2"
            >
              <span>+</span> List New Item
            </Link>
            <button 
              onClick={async () => { await supabase.auth.signOut(); router.push('/'); }}
              className="text-red-600 bg-red-50 px-6 py-2.5 rounded-xl font-medium hover:bg-red-100 transition"
            >
              Sign Out
            </button>
          </div>
        </div>

        {incomingRequests.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-orange-100 p-6 mb-10">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              🔔 Incoming Requests <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full">{incomingRequests.length}</span>
            </h2>
            <div className="space-y-3">
              {incomingRequests.map((req) => (
                <div key={req.id} className="flex flex-col md:flex-row justify-between items-center border border-gray-100 p-4 rounded-xl bg-orange-50/30">
                  <div className="mb-2 md:mb-0 text-gray-700 text-sm">
                    <span className="font-semibold">Student</span> wants <span className="font-bold text-indigo-600">{req.items.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase ${
                      req.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      req.status === 'Approved' ? 'bg-green-100 text-green-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {req.status}
                    </span>
                    {req.status === 'Pending' && (
                      <>
                        <button onClick={() => handleRequestAction(req.id, 'Approved')} className="bg-white border border-green-200 text-green-600 hover:bg-green-50 px-3 py-1 rounded-lg text-xs font-bold transition">Accept</button>
                        <button onClick={() => handleRequestAction(req.id, 'Declined')} className="bg-white border border-red-200 text-red-600 hover:bg-red-50 px-3 py-1 rounded-lg text-xs font-bold transition">Decline</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <h2 className="text-xl font-bold text-gray-900 mb-6">Your Listed Items</h2>
        
        {myItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-400">You haven't listed any items yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myItems.map((item) => (
              <div key={item.id} className="bg-white border border-gray-100 rounded-xl p-5 hover:shadow-md transition-all flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                  <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${
                    item.status === 'Available' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
                
                <h3 className="font-bold text-gray-900 mb-1">{item.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-4 flex-1">{item.description}</p>
                
                <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                  <Link href={`/items/${item.id}`} className="text-xs font-medium text-indigo-600 hover:underline">
                    View Page
                  </Link>
                  <button 
                    onClick={() => handleDeleteItem(item.id)}
                    className="text-gray-400 hover:text-red-600 text-xs font-medium flex items-center gap-1 transition-colors px-2 py-1 rounded hover:bg-red-50"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}