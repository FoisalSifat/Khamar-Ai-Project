
import React, { useState } from 'react';
import { StorageService } from '../services/storageService';
import { Vet } from '../types';

const VetFinder: React.FC = () => {
  const [vets] = useState<Vet[]>(StorageService.getVets());

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-grameen-green">নিকটস্থ পশু চিকিৎসক</h2>
      
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-3">
        <span className="text-2xl">📍</span>
        <p className="text-xs text-blue-800">আপনার অবস্থানের আশেপাশে থাকা অভিজ্ঞ চিকিৎসকদের তালিকা নিচে দেয়া হলো।</p>
      </div>

      <div className="space-y-3">
        {vets.map((v) => (
          <div key={v.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{v.name}</h3>
              <p className="text-sm text-gray-600">{v.area}</p>
              <p className="text-xs text-gray-500">সময়: {v.availableTime}</p>
            </div>
            <a
              href={`tel:${v.phone}`}
              className="bg-green-600 text-white p-3 rounded-full shadow-md hover:bg-green-700 transition-all flex items-center justify-center"
            >
              📞
            </a>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h3 className="font-bold mb-2">জরুরী নাম্বার:</h3>
        <div className="bg-red-50 p-3 rounded-lg border border-red-100">
          <p className="text-sm text-red-700 font-bold">প্রাণিসম্পদ অধিদপ্তর হেল্পলাইন: ১৬১২৩</p>
        </div>
      </div>
    </div>
  );
};

export default VetFinder;
