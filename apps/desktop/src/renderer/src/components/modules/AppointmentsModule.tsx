import { useState } from 'react';
import { 
  Calendar, Clock, User, CheckCircle2, AlertCircle, ChevronLeft, 
  ChevronRight, Plus, Users, Video, MapPin, X 
} from 'lucide-react';
import { cn, generateId } from '@/lib/utils';

interface Appointment {
  id: string;
  patientName: string;
  patientId: string;
  doctorName: string;
  time: string;
  type: 'OPD' | 'Follow-up' | 'Teleconsult';
  status: 'Scheduled' | 'Checked-In' | 'In-Consultation' | 'Completed' | 'Cancelled';
  room: string;
}

const DEFAULT_APPOINTMENTS: Appointment[] = [
  { id: 'app-1', patientName: 'Amit Patel', patientId: 'AX-83101', doctorName: 'Dr. Priya Sharma', time: '10:00 AM', type: 'OPD', status: 'In-Consultation', room: 'Consulting Room 1' },
  { id: 'app-2', patientName: 'Sunita Rao', patientId: 'AX-83103', doctorName: 'Dr. Priya Sharma', time: '11:15 AM', type: 'Follow-up', status: 'Checked-In', room: 'Consulting Room 1' },
  { id: 'app-3', patientName: 'Aisha Khan', patientId: 'AX-83104', doctorName: 'Dr. Rahul Verma', time: '11:30 AM', type: 'OPD', status: 'Scheduled', room: 'Consulting Room 2' },
  { id: 'app-4', patientName: 'Devendra Singh', patientId: 'AX-83105', doctorName: 'Dr. Neha Sharma', time: '12:00 PM', type: 'Teleconsult', status: 'Scheduled', room: 'Tele-Suite A' },
  { id: 'app-5', patientName: 'Komal Vyas', patientId: 'AX-83106', doctorName: 'Dr. Rahul Verma', time: '09:30 AM', type: 'OPD', status: 'Completed', room: 'Consulting Room 2' }
];

const DOCTORS = ['All Doctors', 'Dr. Priya Sharma', 'Dr. Rahul Verma', 'Dr. Neha Sharma'];

