
import React from 'react';
import { StorageService } from '../services/storageService';

const EmergencyMode: React.FC = () => {
  const vets = StorageService.getVets();

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-10 duration-500">
      <div className="bg-red-600 text-white p-6 rounded-2xl text-center shadow-xl">
        <h2 className="text-2xl font-bold mb-2">🚨 গরু খুব অসুস্থ?</h2>
        <p>ঘাবড়াবেন না। নিচে দ্রুত পদক্ষেপগুলো অনুসরণ করুন।</p>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-4 rounded-xl border-l-4 border-red-500 shadow-sm">
          <h3 className="font-bold text-red-600 mb-2">১. দ্রুত করুন:</h3>
          <ul className="list-disc ml-5 text-sm space-y-1">
            <li>অসুস্থ পশুকে অন্য পশুদের থেকে আলাদা করুন।</li>
            <li>ঠান্ডা এবং বাতাসযুক্ত স্থানে রাখুন।</li>
            <li>শরীরের তাপমাত্রা খুব বেশি হলে মাথায় জল দিন।</li>
          </ul>
        </div>

        <div className="bg-white p-4 rounded-xl border-l-4 border-yellow-500 shadow-sm">
          <h3 className="font-bold text-yellow-600 mb-2">২. কি করবেন না:</h3>
          <ul className="list-disc ml-5 text-sm space-y-1">
            <li>না জেনে কোনো ইনজেকশন দেবেন না।</li>
            <li>জোর করে কিছু খাওয়ানোর চেষ্টা করবেন না।</li>
            <li>কবিরাজি বা টোটকা চিকিৎসা করে সময় নষ্ট করবেন না।</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-gray-800">৩. নিকটস্থ ডাক্তারকে কল দিন:</h3>
          {vets.slice(0, 2).map((v) => (
            <div key={v.id} className="bg-green-50 p-4 rounded-xl flex justify-between items-center border border-green-200">
              <div>
                <p className="font-bold">{v.name}</p>
                <p className="text-xs">{v.phone}</p>
              </div>
              <a href={`tel:${v.phone}`} className="bg-red-500 text-white px-6 py-2 rounded-full font-bold shadow-lg">কল করুন</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmergencyMode;
