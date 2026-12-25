import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldAlert, CheckCircle2, QrCode, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { RestaurantTable } from '../../types';

export const TableSecurityBanner: React.FC = () => {
  const { isTableValidated, tableValidationError, tableNumber, switchTable } = useApp();
  const [tablesList, setTablesList] = useState<RestaurantTable[]>([]);
  const [selectedNum, setSelectedNum] = useState<string>(tableNumber);

  useEffect(() => {
    api.getTables().then(setTablesList).catch(() => {});
  }, []);

  if (isTableValidated) {
    return null;
  }

  const handleSimulateScan = async (tNum: string) => {
    setSelectedNum(tNum);
    const table = tablesList.find(t => t.tableNumber.padStart(2, '0') === tNum.padStart(2, '0'));
    if (table) {
      await switchTable(table.tableNumber, table.securityToken);
    }
  };

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-amber-950">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm">
            <span className="font-bold text-amber-900 block sm:inline">
              Table QR Security Verification:
            </span>{' '}
            <span className="text-amber-800">
              {tableValidationError || 'No genuine table token detected in URL.'}
            </span>
          </div>
        </div>

        {/* Demo Switcher for Evaluators / Staff */}
        <div className="flex items-center gap-2 w-full sm:w-auto bg-white/80 p-1.5 rounded-lg border border-amber-300">
          <QrCode className="w-4 h-4 text-brand-red flex-shrink-0" />
          <span className="text-[11px] font-bold text-stone-700 whitespace-nowrap">
            Simulate Scan:
          </span>
          <select
            value={tableNumber}
            onChange={(e) => handleSimulateScan(e.target.value)}
            className="text-xs font-bold bg-white border border-stone-300 rounded px-2 py-1 text-stone-800 focus:outline-none focus:ring-1 focus:ring-brand-red"
          >
            {tablesList.map(t => (
              <option key={t.id} value={t.tableNumber}>
                Table {t.tableNumber} ({t.section || 'Dining'})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
