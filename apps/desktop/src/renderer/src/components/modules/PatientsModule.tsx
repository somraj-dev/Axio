import { useState } from 'react';
import { 
  Search, UserPlus, Heart, Thermometer, Activity, Droplet, Clock, Plus, 
  Calendar, ShieldAlert, FileText, CheckCircle2, ChevronRight, X 
} from 'lucide-react';
import { cn, generateId } from '@/lib/utils';

interface Patient {
  id: string;
  axioId: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  contact: string;
  status: 'Inpatient' | 'OPD' | 'ER' | 'Discharged';
  bloodGroup: string;
  vitals: {
    bp: string;
    pulse: number;
    temp: string;
    spo2: number;
  };
  admittedRoom?: string;
  lastVisit: string;
  timeline: {
    id: string;
    date: string;
    type: 'admission' | 'discharge' | 'consultation' | 'lab' | 'prescription';
    title: string;
    detail: string;
    provider: string;
  }[];
}

const DEFAULT_PATIENTS: Patient[] = [
  {
    id: 'p-1',
    axioId: 'AX-83101',
    name: 'Amit Patel',
    age: 45,
    gender: 'Male',
    contact: '+91 98765 43210',
    status: 'Inpatient',
    bloodGroup: 'O+',
    vitals: { bp: '120/80', pulse: 72, temp: '98.6°F', spo2: 98 },
    admittedRoom: 'Ward B - Bed 14',
    lastVisit: '2026-06-01',
    timeline: [
      { id: 't-1', date: '01 Jun 2026, 10:15 AM', type: 'admission', title: 'Admitted to Ward B', detail: 'Transferred from ER after cardiac observation', provider: 'Dr. Priya Sharma' },
      { id: 't-2', date: '01 Jun 2026, 09:30 AM', type: 'lab', title: 'ECG Completed', detail: 'Normal sinus rhythm, minor ST changes', provider: 'Cardiac Lab' },
      { id: 't-3', date: '28 May 2026', type: 'consultation', title: 'Outpatient Consultation', detail: 'Complaints of chest tightness and shortness of breath', provider: 'Dr. Priya Sharma' },
    ]
  },
  {
    id: 'p-2',
    axioId: 'AX-83102',
    name: 'Rohan Sharma',
    age: 32,
    gender: 'Male',
    contact: '+91 91234 56789',
    status: 'Discharged',
    bloodGroup: 'A+',
    vitals: { bp: '118/76', pulse: 68, temp: '98.2°F', spo2: 99 },
    lastVisit: '2026-06-01',
    timeline: [
      { id: 't-4', date: '01 Jun 2026, 10:33 AM', type: 'discharge', title: 'Discharge Processed', detail: 'Post-op appendectomy recovery complete', provider: 'Dr. Rahul Verma' },
      { id: 't-5', date: '30 May 2026', type: 'admission', title: 'Emergency Admission', detail: 'Acute appendicitis, emergency laparoscopic surgery', provider: 'Dr. Rahul Verma' },
    ]
  },
  {
    id: 'p-3',
    axioId: 'AX-83103',
    name: 'Sunita Rao',
    age: 58,
    gender: 'Female',
    contact: '+91 99887 76655',
    status: 'OPD',
    bloodGroup: 'B+',
    vitals: { bp: '138/85', pulse: 80, temp: '99.1°F', spo2: 96 },
    lastVisit: '2026-05-30',
    timeline: [
      { id: 't-6', date: '30 May 2026, 11:00 AM', type: 'consultation', title: 'Thyroid Follow-up', detail: 'Dosage adjustment of Thyronorm to 75mcg', provider: 'Dr. Priya Sharma' },
      { id: 't-7', date: '15 May 2026', type: 'lab', title: 'TSH Diagnostics', detail: 'TSH elevated at 6.2 mIU/L', provider: 'Labs Desk' },
    ]
  },
  {
    id: 'p-4',
    axioId: 'AX-83104',
    name: 'Aisha Khan',
    age: 26,
    gender: 'Female',
    contact: '+91 88776 65544',
    status: 'ER',
    bloodGroup: 'AB-',
    vitals: { bp: '105/65', pulse: 95, temp: '101.4°F', spo2: 94 },
    admittedRoom: 'ER Bed 03',
    lastVisit: '2026-06-01',
    timeline: [
      { id: 't-8', date: '01 Jun 2026, 11:45 AM', type: 'admission', title: 'Emergency Check-in', detail: 'Presented with high grade fever and dehydration', provider: 'ER Triage' },
      { id: 't-9', date: '01 Jun 2026, 12:00 PM', type: 'prescription', title: 'IV Fluids & Antipyretic', detail: '1L Normal Saline, Paracetamol 1g IV', provider: 'Nurs. Staff' },
    ]
  }
];

