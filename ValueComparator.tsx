import React, { useState, useMemo } from 'react';
import type { VehicleReport } from '../../types';
import { ValueIcon } from '../icons/Icons';
import { currencyFormatter } from '../../utils/formatters';
import { useTranslation } from '../../i18n/useTranslation';

interface ValueComparatorProps {
    report: VehicleReport;
}

type Condition = 'fair' | 'good' | 'excellent';

const ValueComparator: React.FC<ValueComparatorProps> = ({ report }) => {
    const { t } = useTranslation();
    const [zip, setZip] = useState('90210');
    const [condition, setCondition] = useState<Condition>('good');
    const [miles, setMiles] = useState(report.odometerEvents[0]?.reading || 50000);

    const adjustmentFactor = useMemo(() => {
        let factor = 1.0;
        if (condition === 'fair') factor *= 0.85;
        if (condition === 'excellent') factor *= 1.1;
        if (miles > 100000) factor *= 0.9;
        if (miles < 30000) factor *= 1.05;
        return factor;
    }, [condition, miles]);

    const aiValuation = useMemo(() => {
        let baseValue = report.marketValuation.retail;
        const reasons: string[] = [];
        
        if (report.accidents.length > 0) {
            baseValue *= 0.85;
            reasons.push(t('valueComparator.reasons.accidents'));
        }
        if (report.titlesAndBrands.some(t => /salvage|rebuilt/i.test(t.brand))) {
            baseValue *= 0.7;
            reasons.push(t('valueComparator.reasons.title'));
        }
        if (report.odometerEvents.some(o => o.flagged_rollback)) {
            baseValue *= 0.8;
            reasons.push(t('valueComparator.reasons.odometer'));
        }
        
        const finalValue = baseValue * adjustmentFactor;
        const range = [finalValue * 0.95, finalValue * 1.05];
        
        let explanation = t('valueComparator.aiExplanationBase');
        if (reasons.length > 0) {
            explanation += ' ' + t('valueComparator.aiExplanationAdjusted', { reasons: reasons.join(', ') });
        }
        explanation += ' ' + t('valueComparator.aiExplanationRefined');

        return { range, explanation };
    }, [report, adjustmentFactor, t]);

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex items-center mb-4">
                <ValueIcon className="h-6 w-6 mr-3 text-blue-600"/>
                <h3 className="text-xl font-bold">{t('reportSections.valueComparator')}</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div>
                    <label className="text-xs font-semibold text-gray-600">{t('valueComparator.zip')}</label>
                    <input type="text" value={zip} onChange={e => setZip(e.target.value)} className="w-full p-2 border rounded-md mt-1"/>
                </div>
                <div>
                    <label className="text-xs font-semibold text-gray-600">{t('valueComparator.condition')}</label>
                    <select value={condition} onChange={e => setCondition(e.target.value as Condition)} className="w-full p-2 border rounded-md mt-1 bg-white">
                        <option value="fair">{t('valueComparator.fair')}</option>
                        <option value="good">{t('valueComparator.good')}</option>
                        <option value="excellent">{t('valueComparator.excellent')}</option>
                    </select>
                </div>
                <div>
                    <label className="text-xs font-semibold text-gray-600">{t('valueComparator.miles')}</label>
                    <input type="number" value={miles} onChange={e => setMiles(Number(e.target.value))} className="w-full p-2 border rounded-md mt-1"/>
                </div>
            </div>

            <table className="w-full text-sm text-left">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="p-2 font-semibold">{t('tableHeaders.source')}</th>
                        <th className="p-2 font-semibold text-right">{t('tableHeaders.retailValue')}</th>
                        <th className="p-2 font-semibold text-right">{t('tableHeaders.tradeInValue')}</th>
                    </tr>
                </thead>
                <tbody>
                    {report.valuationSources.map(source => (
                        <tr key={source.provider} className="border-b">
                            <td className="p-2 font-bold">{source.provider}</td>
                            <td className="p-2 text-right">{currencyFormatter.format(source.retail * adjustmentFactor)}</td>
                            <td className="p-2 text-right">{currencyFormatter.format(source.trade_in * adjustmentFactor)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-bold text-blue-800">{t('valueComparator.aiValuationTitle')}</h4>
                <p className="text-2xl font-extrabold text-blue-900 my-2">
                    {currencyFormatter.format(aiValuation.range[0])} - {currencyFormatter.format(aiValuation.range[1])}
                </p>
                <p className="text-xs text-blue-700">{aiValuation.explanation}</p>
            </div>
        </div>
    );
};

export default ValueComparator;
