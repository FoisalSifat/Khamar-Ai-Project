
import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storageService';
import { FarmRecord, AnimalType } from '../types';

const RecordSystem: React.FC = () => {
  const [records, setRecords] = useState<FarmRecord[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newRecord, setNewRecord] = useState<Partial<FarmRecord>>({
    animalType: AnimalType.COW,
    healthStatus: 'সুস্থ',
    milkOutput: 0
  });

  useEffect(() => {
    setRecords(StorageService.getRecords());
  }, []);

  const handleSave = () => {
    if (!newRecord.tagId) return alert('ট্যাগ আইডি দিন');
    const record: FarmRecord = {
      id: Date.now().toString(),
      tagId: newRecord.tagId!,
      animalType: newRecord.animalType as AnimalType,
      vaccinationDate: new Date().toISOString().split('T')[0],
      milkOutput: Number(newRecord.milkOutput) || 0,
      lastFeedingTime: new Date().toLocaleTimeString(),
      healthStatus: newRecord.healthStatus as 'সুস্থ' | 'অসুস্থ'
    };
    StorageService.saveRecord(record);
    setRecords(StorageService.getRecords());
    setShowForm(false);
    setNewRecord({ animalType: AnimalType.COW, healthStatus: 'সুস্থ', milkOutput: 0 });
  };

  const handleDelete = (id: string) => {
    StorageService.deleteRecord(id);
    setRecords(StorageService.getRecords());
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-grameen-green">খামারের রেকর্ড</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-grameen-green text-white px-4 py-2 rounded-lg font-bold"
        >
          নতুন যোগ করুন
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">নতুন প্রাণী যোগ করুন</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="ট্যাগ আইডি / নাম"
                className="w-full border p-2 rounded-lg"
                onChange={(e) => setNewRecord({ ...newRecord, tagId: e.target.value })}
              />
              <select
                className="w-full border p-2 rounded-lg"
                onChange={(e) => setNewRecord({ ...newRecord, animalType: e.target.value as AnimalType })}
              >
                {Object.values(AnimalType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <input
                type="number"
                placeholder="আজকের দুধ (লিটার)"
                className="w-full border p-2 rounded-lg"
                onChange={(e) => setNewRecord({ ...newRecord, milkOutput: Number(e.target.value) })}
              />
              <div className="flex gap-2">
                <button onClick={handleSave} className="flex-1 bg-grameen-green text-white py-2 rounded-lg">সেভ করুন</button>
                <button onClick={() => setShowForm(false)} className="flex-1 bg-gray-200 py-2 rounded-lg">বাতিল</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {records.length === 0 ? (
          <p className="text-center text-gray-500 py-10">কোনো রেকর্ড নেই।</p>
        ) : (
          records.map((r) => (
            <div key={r.id} className="bg-white p-4 rounded-xl shadow-sm border flex justify-between items-center">
              <div>
                <p className="font-bold">{r.tagId} ({r.animalType})</p>
                <p className="text-xs text-gray-500">দুধ: {r.milkOutput} লিটার | শেষ টিকা: {r.vaccinationDate}</p>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${r.healthStatus === 'সুস্থ' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {r.healthStatus}
                </span>
              </div>
              <button onClick={() => handleDelete(r.id)} className="text-red-400 p-2">🗑️</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecordSystem;
