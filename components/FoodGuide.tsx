
import React from 'react';

const FoodGuide: React.FC = () => {
  const guides = [
    { title: 'দুধ বাড়ানোর খাবার', icon: '🥛', content: 'খৈল, গমের ভূষি, এবং চালের কুঁড়া নিয়মিত সঠিক পরিমাণে দিন।' },
    { title: 'বর্ষাকালীন খাবার', icon: '🌧️', content: 'বর্ষায় কাঁচা ঘাসের সাথে সামান্য খড় মিশিয়ে দিন যাতে পেট ফাঁপা না হয়।' },
    { title: 'নিষিদ্ধ খাবার', icon: '🚫', content: 'পচা বা ছত্রাকযুক্ত কুঁড়া, বিষাক্ত আগাছা এবং অতিরিক্ত ইউরিয়া মিশ্রিত খাবার দেবেন না।' },
    { title: 'আদর্শ রুটিন', icon: '⏰', content: 'দিনে অন্তত ৩ বার সময়মতো খাবার দিন। রাতে পর্যাপ্ত জাবর কাটার সুযোগ দিন।' }
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-grameen-green">খাদ্য ও পুষ্টি নির্দেশিকা</h2>
      
      <div className="grid grid-cols-1 gap-4">
        {guides.map((g, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-green-50 flex gap-4">
            <span className="text-4xl">{g.icon}</span>
            <div>
              <h3 className="font-bold text-grameen-green">{g.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{g.content}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-green-800 text-white p-6 rounded-2xl shadow-lg mt-6">
        <h3 className="text-lg font-bold mb-2">টিপস:</h3>
        <p className="text-sm italic">"প্রতিদিন অন্তত এক বেলা দানাদার খাবারের সাথে কিছু কাঁচা ঘাস মিশিয়ে দিলে পশুর স্বাস্থ্য ভালো থাকে।"</p>
      </div>
    </div>
  );
};

export default FoodGuide;
