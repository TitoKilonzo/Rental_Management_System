import { useQuery } from '@tanstack/react-query';
import { waterBillsAPI } from '../services/api';

export default function WaterBills() {
  const { data: bills, isLoading } = useQuery({
    queryKey: ['water-bills'],
    queryFn: async () => {
      const response = await waterBillsAPI.getAll();
      return response.data.data;
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Water Bills</h1>
        <button className="btn-primary">Add Water Bill</button>
      </div>

      <div className="card">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : bills && bills.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Previous</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Units</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {bills.map((bill) => (
                  <tr key={bill.$id}>
                    <td className="px-6 py-4 text-sm text-gray-900">{bill.month} {bill.year}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{bill.previous_reading}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{bill.current_reading}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{bill.units_consumed}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                      KES {bill.amount?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        bill.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {bill.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600 text-center py-12">No water bills yet</p>
        )}
      </div>
    </div>
  );
}
