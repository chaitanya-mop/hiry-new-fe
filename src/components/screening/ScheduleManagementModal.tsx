import React, { useState } from 'react';
import { X, Calendar, Clock, Users, AlertCircle, CheckCircle, Edit, Trash2, Plus } from 'lucide-react';

interface ScheduleItem {
  id: string;
  candidateId: string;
  candidateName: string;
  candidateAvatar: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'missed' | 'rescheduled';
  notes?: string;
}

interface ScheduleManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  screeningTitle: string;
  candidates: any[];
}

const ScheduleManagementModal: React.FC<ScheduleManagementModalProps> = ({
  isOpen,
  onClose,
  screeningTitle,
  candidates
}) => {
  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([
    {
      id: '1',
      candidateId: '1',
      candidateName: 'Sarah Johnson',
      candidateAvatar: 'https://images.pexels.com/photos/3786525/pexels-photo-3786525.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      scheduledDate: '2024-02-15',
      scheduledTime: '10:00',
      duration: 90,
      status: 'scheduled',
      notes: 'Technical interview focus'
    },
    {
      id: '2',
      candidateId: '2',
      candidateName: 'Michael Chen',
      candidateAvatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      scheduledDate: '2024-02-16',
      scheduledTime: '14:00',
      duration: 90,
      status: 'completed',
      notes: 'Completed successfully'
    },
    {
      id: '3',
      candidateId: '3',
      candidateName: 'Emily Rodriguez',
      candidateAvatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      scheduledDate: '2024-02-14',
      scheduledTime: '16:00',
      duration: 90,
      status: 'missed',
      notes: 'No show - need to reschedule'
    }
  ]);

  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [newSchedule, setNewSchedule] = useState({
    candidateId: '',
    date: '',
    time: '',
    notes: ''
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'missed':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'rescheduled':
        return <Clock className="w-4 h-4 text-orange-600" />;
      default:
        return <Calendar className="w-4 h-4 text-blue-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'missed':
        return 'text-red-600 bg-red-50';
      case 'rescheduled':
        return 'text-orange-600 bg-orange-50';
      default:
        return 'text-blue-600 bg-blue-50';
    }
  };

  const handleReschedule = (itemId: string) => {
    setEditingItem(itemId);
  };

  const handleSaveReschedule = (itemId: string, newDate: string, newTime: string) => {
    setScheduleItems(prev => prev.map(item => 
      item.id === itemId 
        ? { ...item, scheduledDate: newDate, scheduledTime: newTime, status: 'rescheduled' as const }
        : item
    ));
    setEditingItem(null);
  };

  const handleAddSchedule = () => {
    if (!newSchedule.candidateId || !newSchedule.date || !newSchedule.time) {
      alert('Please fill in all required fields');
      return;
    }

    const candidate = candidates.find(c => c.id === newSchedule.candidateId);
    if (!candidate) return;

    const newItem: ScheduleItem = {
      id: Date.now().toString(),
      candidateId: newSchedule.candidateId,
      candidateName: candidate.name,
      candidateAvatar: candidate.avatar,
      scheduledDate: newSchedule.date,
      scheduledTime: newSchedule.time,
      duration: 90,
      status: 'scheduled',
      notes: newSchedule.notes
    };

    setScheduleItems(prev => [...prev, newItem]);
    setNewSchedule({ candidateId: '', date: '', time: '', notes: '' });
  };

  const handleDeleteSchedule = (itemId: string) => {
    Swal.fire({
      title: '🗑️ Delete Schedule?',
      text: 'Are you sure you want to delete this scheduled assessment?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
      background: '#ffffff',
      borderRadius: '16px'
    }).then((result) => {
      if (result.isConfirmed) {
        setScheduleItems(prev => prev.filter(item => item.id !== itemId));
        Swal.fire({
          title: '✅ Deleted!',
          text: 'The schedule has been deleted successfully.',
          icon: 'success',
          confirmButtonColor: '#ed0055',
          timer: 2000,
          timerProgressBar: true,
          background: '#ffffff',
          borderRadius: '16px'
        });
      }
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden shadow-xl">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Schedule Management</h2>
              <p className="text-gray-600 mt-1">{screeningTitle}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Add New Schedule */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-gray-900 mb-4 flex items-center">
              <Plus className="w-4 h-4 mr-2" />
              Schedule New Assessment
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={newSchedule.candidateId}
                onChange={(e) => setNewSchedule(prev => ({ ...prev, candidateId: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Select Candidate</option>
                {candidates.filter(c => !scheduleItems.some(s => s.candidateId === c.id)).map(candidate => (
                  <option key={candidate.id} value={candidate.id}>{candidate.name}</option>
                ))}
              </select>
              <input
                type="date"
                value={newSchedule.date}
                onChange={(e) => setNewSchedule(prev => ({ ...prev, date: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <input
                type="time"
                value={newSchedule.time}
                onChange={(e) => setNewSchedule(prev => ({ ...prev, time: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button
                onClick={handleAddSchedule}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Add
              </button>
            </div>
            <input
              type="text"
              value={newSchedule.notes}
              onChange={(e) => setNewSchedule(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Notes (optional)"
              className="w-full mt-3 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Schedule List */}
          <div className="space-y-3">
            <h3 className="font-medium text-gray-900">Scheduled Assessments</h3>
            {scheduleItems.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.candidateAvatar}
                      alt={item.candidateName}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <h4 className="font-medium text-gray-900">{item.candidateName}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        {editingItem === item.id ? (
                          <div className="flex items-center space-x-2">
                            <input
                              type="date"
                              defaultValue={item.scheduledDate}
                              className="px-2 py-1 border border-gray-300 rounded text-xs"
                              onBlur={(e) => handleSaveReschedule(item.id, e.target.value, item.scheduledTime)}
                            />
                            <input
                              type="time"
                              defaultValue={item.scheduledTime}
                              className="px-2 py-1 border border-gray-300 rounded text-xs"
                              onBlur={(e) => handleSaveReschedule(item.id, item.scheduledDate, e.target.value)}
                            />
                          </div>
                        ) : (
                          <>
                            <span className="flex items-center">
                              <Calendar className="w-3 h-3 mr-1" />
                              {new Date(item.scheduledDate).toLocaleDateString()}
                            </span>
                            <span className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {item.scheduledTime}
                            </span>
                          </>
                        )}
                        <span>{item.duration} min</span>
                      </div>
                      {item.notes && (
                        <p className="text-xs text-gray-500 mt-1">{item.notes}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {getStatusIcon(item.status)}
                      <span className="ml-1 capitalize">{item.status}</span>
                    </span>
                    
                    <div className="flex space-x-1">
                      <button
                        onClick={() => handleReschedule(item.id)}
                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Reschedule"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteSchedule(item.id)}
                        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleManagementModal;