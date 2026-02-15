import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { smsCampaignsAPI } from '../services/api';
import toast from 'react-hot-toast';
import { Send, Plus, Trash2 } from 'lucide-react';

function CampaignCard({ title, type, onContinue }) {
  return (
    <div className="card hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">{title}</h3>
      <button
        onClick={() => onContinue(type)}
        className="w-full btn-success"
      >
        Continue
      </button>
    </div>
  );
}

function SendCampaignModal({ isOpen, onClose, campaignType }) {
  const [message, setMessage] = useState('');
  const [sourceType, setSourceType] = useState('own');
  const queryClient = useQueryClient();

  const sendMutation = useMutation({
    mutationFn: async () => {
      const campaign = await smsCampaignsAPI.create({
        name: `${campaignType} Campaign`,
        message,
        recipient_type: campaignType === 'all' ? 'all' : campaignType,
        status: 'draft'
      });
      
      return smsCampaignsAPI.send(campaign.data.data.$id, { source_type: sourceType });
    },
    onSuccess: () => {
      toast.success('SMS campaign sent successfully!');
      queryClient.invalidateQueries(['sms-campaigns']);
      onClose();
      setMessage('');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to send campaign');
    }
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6">
        <h2 className="text-2xl font-bold mb-4">
          Send SMS - {campaignType === 'all' ? 'All Tenants' : 
                      campaignType === 'house' ? 'Houses' : 
                      campaignType === 'flat' ? 'Flats' : 'Custom'}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message Source
            </label>
            <div className="space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  value="own"
                  checked={sourceType === 'own'}
                  onChange={(e) => setSourceType(e.target.value)}
                  className="mr-2"
                />
                Send from Own Source
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  value="system"
                  checked={sourceType === 'system'}
                  onChange={(e) => setSourceType(e.target.value)}
                  className="mr-2"
                />
                Send via System
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="input-field"
              placeholder="Type your message here..."
            />
            <p className="text-sm text-gray-500 mt-1">
              {message.length} characters
            </p>
          </div>

          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={() => sendMutation.mutate()}
              disabled={!message || sendMutation.isPending}
              className="btn-success disabled:opacity-50"
            >
              {sendMutation.isPending ? 'Sending...' : 'Send Campaign'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SMSCampaigns() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState(null);

  const { data: campaigns, isLoading } = useQuery({
    queryKey: ['sms-campaigns'],
    queryFn: async () => {
      const response = await smsCampaignsAPI.getAll();
      return response.data.data;
    },
  });

  const handleContinue = (type) => {
    setSelectedType(type);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">SMS Campaign Dashboard</h1>
      </div>

      {/* Campaign Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <CampaignCard
          title="Send from Own Source"
          type="own"
          onContinue={handleContinue}
        />
        <CampaignCard
          title="Send to All"
          type="all"
          onContinue={handleContinue}
        />
        <CampaignCard
          title="Send to House"
          type="house"
          onContinue={handleContinue}
        />
        <CampaignCard
          title="Send to Flat"
          type="flat"
          onContinue={handleContinue}
        />
      </div>

      {/* Campaign History */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Campaign History</h2>
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : campaigns && campaigns.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sent Count</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {campaigns.map((campaign) => (
                  <tr key={campaign.$id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{campaign.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{campaign.recipient_type}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        campaign.status === 'sent' ? 'bg-green-100 text-green-800' :
                        campaign.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {campaign.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{campaign.sent_count || 0}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(campaign.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No campaigns yet</p>
        )}
      </div>

      <SendCampaignModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        campaignType={selectedType}
      />
    </div>
  );
}
