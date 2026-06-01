import { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, Pill, Send, Search, Bell, CheckCircle2, 
  AlertTriangle, User, UserCheck, ShieldAlert, Sparkles, X 
} from 'lucide-react';
import { cn, generateId } from '@/lib/utils';

interface ChatChannel {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  unread: number;
  online: boolean;
  replies: string[];
}

interface Message {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
}

interface Prescription {
  id: string;
  orderId: string;
  patientName: string;
  medicines: string;
  status: 'Pending' | 'Prepared' | 'Dispensed';
  doctor: string;
  date: string;
}

const DEFAULT_CHANNELS: ChatChannel[] = [
  { id: 'ch-1', name: 'Pharmacy Desk', avatar: '💊', lastMessage: 'Paracetamol stock replenished', unread: 1, online: true, replies: ['Paracetamol stock is ready for dispatch.', 'Sure, we have Amoxicillin 500mg in shelf C2.', 'Understood, preparing prescription now.'] },
  { id: 'ch-2', name: 'Clinical Labs Desk', avatar: '🔬', lastMessage: 'Blood CBC reports released', unread: 0, online: true, replies: ['TSH panel results will be uploaded shortly.', 'Sample collected. Proceeding to diagnostics analysis.', 'Critial low value flagged in ECG.'] },
  { id: 'ch-3', name: 'Billing Operations', avatar: '💳', lastMessage: 'Pre-auth CLM-98210 approved', unread: 0, online: false, replies: ['Pre-auth claim dispatched to Max Bupa.', 'UPI gateway cleared successfully.', 'Awaiting supervisor signoff.'] },
  { id: 'ch-4', name: 'ICU Ward Nurse', avatar: '🏥', lastMessage: 'Bed 14 vitals stabilised', unread: 0, online: true, replies: ['Patient BP is now 125/82. Constant monitoring.', 'IV fluids running. Temp reduced to 98.9.', 'Awaiting doctor round.'] }
];

const DEFAULT_MESSAGES: Record<string, Message[]> = {
  'ch-1': [
    { id: 'm-1', sender: 'them', text: 'Hi Dr. Priya. PARACETAMOL 650mg is low in primary dispensary.', timestamp: '10:00 AM' },
    { id: 'm-2', sender: 'me', text: 'Please route batch from emergency stockpile.', timestamp: '10:05 AM' },
    { id: 'm-3', sender: 'them', text: 'Batch routed. Paracetamol stock replenished.', timestamp: '10:10 AM' }
  ],
  'ch-2': [
    { id: 'm-4', sender: 'them', text: 'Dr. Priya, Amit Patel\'s ECG panel has been uploaded.', timestamp: '09:40 AM' },
    { id: 'm-5', sender: 'me', text: 'Understood. Reviewing now.', timestamp: '09:42 AM' }
  ]
};

const DEFAULT_PRESCRIPTIONS: Prescription[] = [
  { id: 'rx-1', orderId: 'RX-7431', patientName: 'Amit Patel', medicines: 'Paracetamol 650mg (T.D.S) x 5 days, Pantocid 40mg (O.D) x 10 days', status: 'Dispensed', doctor: 'Dr. Priya Sharma', date: '2026-06-01' },
  { id: 'rx-2', orderId: 'RX-7432', patientName: 'Sunita Rao', medicines: 'Thyronorm 75mcg (O.D) x 30 days', status: 'Prepared', doctor: 'Dr. Priya Sharma', date: '2026-05-30' },
  { id: 'rx-3', orderId: 'RX-7433', patientName: 'Aisha Khan', medicines: 'Paracetamol 1g IV (S.O.S), Metrogyl 100ml IV', status: 'Pending', doctor: 'Dr. Rahul Verma', date: '2026-06-01' }
];

export function CommunicationsModule() {
  const [activeTab, setActiveTab] = useState<'chat' | 'pharmacy'>('chat');
  const [channels, setChannels] = useState<ChatChannel[]>(DEFAULT_CHANNELS);
  const [selectedChannelId, setSelectedChannelId] = useState<string>('ch-1');
  const [messages, setMessages] = useState<Record<string, Message[]>>(DEFAULT_MESSAGES);
  const [inputText, setInputText] = useState('');
  
  // Pharmacy tab states
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(DEFAULT_PRESCRIPTIONS);
  const [rxSearch, setRxSearch] = useState('');
  const [rxStatusFilter, setRxStatusFilter] = useState<'All' | Prescription['status']>('All');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const activeChannel = channels.find(c => c.id === selectedChannelId) || channels[0];

  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedChannelId]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const channelId = selectedChannelId;
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    const newMsg: Message = {
      id: `m-${generateId()}`,
      sender: 'me',
      text: inputText,
      timestamp: timeStr
    };

    // Update messages
    const channelMsgs = messages[channelId] || [];
    const updatedMessages = {
      ...messages,
      [channelId]: [...channelMsgs, newMsg]
    };
    setMessages(updatedMessages);
    setInputText('');

    // Update last message in channels list
    setChannels(channels.map(c => 
      c.id === channelId ? { ...c, lastMessage: inputText, unread: 0 } : c
    ));

    // Simulate auto-responder response
    setTimeout(() => {
      const autoReplies = activeChannel.replies;
      const randomReply = autoReplies[Math.floor(Math.random() * autoReplies.length)] || "Acknowledged.";
      const replyTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      
      const replyMsg: Message = {
        id: `m-${generateId()}`,
        sender: 'them',
        text: randomReply,
        timestamp: replyTime
      };

      setMessages(prev => ({
        ...prev,
        [channelId]: [...(prev[channelId] || []), replyMsg]
      }));

      setChannels(prevChannels => prevChannels.map(c => 
        c.id === channelId ? { ...c, lastMessage: randomReply } : c
      ));
    }, 1000);
  };

  const handleRxStatusChange = (id: string, nextStatus: Prescription['status']) => {
    setPrescriptions(prescriptions.map(rx => 
      rx.id === id ? { ...rx, status: nextStatus } : rx
    ));
  };

  const filteredRx = prescriptions.filter(rx => {
    const matchesSearch = rx.patientName.toLowerCase().includes(rxSearch.toLowerCase()) || 
                          rx.orderId.toLowerCase().includes(rxSearch.toLowerCase());
    const matchesStatus = rxStatusFilter === 'All' || rx.status === rxStatusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="h-full flex flex-col bg-ws-bg overflow-hidden p-5 space-y-5">
      {/* Header section with toggle tabs */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-base font-bold text-ws-text-primary">Pharmacy & Secure Messenger</h1>
          <p className="text-xs text-ws-text-muted mt-0.5">Secure internal communications with labs/pharmacy, and prescription fulfillments.</p>
        </div>
        <div className="flex items-center bg-ws-surface border border-ws-border rounded-lg p-0.5 shadow-sm">
          <button
            onClick={() => setActiveTab('chat')}
            className={cn(
              "px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5",
              activeTab === 'chat'
                ? "bg-ws-accent-blue-light text-ws-accent-blue font-bold"
                : "text-ws-text-secondary hover:bg-ws-surface-secondary"
            )}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Secure Chat</span>
          </button>
          <button
            onClick={() => setActiveTab('pharmacy')}
            className={cn(
              "px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5",
              activeTab === 'pharmacy'
                ? "bg-ws-accent-blue-light text-ws-accent-blue font-bold"
                : "text-ws-text-secondary hover:bg-ws-surface-secondary"
            )}
          >
            <Pill className="w-3.5 h-3.5" />
            <span>Pharmacy Orders</span>
          </button>
        </div>
      </div>

      {/* Main panel dispatcher */}
      <div className="flex-1 flex overflow-hidden ws-card bg-ws-surface">
        {activeTab === 'chat' ? (
          <>
            {/* Chat channels listing */}
            <div className="w-[280px] border-r border-ws-border flex flex-col shrink-0 bg-ws-surface">
              <div className="p-3 border-b border-ws-border">
                <span className="text-[10px] font-bold text-ws-text-muted uppercase tracking-wider block">Operational Desks</span>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-ws-border-light">
                {channels.map((chan) => (
                  <button
                    key={chan.id}
                    onClick={() => {
                      setSelectedChannelId(chan.id);
                      setChannels(channels.map(c => c.id === chan.id ? { ...c, unread: 0 } : c));
                    }}
                    className={cn(
                      "w-full text-left p-3.5 flex items-center gap-3 hover:bg-ws-sidebar-hover/40 transition-colors",
                      selectedChannelId === chan.id && "bg-ws-accent-blue-bg/40 border-l-2 border-l-ws-accent-blue"
                    )}
                  >
                    <div className="w-9 h-9 rounded-full bg-ws-surface-secondary border border-ws-border flex items-center justify-center text-lg relative shrink-0">
                      {chan.avatar}
                      {chan.online && (
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center gap-1">
                        <span className="font-semibold text-xs text-ws-text-primary truncate">{chan.name}</span>
                        {chan.unread > 0 && (
                          <span className="bg-ws-accent-blue text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                            {chan.unread}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-ws-text-muted truncate mt-0.5 leading-tight">{chan.lastMessage}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Thread center */}
            <div className="flex-1 flex flex-col bg-ws-bg/10 overflow-hidden">
              {/* Active Channel title */}
              <div className="p-3 border-b border-ws-border bg-ws-surface flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-ws-surface-secondary border border-ws-border flex items-center justify-center text-xs">
                    {activeChannel.avatar}
                  </div>
                  <div>
                    <span className="font-bold text-xs text-ws-text-primary">{activeChannel.name}</span>
                    <span className={cn(
                      "text-[9px] font-medium block leading-none",
                      activeChannel.online ? "text-emerald-500" : "text-ws-text-muted"
                    )}>
                      {activeChannel.online ? 'Online' : 'Offline'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-ws-text-muted font-mono bg-ws-surface-secondary px-1.5 py-0.5 rounded border border-ws-border">Secure: AES-256</span>
                </div>
              </div>

              {/* Messages body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {(messages[selectedChannelId] || []).map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col max-w-[70%] text-xs",
                      msg.sender === 'me' ? "ml-auto items-end" : "mr-auto items-start"
                    )}
                  >
                    <div className={cn(
                      "p-3 rounded-xl leading-relaxed shadow-sm border",
                      msg.sender === 'me'
                        ? "bg-ws-accent-blue text-white border-ws-accent-blue"
                        : "bg-white text-ws-text-primary border-ws-border"
                    )}>
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-ws-text-muted font-mono mt-1 px-1">{msg.timestamp}</span>
                  </div>
                ))}
                
                {(messages[selectedChannelId] || []).length === 0 && (
                  <div className="h-full flex items-center justify-center text-ws-text-muted text-xs">
                    No messages in this chat. Type below to begin clinical conversation.
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Send input */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-ws-border bg-ws-surface flex gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={`Send message to ${activeChannel.name}...`}
                  className="flex-1 bg-ws-surface-secondary border border-ws-border rounded-lg px-3 py-1.5 text-xs outline-none focus:border-ws-accent-blue/40"
                />
                <button
                  type="submit"
                  className="px-3 bg-ws-accent-blue hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center transition-colors shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <>
            {/* Pharmacy tracker view */}
            <div className="w-[300px] border-r border-ws-border bg-ws-surface flex flex-col shrink-0">
              {/* Prescription Toolbar */}
              <div className="p-3 border-b border-ws-border space-y-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-ws-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search Prescription / Patient..."
                    value={rxSearch}
                    onChange={(e) => setRxSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 bg-ws-surface-secondary border border-ws-border rounded-lg text-xs outline-none focus:border-ws-accent-blue/40"
                  />
                </div>
                <div className="flex gap-1 overflow-x-auto scrollbar-none pt-1">
                  {(['All', 'Pending', 'Prepared', 'Dispensed'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setRxStatusFilter(st)}
                      className={cn(
                        "px-2 py-0.5 rounded text-[9px] font-bold transition-colors whitespace-nowrap",
                        rxStatusFilter === st
                          ? "bg-ws-accent-blue-light text-ws-accent-blue font-bold"
                          : "text-ws-text-secondary hover:bg-ws-surface-secondary"
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Rx list */}
              <div className="flex-1 overflow-y-auto divide-y divide-ws-border-light">
                {filteredRx.map((rx) => (
                  <div key={rx.id} className="p-3.5 space-y-1 hover:bg-ws-sidebar-hover/20 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-ws-text-primary">{rx.patientName}</span>
                      <span className="font-mono text-[9px] text-ws-text-muted">{rx.orderId}</span>
                    </div>
                    <div className="text-[10px] text-ws-text-secondary leading-snug line-clamp-2">{rx.medicines}</div>
                    <div className="flex justify-between items-center pt-2 text-[10px]">
                      <span className={cn(
                        "px-1.5 py-0.5 rounded font-bold text-[9px]",
                        rx.status === 'Pending' && "bg-amber-50 text-amber-600 border border-amber-100",
                        rx.status === 'Prepared' && "bg-blue-50 text-blue-600 border border-blue-100",
                        rx.status === 'Dispensed' && "bg-emerald-50 text-emerald-600 border border-emerald-100"
                      )}>
                        {rx.status}
                      </span>
                      <div className="flex gap-1.5">
                        {rx.status === 'Pending' && (
                          <button
                            onClick={() => handleRxStatusChange(rx.id, 'Prepared')}
                            className="px-1.5 py-0.5 bg-blue-600 hover:bg-blue-700 text-white rounded font-bold text-[9px] transition-colors"
                          >
                            Mark Prepared
                          </button>
                        )}
                        {rx.status === 'Prepared' && (
                          <button
                            onClick={() => handleRxStatusChange(rx.id, 'Dispensed')}
                            className="px-1.5 py-0.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold text-[9px] transition-colors"
                          >
                            Mark Dispensed
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {filteredRx.length === 0 && (
                  <div className="p-8 text-center text-ws-text-muted text-xs">No orders match these criteria</div>
                )}
              </div>
            </div>

            {/* Inventory watchlist */}
            <div className="flex-1 bg-ws-bg p-4 flex flex-col justify-between overflow-hidden">
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-ws-border pb-3">
                  <Pill className="w-4.5 h-4.5 text-ws-accent-blue" />
                  <h3 className="text-xs font-bold text-ws-text-primary uppercase tracking-wider">Dispensary Stock Alerts</h3>
                </div>

                <div className="space-y-2.5">
                  {[
                    { drug: 'Paracetamol 650mg', qty: 250, critical: true, unit: 'tabs' },
                    { drug: 'Amoxicillin 500mg', qty: 1200, critical: false, unit: 'tabs' },
                    { drug: 'Insulin Glargine 100U', qty: 8, critical: true, unit: 'vials' },
                    { drug: 'Pantoprazole 40mg', qty: 5000, critical: false, unit: 'tabs' },
                  ].map((inv) => (
                    <div key={inv.drug} className="flex items-center justify-between p-2 rounded-lg bg-white border border-ws-border">
                      <div>
                        <div className="font-semibold text-xs text-ws-text-primary">{inv.drug}</div>
                        <div className="text-[10px] text-ws-text-muted mt-0.5">Dispensary A Shelf</div>
                      </div>
                      <div className="text-right">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-bold inline-block font-mono",
                          inv.critical ? "bg-red-50 text-red-600 border border-red-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        )}>
                          {inv.qty} {inv.unit}
                        </span>
                        {inv.critical && (
                          <div className="text-[8px] text-red-500 font-bold mt-1 uppercase flex items-center gap-0.5 justify-end">
                            <AlertTriangle className="w-2.5 h-2.5" /> Critically Low
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-blue-50/50 text-blue-900 border border-blue-100 rounded-lg text-xs leading-relaxed flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-ws-accent-blue shrink-0 animate-glow" />
                <span>AI inventory forecasts optimal medication restocking thresholds on Wednesday.</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
