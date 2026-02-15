import { useQuery } from '@tanstack/react-query';
import { dashboardAPI } from '../services/api';
import { Building2, Users, DollarSign, MessageSquare } from 'lucide-react';

function StatCard({ icon: Icon, title, value, color }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-4 rounded-full ${color}`}>
          <Icon size={28} className="text-white" />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const response = await dashboardAPI.getStats();
      return response.data.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Building2}
          title="Total Properties"
          value={data?.total_properties || 0}
          color="bg-primary-600"
        />
        <StatCard
          icon={Users}
          title="Active Tenants"
          value={data?.active_tenants || 0}
          color="bg-forest-600"
        />
        <StatCard
          icon={DollarSign}
          title="Total Revenue"
          value={`KES ${(data?.total_revenue || 0).toLocaleString()}`}
          color="bg-yellow-500"
        />
        <StatCard
          icon={MessageSquare}
          title="Total Messages"
          value={data?.total_payments || 0}
          color="bg-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <p className="text-gray-600">No recent activity</p>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <button className="w-full btn-primary text-left">
              Add New Tenant
            </button>
            <button className="w-full btn-success text-left">
              Record Payment
            </button>
            <button className="w-full btn-secondary text-left">
              Send SMS Campaign
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
