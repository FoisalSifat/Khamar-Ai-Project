
import React, { useState } from 'react';
import { AnimalType, AIAdvice } from '../types';
import { getLivestockAdvice } from '../services/geminiService';

const AISolver: React.FC = () => {
  const [animal, setAnimal] = useState<AnimalType>(AnimalType.COW);
  const [problem, setProblem] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<AIAdvice | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!problem.trim()) return;
    setLoading(true);
    try {
      const result = await getLivestockAdvice(animal, problem);
      setAdvice(result);
    } catch (error) {
      console.error(error);
      alert('দুঃখিত, কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold text-grameen-green mb-4">গবাদি পশুর সমস্যা সমাধান (AI)</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">প্রাণীর ধরণ</label>
            <div className="flex gap-2">
              {Object.values(AnimalType).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setAnimal(type)}
                  className={`flex-1 py-2 rounded-lg border transition-all ${
                    animal === type ? 'bg-grameen-green text-white border-grameen-green' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">কি সমস্যা হচ্ছে? (লিখুন)</label>
            <textarea
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="w-full border p-3 rounded-lg bg-gray-50 focus:ring-2 focus:ring-green-500 outline-none"
              rows={3}
              placeholder="যেমন: জ্বর, খাওয়া বন্ধ করে দিয়েছে, ক্ষুরে ঘা..."
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-grameen-green text-white py-4 rounded-xl font-bold shadow-lg hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'তথ্য খোঁজা হচ্ছে...' : 'সমাধান খুঁজুন'}
          </button>
        </form>
      </div>

      {advice && (
        <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-grameen-green space-y-4 animate-in fade-in duration-500">
          <div>
            <h3 className="font-bold text-red-600 flex items-center gap-2">
              ⚠️ সতর্কবাণী
            </h3>
            <p className="text-sm bg-red-50 p-3 rounded-lg mt-1 text-red-800">{advice.warning}</p>
          </div>
          
          <div>
            <h3 className="font-bold text-grameen-green">সম্ভাব্য কারণ:</h3>
            <ul className="list-disc ml-5 text-sm space-y-1 mt-1">
              {advice.causes.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-grameen-green">প্রাথমিক করণীয়:</h3>
            <ul className="list-disc ml-5 text-sm space-y-1 mt-1">
              {advice.advice.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>

          <p className="text-[10px] text-gray-400 italic">
            * এই তথ্য কৃত্রিম বুদ্ধিমত্তা দ্বারা তৈরি। এটি ডাক্তারি পরামর্শের বিকল্প নয়।
          </p>
        </div>
      )}
    </div>
  );
};

export default AISolver;