export function AppointmentsModule() {
  const [appointments, setAppointments] = useState<Appointment[]>(DEFAULT_APPOINTMENTS);
  const [selectedDoctor, setSelectedDoctor] = useState('All Doctors');
  const [statusFilter, setStatusFilter] = useState<'All' | Appointment['status']>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [newApp, setNewApp] = useState({
    patientName: '',
    patientId: 'AX-',
    doctorName: 'Dr. Priya Sharma',
    time: '11:00 AM',
    type: 'OPD' as Appointment['type'],
    room: 'Consulting Room 1',
  });

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApp.patientName) return;

    const newAppointmentObj: Appointment = {
      id: `app-${generateId()}`,
      patientName: newApp.patientName,
      patientId: newApp.patientId || `AX-${Math.floor(10000 + Math.random() * 90000)}`,
      doctorName: newApp.doctorName,
      time: newApp.time,
      type: newApp.type,
      status: 'Scheduled',
      room: newApp.room,
    };

    setAppointments([...appointments, newAppointmentObj]);
    setIsModalOpen(false);
    // Reset Form
    setNewApp({
      patientName: '',
      patientId: 'AX-',
      doctorName: 'Dr. Priya Sharma',
      time: '11:00 AM',
      type: 'OPD',
      room: 'Consulting Room 1',
    });
  };

  const handleStatusChange = (id: string, newStatus: Appointment['status']) => {
    setAppointments(appointments.map(app => 
      app.id === id ? { ...app, status: newStatus } : app
    ));
  };

  const filteredAppointments = appointments.filter(app => {
    const matchesDoc = selectedDoctor === 'All Doctors' || app.doctorName === selectedDoctor;
    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    return matchesDoc && matchesStatus;
  });

  const getStatusBadge = (status: Appointment['status']) => {
    switch (status) {
      case 'Scheduled':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-600 border border-blue-100">Scheduled</span>;
      case 'Checked-In':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-600 border border-amber-100">Checked In</span>;
      case 'In-Consultation':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-50 text-purple-600 border border-purple-100 animate-pulse-slow">In Consultation</span>;
      case 'Completed':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">Completed</span>;
      case 'Cancelled':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-50 text-gray-500 border border-gray-100">Cancelled</span>;
    }
  };

  return (
    <div className="h-full flex flex-col bg-ws-bg overflow-hidden p-5 space-y-5">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-bold text-ws-text-primary">Appointments Scheduler</h1>
          <p className="text-xs text-ws-text-muted mt-0.5">Manage consultation slots, track patient flow, and update triage status.</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Doctor filter dropdown */}
          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            className="px-3 py-1.5 bg-ws-surface border border-ws-border rounded-lg text-xs font-semibold outline-none text-ws-text-secondary bg-white"
          >
            {DOCTORS.map((doc) => (
              <option key={doc} value={doc}>{doc}</option>
            ))}
          </select>

          {/* Book button */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Book Slot</span>
          </button>
        </div>
      </div>

      {/* Stats summary banner */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: 'Total Appts', count: appointments.length, color: 'text-ws-text-primary' },
          { label: 'Scheduled', count: appointments.filter(a => a.status === 'Scheduled').length, color: 'text-blue-500' },
          { label: 'Checked In', count: appointments.filter(a => a.status === 'Checked-In').length, color: 'text-amber-500' },
          { label: 'In Consultation', count: appointments.filter(a => a.status === 'In-Consultation').length, color: 'text-purple-500' },
          { label: 'Completed Today', count: appointments.filter(a => a.status === 'Completed').length, color: 'text-emerald-500' },
        ].map((stat) => (
          <div key={stat.label} className="ws-card p-3 text-center">
            <div className="text-[10px] text-ws-text-muted uppercase font-semibold">{stat.label}</div>
            <div className={cn("text-lg font-bold mt-1 font-mono", stat.color)}>{stat.count}</div>
          </div>
        ))}
      </div>

      {/* Grid area */}
      <div className="flex-1 flex gap-5 overflow-hidden">
        {/* Left Side: Filterable schedule list */}
        <div className="flex-1 ws-card bg-ws-surface flex flex-col overflow-hidden">
          {/* List Toolbar */}
          <div className="p-3.5 border-b border-ws-border bg-ws-surface-secondary/20 flex items-center justify-between">
            <span className="text-xs font-bold text-ws-text-primary uppercase tracking-wider">Schedule List</span>
            <div className="flex gap-1">
              {(['All', 'Scheduled', 'Checked-In', 'In-Consultation', 'Completed'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-[10px] font-semibold transition-colors",
                    statusFilter === tab
                      ? "bg-ws-accent-blue-light text-ws-accent-blue font-bold"
                      : "text-ws-text-secondary hover:bg-ws-surface-secondary"
                  )}
                >
                  {tab === 'Checked-In' ? 'Checked In' : tab === 'In-Consultation' ? 'Consulting' : tab}
                </button>
              ))}
            </div>
          </div>

          {/* Table list */}
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-ws-border text-[10px] font-semibold text-ws-text-muted uppercase bg-ws-surface-secondary/40">
                  <th className="p-3 pl-4">Time</th>
                  <th className="p-3">Patient</th>
                  <th className="p-3">Doctor</th>
                  <th className="p-3">Type</th>
                  <th className="p-3">Room</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right pr-4">Quick Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ws-border-light">
                {filteredAppointments.map((app) => (
                  <tr key={app.id} className="hover:bg-ws-sidebar-hover/40 transition-colors">
                    <td className="p-3 pl-4 font-semibold text-xs text-ws-text-primary font-mono flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-ws-text-muted" />
                      {app.time}
                    </td>
                    <td className="p-3">
                      <div>
                        <div className="font-semibold text-xs text-ws-text-primary">{app.patientName}</div>
                        <div className="text-[10px] font-mono text-ws-text-muted mt-0.5">{app.patientId}</div>
                      </div>
                    </td>
                    <td className="p-3 font-semibold text-xs text-ws-text-primary">{app.doctorName}</td>
                    <td className="p-3">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-medium font-mono",
                        app.type === 'OPD' && "bg-blue-50 text-blue-600 border border-blue-100",
                        app.type === 'Follow-up' && "bg-emerald-50 text-emerald-600 border border-emerald-100",
                        app.type === 'Teleconsult' && "bg-purple-50 text-purple-600 border border-purple-100"
                      )}>
                        {app.type}
                      </span>
                    </td>
                    <td className="p-3 text-xs text-ws-text-secondary font-mono">{app.room}</td>
                    <td className="p-3">{getStatusBadge(app.status)}</td>
                    <td className="p-3 text-right pr-4">
                      <div className="flex items-center justify-end gap-1.5">
                        {app.status === 'Scheduled' && (
                          <button
                            onClick={() => handleStatusChange(app.id, 'Checked-In')}
                            className="px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 rounded text-[10px] font-bold transition-colors"
                          >
                            Check In
                          </button>
                        )}
                        {app.status === 'Checked-In' && (
                          <button
                            onClick={() => handleStatusChange(app.id, 'In-Consultation')}
                            className="px-2 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded text-[10px] font-bold transition-colors"
                          >
                            Start Consultation
                          </button>
                        )}
                        {app.status === 'In-Consultation' && (
                          <button
                            onClick={() => handleStatusChange(app.id, 'Completed')}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded text-[10px] font-bold transition-colors"
                          >
                            Complete
                          </button>
                        )}
                        {app.status !== 'Completed' && app.status !== 'Cancelled' && (
                          <button
                            onClick={() => handleStatusChange(app.id, 'Cancelled')}
                            className="p-1 text-ws-text-placeholder hover:text-ws-accent-red hover:bg-red-50 rounded transition-colors"
                            title="Cancel Appointment"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredAppointments.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-ws-text-muted text-xs">No appointments scheduled for selected filters</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side: Quick Duty Snapshot */}
        <div className="w-[300px] shrink-0 space-y-4 flex flex-col">
          {/* Duty Doctors */}
          <div className="ws-card p-4 space-y-3.5 bg-ws-surface">
            <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-4 h-4 text-ws-accent-blue" />
              Duty Doctors
            </h3>
            <div className="space-y-2.5">
              {[
                { name: 'Dr. Priya Sharma', specialty: 'Cardiology', active: true, room: 'Room 01' },
                { name: 'Dr. Rahul Verma', specialty: 'General Surgery', active: true, room: 'Room 02' },
                { name: 'Dr. Neha Sharma', specialty: 'Pediatrics', active: false, room: 'On Call' },
              ].map((doc) => (
                <div key={doc.name} className="flex items-center justify-between p-2 rounded-lg bg-ws-surface-secondary/40 border border-ws-border-light">
                  <div>
                    <div className="font-semibold text-xs text-ws-text-primary">{doc.name}</div>
                    <div className="text-[10px] text-ws-text-muted mt-0.5">{doc.specialty}</div>
                  </div>
                  <div className="text-right">
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[9px] font-bold inline-block",
                      doc.active ? "bg-emerald-50 text-emerald-600" : "bg-gray-50 text-gray-400"
                    )}>
                      {doc.active ? 'On Duty' : 'On Call'}
                    </span>
                    <div className="text-[9px] text-ws-text-muted font-mono mt-1">{doc.room}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Notice */}
          <div className="ws-card p-4 flex-1 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 border-blue-100 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="text-xs font-bold text-ws-accent-blue flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5 animate-pulse-slow" />
                Tele-consult Active
              </div>
              <p className="text-[11px] text-ws-text-secondary leading-normal">
                Virtual consultations utilize the secure AxioRTC peer pipeline. Quality metrics are currently optimal.
              </p>
            </div>
            <div className="text-[10px] text-ws-text-muted font-mono border-t border-blue-100/50 pt-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Gateway: AP-HYD-01
            </div>
          </div>
        </div>
      </div>

      {/* Book Appointment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-dropdown border border-ws-border w-full max-w-[450px] overflow-hidden animate-scale-in">
            <div className="px-5 py-4 border-b border-ws-border flex items-center justify-between bg-ws-surface-secondary/50">
              <h3 className="font-bold text-sm text-ws-text-primary">Book Consultation Slot</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-ws-surface-secondary text-ws-text-muted hover:text-ws-text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleBookAppointment} className="p-5 space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Patient Name *</label>
                <input
                  type="text"
                  required
                  value={newApp.patientName}
                  onChange={(e) => setNewApp({ ...newApp, patientName: e.target.value })}
                  placeholder="Enter patient full name"
                  className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Patient AxioID</label>
                  <input
                    type="text"
                    value={newApp.patientId}
                    onChange={(e) => setNewApp({ ...newApp, patientId: e.target.value })}
                    placeholder="AX-83101"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Consultation Type</label>
                  <select
                    value={newApp.type}
                    onChange={(e) => setNewApp({ ...newApp, type: e.target.value as any })}
                    className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white font-mono"
                  >
                    <option value="OPD">OPD (Physical)</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Teleconsult">Tele-Consult</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Assign Doctor</label>
                  <select
                    value={newApp.doctorName}
                    onChange={(e) => {
                      const doc = e.target.value;
                      let room = 'Consulting Room 1';
                      if (doc === 'Dr. Rahul Verma') room = 'Consulting Room 2';
                      if (doc === 'Dr. Neha Sharma') room = 'Tele-Suite A';
                      setNewApp({ ...newApp, doctorName: doc, room });
                    }}
                    className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                  >
                    <option value="Dr. Priya Sharma">Dr. Priya Sharma</option>
                    <option value="Dr. Rahul Verma">Dr. Rahul Verma</option>
                    <option value="Dr. Neha Sharma">Dr. Neha Sharma</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Appointment Time</label>
                  <input
                    type="text"
                    value={newApp.time}
                    onChange={(e) => setNewApp({ ...newApp, time: e.target.value })}
                    placeholder="e.g. 11:30 AM"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue font-mono"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-ws-text-secondary">Allocated Room / Chamber</label>
                <input
                  type="text"
                  disabled
                  value={newApp.room}
                  className="w-full px-3 py-1.5 border border-ws-border bg-ws-surface-secondary text-ws-text-muted rounded-lg text-xs outline-none font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-ws-border">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3.5 py-2 border border-ws-border rounded-lg text-xs font-semibold text-ws-text-secondary hover:bg-ws-surface-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