export function PatientsModule() {
  const [patients, setPatients] = useState<Patient[]>(DEFAULT_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string>('p-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Inpatient' | 'OPD' | 'ER' | 'Discharged'>('All');
  
  // Registration Form Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({
    name: '',
    age: '',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    contact: '',
    status: 'OPD' as 'Inpatient' | 'OPD' | 'ER' | 'Discharged',
    bloodGroup: 'B+',
    bp: '120/80',
    pulse: '70',
    temp: '98.6°F',
    spo2: '98',
  });

  const selectedPatient = patients.find(p => p.id === selectedPatientId) || patients[0];

  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.axioId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.contact.includes(searchQuery);
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleRegisterPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.name || !newPatient.age) return;

    const patientId = `p-${generateId()}`;
    const axioId = `AX-${Math.floor(10000 + Math.random() * 90000)}`;

    const newPatientObj: Patient = {
      id: patientId,
      axioId,
      name: newPatient.name,
      age: parseInt(newPatient.age),
      gender: newPatient.gender,
      contact: newPatient.contact || '+91 99999 88888',
      status: newPatient.status,
      bloodGroup: newPatient.bloodGroup,
      vitals: {
        bp: newPatient.bp || '120/80',
        pulse: parseInt(newPatient.pulse) || 72,
        temp: newPatient.temp || '98.6°F',
        spo2: parseInt(newPatient.spo2) || 98,
      },
      admittedRoom: newPatient.status === 'Inpatient' ? 'Ward A - Room 10' : newPatient.status === 'ER' ? 'ER Bed 01' : undefined,
      lastVisit: new Date().toISOString().split('T')[0],
      timeline: [
        {
          id: `t-${generateId()}`,
          date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          type: newPatient.status === 'Inpatient' ? 'admission' : 'consultation',
          title: newPatient.status === 'Inpatient' ? 'Admitted to Ward A' : 'Initial Registration',
          detail: `Patient registered as ${newPatient.status}`,
          provider: 'Dr. Priya Sharma',
        }
      ]
    };

    setPatients([newPatientObj, ...patients]);
    setSelectedPatientId(patientId);
    setIsModalOpen(false);
    // Reset Form
    setNewPatient({
      name: '',
      age: '',
      gender: 'Male',
      contact: '',
      status: 'OPD',
      bloodGroup: 'B+',
      bp: '120/80',
      pulse: '70',
      temp: '98.6°F',
      spo2: '98',
    });
  };

  const getStatusBadge = (status: Patient['status']) => {
    switch (status) {
      case 'Inpatient':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-blue-600 border border-blue-100">Inpatient</span>;
      case 'OPD':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">OPD</span>;
      case 'ER':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-50 text-red-600 border border-red-100 animate-pulse-slow">ER</span>;
      case 'Discharged':
        return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gray-50 text-gray-500 border border-gray-100">Discharged</span>;
    }
  };

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left panel: Patients Directory */}
      <div className="w-[380px] h-full border-r border-ws-border bg-ws-surface flex flex-col shrink-0">
        {/* Search & Actions */}
        <div className="p-4 border-b border-ws-border space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-ws-text-primary uppercase tracking-wider">Patient Registry</h2>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 bg-ws-accent-blue text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition-colors shadow-sm"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Register</span>
            </button>
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-ws-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, ID or mobile..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-ws-surface-secondary border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue/40"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 py-2 border-b border-ws-border bg-ws-surface-secondary/50 flex gap-1 overflow-x-auto scrollbar-none shrink-0">
          {(['All', 'Inpatient', 'OPD', 'ER', 'Discharged'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={cn(
                "px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap",
                statusFilter === tab
                  ? "bg-ws-accent-blue-light text-ws-accent-blue font-semibold"
                  : "text-ws-text-secondary hover:bg-ws-surface-secondary"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Patients List */}
        <div className="flex-1 overflow-y-auto divide-y divide-ws-border-light">
          {filteredPatients.map((patient) => (
            <button
              key={patient.id}
              onClick={() => setSelectedPatientId(patient.id)}
              className={cn(
                "w-full text-left p-3.5 hover:bg-ws-sidebar-hover transition-colors flex items-center justify-between gap-3",
                selectedPatientId === patient.id && "bg-ws-accent-blue-bg/40 border-l-2 border-l-ws-accent-blue"
              )}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-xs text-ws-text-primary truncate">{patient.name}</span>
                  <span className="text-[10px] font-mono text-ws-text-muted">{patient.axioId}</span>
                </div>
                <div className="text-[11px] text-ws-text-secondary mt-1 flex items-center gap-1.5">
                  <span>{patient.age}y / {patient.gender}</span>
                  <span className="text-ws-border">•</span>
                  <span>{patient.contact}</span>
                </div>
                {patient.admittedRoom && (
                  <div className="text-[10px] text-ws-accent-blue font-medium mt-1 font-mono">{patient.admittedRoom}</div>
                )}
              </div>
              <div className="shrink-0 flex flex-col items-end gap-1">
                {getStatusBadge(patient.status)}
                <span className="text-[9px] text-ws-text-muted font-mono">{patient.lastVisit}</span>
              </div>
            </button>
          ))}

          {filteredPatients.length === 0 && (
            <div className="p-8 text-center text-ws-text-muted text-xs">No patients found matching filters</div>
          )}
        </div>
      </div>

      {/* Right panel: Selected Patient Profile */}
      {selectedPatient && (
        <div className="flex-1 h-full overflow-y-auto bg-ws-bg p-5 space-y-5">
          {/* Profile Header */}
          <div className="ws-card p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                {selectedPatient.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-base font-bold text-ws-text-primary">{selectedPatient.name}</h1>
                  {getStatusBadge(selectedPatient.status)}
                </div>
                <div className="text-xs text-ws-text-muted mt-1 flex flex-wrap items-center gap-3">
                  <span className="font-mono bg-ws-surface-secondary px-1.5 py-0.5 rounded text-[10px]">ID: {selectedPatient.axioId}</span>
                  <span>Age: <strong className="text-ws-text-primary">{selectedPatient.age}</strong></span>
                  <span>Gender: <strong className="text-ws-text-primary">{selectedPatient.gender}</strong></span>
                  <span>Blood Group: <strong className="text-ws-accent-red font-bold font-mono">{selectedPatient.bloodGroup}</strong></span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="text-right hidden sm:block">
                <div className="text-[10px] text-ws-text-muted uppercase font-semibold">Contact Mobile</div>
                <div className="text-xs text-ws-text-primary font-semibold font-mono">{selectedPatient.contact}</div>
              </div>
            </div>
          </div>

          {/* Vitals Summary Cards */}
          <div className="grid grid-cols-4 gap-4">
            {/* Blood Pressure */}
            <div className="ws-card p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center text-red-500 shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-ws-text-muted uppercase font-semibold">Blood Pressure</div>
                <div className="text-sm font-bold text-ws-text-primary font-mono">{selectedPatient.vitals.bp}</div>
                <div className="text-[9px] text-ws-accent-green font-medium">SYS/DIA mm Hg</div>
              </div>
            </div>

            {/* Pulse */}
            <div className="ws-card p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500 shrink-0">
                <Activity className="w-5 h-5 animate-pulse-slow" />
              </div>
              <div>
                <div className="text-[10px] text-ws-text-muted uppercase font-semibold">Heart Rate</div>
                <div className="text-sm font-bold text-ws-text-primary font-mono">{selectedPatient.vitals.pulse} bpm</div>
                <div className="text-[9px] text-ws-accent-green font-medium">Normal rhythm</div>
              </div>
            </div>

            {/* Temperature */}
            <div className="ws-card p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500 shrink-0">
                <Thermometer className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-ws-text-muted uppercase font-semibold">Temperature</div>
                <div className="text-sm font-bold text-ws-text-primary font-mono">{selectedPatient.vitals.temp}</div>
                <div className="text-[9px] text-ws-accent-green font-medium">Oral Reading</div>
              </div>
            </div>

            {/* SpO2 */}
            <div className="ws-card p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500 shrink-0">
                <Droplet className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] text-ws-text-muted uppercase font-semibold">SpO2 Oxygen</div>
                <div className="text-sm font-bold text-ws-text-primary font-mono">{selectedPatient.vitals.spo2}%</div>
                <div className="text-[9px] text-ws-accent-green font-medium">Adequate saturation</div>
              </div>
            </div>
          </div>

          {/* Clinical History & Actions */}
          <div className="grid grid-cols-3 gap-5">
            {/* Clinical Timeline */}
            <div className="ws-card p-5 col-span-2 space-y-4">
              <div className="flex items-center gap-2 border-b border-ws-border pb-3">
                <Clock className="w-4 h-4 text-ws-accent-blue" />
                <h3 className="text-sm font-bold text-ws-text-primary">Clinical History Timeline</h3>
              </div>

              <div className="relative pl-4 space-y-6 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-ws-border">
                {selectedPatient.timeline.map((event) => {
                  let eventColor = 'bg-blue-500';
                  if (event.type === 'admission') eventColor = 'bg-indigo-600';
                  if (event.type === 'discharge') eventColor = 'bg-emerald-500';
                  if (event.type === 'lab') eventColor = 'bg-purple-500';
                  if (event.type === 'prescription') eventColor = 'bg-amber-500';

                  return (
                    <div key={event.id} className="relative">
                      {/* Timeline dot */}
                      <span className={cn("absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-ws-surface", eventColor)} />
                      
                      <div className="bg-ws-surface-secondary/40 border border-ws-border rounded-xl p-3">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-xs text-ws-text-primary">{event.title}</h4>
                          <span className="text-[9px] font-mono text-ws-text-muted whitespace-nowrap">{event.date}</span>
                        </div>
                        <p className="text-[11px] text-ws-text-secondary mt-1">{event.detail}</p>
                        <div className="text-[10px] text-ws-text-muted mt-2 font-medium">Provider: {event.provider}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="ws-card p-5 h-fit space-y-4">
              <div className="border-b border-ws-border pb-3">
                <h3 className="text-sm font-bold text-ws-text-primary">Clinical Quick Actions</h3>
              </div>
              <div className="space-y-2">
                <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-ws-border hover:border-ws-accent-blue hover:bg-ws-surface-secondary transition-all text-xs font-semibold text-ws-text-primary group">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-ws-text-muted group-hover:text-ws-accent-blue" />
                    <span>Schedule Appointment</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-ws-text-muted" />
                </button>
                <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-ws-border hover:border-ws-accent-blue hover:bg-ws-surface-secondary transition-all text-xs font-semibold text-ws-text-primary group">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-ws-text-muted group-hover:text-ws-accent-blue" />
                    <span>Generate Invoice</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-ws-text-muted" />
                </button>
                <button className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border border-ws-border hover:border-ws-accent-blue hover:bg-ws-surface-secondary transition-all text-xs font-semibold text-ws-text-primary group">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-ws-text-muted group-hover:text-ws-accent-blue" />
                    <span>Submit Claim (Max Bupa)</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-ws-text-muted" />
                </button>
              </div>

              <div className="pt-2">
                <div className="p-3 bg-ws-surface-secondary rounded-lg border border-ws-border text-[11px] text-ws-text-secondary leading-normal">
                  <div className="font-semibold text-ws-text-primary flex items-center gap-1.5 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    Verified AxioID Node
                  </div>
                  This record is secured and synced across the AxioVital Blockchain Network.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Patient Registration Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-dropdown border border-ws-border w-full max-w-[500px] overflow-hidden">
            <div className="px-5 py-4 border-b border-ws-border flex items-center justify-between bg-ws-surface-secondary/50">
              <h3 className="font-bold text-sm text-ws-text-primary">Register New Patient</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-md hover:bg-ws-surface-secondary text-ws-text-muted hover:text-ws-text-primary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleRegisterPatient} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newPatient.name}
                    onChange={(e) => setNewPatient({ ...newPatient, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Mobile Number</label>
                  <input
                    type="text"
                    value={newPatient.contact}
                    onChange={(e) => setNewPatient({ ...newPatient, contact: e.target.value })}
                    placeholder="+91 99999 88888"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Age *</label>
                  <input
                    type="number"
                    required
                    value={newPatient.age}
                    onChange={(e) => setNewPatient({ ...newPatient, age: e.target.value })}
                    placeholder="e.g. 35"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Gender</label>
                  <select
                    value={newPatient.gender}
                    onChange={(e) => setNewPatient({ ...newPatient, gender: e.target.value as any })}
                    className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Blood Group</label>
                  <input
                    type="text"
                    value={newPatient.bloodGroup}
                    onChange={(e) => setNewPatient({ ...newPatient, bloodGroup: e.target.value })}
                    placeholder="e.g. O+"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Triage Status</label>
                  <select
                    value={newPatient.status}
                    onChange={(e) => setNewPatient({ ...newPatient, status: e.target.value as any })}
                    className="w-full px-2 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue bg-white"
                  >
                    <option value="OPD">Outpatient (OPD)</option>
                    <option value="Inpatient">Inpatient Admission</option>
                    <option value="ER">Emergency Room (ER)</option>
                    <option value="Discharged">Discharged</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Vitals: Blood Pressure</label>
                  <input
                    type="text"
                    value={newPatient.bp}
                    onChange={(e) => setNewPatient({ ...newPatient, bp: e.target.value })}
                    placeholder="120/80"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Pulse (bpm)</label>
                  <input
                    type="number"
                    value={newPatient.pulse}
                    onChange={(e) => setNewPatient({ ...newPatient, pulse: e.target.value })}
                    placeholder="72"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">Temp (°F)</label>
                  <input
                    type="text"
                    value={newPatient.temp}
                    onChange={(e) => setNewPatient({ ...newPatient, temp: e.target.value })}
                    placeholder="98.6°F"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-ws-text-secondary">SpO2 (%)</label>
                  <input
                    type="number"
                    value={newPatient.spo2}
                    onChange={(e) => setNewPatient({ ...newPatient, spo2: e.target.value })}
                    placeholder="98"
                    className="w-full px-3 py-1.5 border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue"
                  />
                </div>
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
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
