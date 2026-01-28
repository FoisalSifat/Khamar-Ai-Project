
import React from 'react';
import { StorageService } from '../services/storageService';

const Dashboard: React.FC = () => {
  const user = StorageService.getUser();
  const records = StorageService.getRecords();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-green-100">
        <h2 className="text-xl font-bold text-grameen-green mb-1">আসসালামু আলাইকুম, {user?.name || 'কৃষক ভাই'}</h2>
        <p className="text-gray-600">আপনার খামার আজ কেমন আছে?</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100 text-center">
          <p className="text-3xl">🐄</p>
          <p className="text-sm text-gray-500">মোট প্রাণী</p>
          <p className="text-xl font-bold text-grameen-green">{records.length} টি</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-green-100 text-center">
          <p className="text-3xl">🥛</p>
          <p className="text-sm text-gray-500">আজকের দুধ</p>
          <p className="text-xl font-bold text-grameen-green">
            {records.reduce((acc, curr) => acc + curr.milkOutput, 0)} লিটার
          </p>
        </div>
      </div>

      <div className="bg-green-50 p-4 rounded-xl border border-green-200">
        <h3 className="font-bold text-grameen-green mb-2">আজকের পরামর্শ</h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          বর্তমানে প্রচণ্ড গরম। আপনার গবাদি পশুকে পর্যাপ্ত পরিষ্কার জল এবং ছায়াযুক্ত স্থানে রাখুন। খাবারের সাথে হালকা লবণ মিশিয়ে দিতে পারেন।
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        <img src="https://picsum.photos/seed/farming/600/300" alt="Farming" className="rounded-xl object-cover w-full h-40 shadow-inner" />
      </div>
    </div>
  );
};

export default Dashboard;
