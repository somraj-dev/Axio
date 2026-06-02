import { useState, useEffect } from 'react';
import { 
  Settings, ShieldAlert, Cpu, Database, Save, CheckCircle2, 
  Trash2, Download, AlertCircle, PlayCircle, ToggleLeft, ToggleRight,
  User, Palette, Eye, Bell, CreditCard, Mail, Key, Laptop, 
  KeyRound, Users, Building, GitFork, Terminal, BrainCircuit, 
  Box, Sparkles, Globe, MessageSquare, Shield, AppWindow, 
  Calendar, FileText, Heart, Code, Link as LinkIcon, Camera,
  HelpCircle, LogOut, ChevronDown, Check, UserCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';
import avatarImg from '../../assets/avatar.png';

export function SettingsModule() {
  const [activeTab, setActiveTab] = useState<'profile' | 'diagnostics' | 'account' | 'appearance' | 'notifications' | 'developer'>('profile');
  
  // Profile settings state (Somraj Lodhi)
  const [profileName, setProfileName] = useState('Somraj Lodhi');
  const [publicEmail, setPublicEmail] = useState('iitainsomraj701@gmail.com');
  const [bio, setBio] = useState('Shaping the future of collaborative coding with an integrated platform that merges cutting-edge browsing, AI-powered development, and real-time teamwork. Along');
  const [pronouns, setPronouns] = useState("Don't specify");
  const [url, setUrl] = useState('Trackcodex.com');
  const [social1, setSocial1] = useState('https://quantaforze.com');
  const [social2, setSocial2] = useState('');
  const [social3, setSocial3] = useState('');
  const [social4, setSocial4] = useState('');
  const [company, setCompany] = useState('Quantaforze');
  const [location, setLocation] = useState('Gwalior');
  const [displayTime, setDisplayTime] = useState(false);
  const [profileSaveSuccess, setProfileSaveSuccess] = useState(false);

  // Original System diagnostics state
  const [syncEnabled, setSyncEnabled] = useState(true);
  const [notifyAlerts, setNotifyAlerts] = useState(true);
  const [hardwareLogging, setHardwareLogging] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Diagnostic Logs state
  const [logs, setLogs] = useState<string[]>([
    `[INFO] 14:10:01 - AxioVital Station AP-HYD-01 bootstrap complete.`,
    `[INFO] 14:10:02 - Loaded database state. 4 patients, 5 appointments, 4 claims, 4 invoices.`,
    `[INFO] 14:10:03 - Established secure socket connection to Apollos Block Node. Sync OK.`,
    `[WARNING] 14:12:15 - Latency trace to Fortis Noida node exceeded 80ms (85ms observed).`,
    `[INFO] 14:14:02 - Cleaned up memory buffer. Active workspace initialized.`
  ]);

  const handleSaveSettings = () => {
    setSaveSuccess(true);
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs(prev => [`[INFO] ${timeStr} - Workstation configuration saved successfully.`, ...prev]);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleUpdateProfile = () => {
    setProfileSaveSuccess(true);
    setTimeout(() => setProfileSaveSuccess(false), 3000);
  };

  const handleClearLogs = () => {
    setLogs([`[INFO] ${new Date().toLocaleTimeString('en-US')} - Diagnostic log console cleared by administrator.`]);
  };

  const handleTriggerSelfTest = () => {
    const timeStr = new Date().toLocaleTimeString('en-US');
    setLogs(prev => [
      `[INFO] ${timeStr} - Diagnostic Self-Test Complete: CPU Load 4.2%, RAM Free 1120MB, Database Handshake 100% SUCCESS.`,
      `[INFO] ${timeStr} - Testing connections to Apollo, Fortis, and Max nodes... Handshake: OK.`,
      `[INFO] ${timeStr} - Dispatching Workstation Self-Test...`,
      ...prev
    ]);
  };

  // Sidebar navigation sections
  const sidebarSections = [
    {
      title: null,
      items: [
        { id: 'profile', label: 'Public profile', icon: User },
        { id: 'account', label: 'Account', icon: Settings },
        { id: 'appearance', label: 'Appearance', icon: Palette },
        { id: 'accessibility', label: 'Accessibility', icon: Eye },
        { id: 'notifications', label: 'Notifications', icon: Bell },
      ]
    },
    {
      title: 'Access',
      items: [
        { id: 'billing', label: 'Billing and licensing', icon: CreditCard },
        { id: 'emails', label: 'Emails', icon: Mail },
        { id: 'password', label: 'Password and authentication', icon: Key },
        { id: 'sessions', label: 'Sessions', icon: Laptop },
        { id: 'ssh', label: 'SSH and GPG keys', icon: KeyRound },
        { id: 'organizations', label: 'Organizations', icon: Users },
        { id: 'enterprises', label: 'Enterprises', icon: Building },
        { id: 'teams', label: 'Teams', icon: Users },
        { id: 'moderation', label: 'Moderation', icon: ShieldAlert, hasDropdown: true },
      ]
    },
    {
      title: 'Code, planning, and automation',
      items: [
        { id: 'repositories', label: 'Repositories', icon: GitFork },
        { id: 'codespaces', label: 'Codespaces', icon: Terminal },
        { id: 'models', label: 'Models', icon: BrainCircuit, isPreview: true },
        { id: 'packages', label: 'Packages', icon: Box },
        { id: 'copilot', label: 'Copilot', icon: Sparkles, hasDropdown: true },
        { id: 'pages', label: 'Pages', icon: Globe },
        { id: 'saved-replies', label: 'Saved replies', icon: MessageSquare },
      ]
    },
    {
      title: 'Security',
      items: [
        { id: 'security', label: 'Code security', icon: Shield },
      ]
    },
    {
      title: 'Integrations',
      items: [
        { id: 'applications', label: 'Applications', icon: AppWindow },
        { id: 'reminders', label: 'Scheduled reminders', icon: Calendar },
      ]
    },
    {
      title: 'System & Diagnostics',
      items: [
        { id: 'diagnostics', label: 'System Settings', icon: Cpu },
      ]
    },
    {
      title: 'Archives',
      items: [
        { id: 'security-log', label: 'Security log', icon: FileText },
        { id: 'sponsorship-log', label: 'Sponsorship log', icon: Heart },
      ]
    }
  ];

  return (
    <div className="h-full flex bg-[#ffffff] text-[#24292f] font-sans overflow-hidden">
      
      {/* Sidebar Section */}
      <div className="w-[280px] shrink-0 border-r border-[#d0d7de] flex flex-col justify-between overflow-y-auto bg-[#f6f8fa] select-none">
        <div>
          {/* User Profile Summary */}
          <div className="p-4 flex items-center gap-3 border-b border-[#d0d7de] mb-2 bg-[#f6f8fa]">
            <img src={avatarImg} alt="Avatar" className="w-9 h-9 rounded-full bg-[#eaeef2]" />
            <div className="min-w-0">
              <div className="text-[12px] font-semibold text-[#24292f] truncate leading-normal">
                Somraj Lodhi <span className="text-[#57606a] font-normal text-[10px]">(somraj-dev)</span>
              </div>
              <div className="text-[10px] text-[#57606a]">Your personal account</div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="px-3 pb-6 space-y-4 bg-[#f6f8fa]">
            {sidebarSections.map((section, idx) => (
              <div key={idx} className="space-y-1">
                {section.title && (
                  <h4 className="text-[10px] font-semibold text-[#57606a] uppercase px-2 py-1 tracking-wider">
                    {section.title}
                  </h4>
                )}
                <div className="space-y-[2px]">
                  {section.items.map((item) => {
                    const isSelected = activeTab === item.id;
                    const IconComponent = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          if (['profile', 'diagnostics', 'account', 'appearance', 'notifications', 'developer'].includes(item.id)) {
                            setActiveTab(item.id as any);
                          } else {
                            setActiveTab('profile'); // Fallback placeholder to profile
                          }
                        }}
                        className={cn(
                          "w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-[11.5px] text-left transition-colors font-medium relative group",
                          isSelected 
                            ? "bg-[#eaeef2] text-[#24292f] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3px] before:bg-[#fd8c73] before:rounded-r" 
                            : "text-[#24292f] hover:bg-[#eaeef2]/50 hover:text-[#24292f]"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <IconComponent className={cn("w-3.5 h-3.5 shrink-0", isSelected ? "text-[#24292f]" : "text-[#57606a] group-hover:text-[#24292f]")} />
                          <span>{item.label}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {item.isPreview && (
                            <span className="text-[8px] bg-[#2da44e]/10 border border-[#2da44e]/30 text-[#2da44e] px-1 rounded-sm uppercase tracking-wide font-semibold">
                              Preview
                            </span>
                          )}
                          {item.hasDropdown && (
                            <ChevronDown className="w-3 h-3 text-[#57606a]" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Developer Settings Footer */}
            <div className="border-t border-[#d0d7de] pt-3">
              <button 
                onClick={() => setActiveTab('developer')}
                className={cn(
                  "w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11.5px] text-left transition-colors font-medium relative",
                  activeTab === 'developer'
                    ? "bg-[#eaeef2] text-[#24292f] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3px] before:bg-[#fd8c73] before:rounded-r"
                    : "text-[#24292f] hover:bg-[#eaeef2]/50 hover:text-[#24292f]"
                )}
              >
                <Code className="w-3.5 h-3.5 text-[#57606a]" />
                <span>Developer settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-y-auto bg-[#ffffff]">
        {/* Top Header Buttons (Matching Github top bar) */}
        <div className="h-14 border-b border-[#d0d7de] px-8 flex items-center justify-between shrink-0 bg-[#f6f8fa]">
          <div className="flex items-center gap-1.5 text-xs text-[#57606a]">
            <span className="font-semibold text-[#24292f]">somraj-dev</span>
            <span>/</span>
            <span>Settings</span>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1 bg-[#f6f8fa] border border-[#d0d7de] text-[#24292f] rounded-md text-[11px] font-semibold hover:bg-[#f3f4f6] hover:border-[#57606a] transition-all">
              Go to settings page
              <ChevronDown className="w-3 h-3 text-[#57606a]" />
            </button>
            <button className="px-3 py-1 bg-[#f6f8fa] border border-[#d0d7de] text-[#24292f] rounded-md text-[11px] font-semibold hover:bg-[#f3f4f6] hover:border-[#57606a] transition-all">
              Go to your personal profile
            </button>
          </div>
        </div>

        {/* Content Pane */}
        <div className="flex-1 max-w-[900px] w-full mx-auto px-10 py-8 bg-[#ffffff]">
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              
              {/* Profile Title */}
              <div className="border-b border-[#d0d7de] pb-2">
                <h1 className="text-xl font-medium text-[#24292f]">Public profile</h1>
              </div>

              {profileSaveSuccess && (
                <div className="p-3 bg-[#dafbe1] border border-[#2da44e] text-[#1a7f37] rounded-md text-xs flex items-center gap-2 animate-fade-in">
                  <UserCheck className="w-4 h-4" />
                  Profile updated successfully.
                </div>
              )}

              {/* Two Column Layout */}
              <div className="flex flex-col lg:flex-row gap-10">
                {/* Left Side: Form */}
                <div className="flex-1 space-y-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#24292f]">Name</label>
                    <input 
                      type="text" 
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md px-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none transition-all"
                    />
                    <p className="text-[10px] text-[#57606a]">
                      Your name may appear around GitHub where you contribute or are mentioned. You can remove it at any time.
                    </p>
                  </div>

                  {/* Public Email field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#24292f]">Public email</label>
                    <select 
                      value={publicEmail}
                      onChange={(e) => setPublicEmail(e.target.value)}
                      className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md px-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none cursor-pointer"
                    >
                      <option value="iitainsomraj701@gmail.com">iitainsomraj701@gmail.com</option>
                      <option value="somraj-dev@axiovital.com">somraj-dev@axiovital.com</option>
                    </select>
                    <p className="text-[10px] text-[#57606a]">
                      You can manage verified email addresses in your <span className="text-[#0969da] cursor-pointer hover:underline">email settings</span>.
                    </p>
                  </div>

                  {/* Bio field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#24292f]">Bio</label>
                    <textarea 
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={4}
                      className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md px-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none transition-all resize-y"
                    />
                    <p className="text-[10px] text-[#57606a]">
                      You can @mention other users and organizations to link to them.
                    </p>
                  </div>

                  {/* Pronouns field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#24292f]">Pronouns</label>
                    <select 
                      value={pronouns}
                      onChange={(e) => setPronouns(e.target.value)}
                      className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md px-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none cursor-pointer"
                    >
                      <option value="Don't specify">Don't specify</option>
                      <option value="he/him">he/him</option>
                      <option value="she/her">she/her</option>
                      <option value="they/them">they/them</option>
                    </select>
                  </div>

                  {/* URL field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#24292f]">URL</label>
                    <input 
                      type="text" 
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md px-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none transition-all"
                    />
                  </div>

                  {/* Social accounts */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-[#24292f]">Social accounts</label>
                    <div className="space-y-2">
                      <div className="relative">
                        <LinkIcon className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-[#57606a]" />
                        <input 
                          type="text" 
                          value={social1}
                          onChange={(e) => setSocial1(e.target.value)}
                          placeholder="Link to social profile"
                          className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md pl-8 pr-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none transition-all"
                        />
                      </div>
                      <div className="relative">
                        <LinkIcon className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-[#57606a]" />
                        <input 
                          type="text" 
                          value={social2}
                          onChange={(e) => setSocial2(e.target.value)}
                          placeholder="Link to social profile 2"
                          className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md pl-8 pr-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none transition-all"
                        />
                      </div>
                      <div className="relative">
                        <LinkIcon className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-[#57606a]" />
                        <input 
                          type="text" 
                          value={social3}
                          onChange={(e) => setSocial3(e.target.value)}
                          placeholder="Link to social profile 3"
                          className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md pl-8 pr-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none transition-all"
                        />
                      </div>
                      <div className="relative">
                        <LinkIcon className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-[#57606a]" />
                        <input 
                          type="text" 
                          value={social4}
                          onChange={(e) => setSocial4(e.target.value)}
                          placeholder="Link to social profile 4"
                          className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md pl-8 pr-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Company field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#24292f]">Company</label>
                    <input 
                      type="text" 
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md px-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none transition-all"
                    />
                    <p className="text-[10px] text-[#57606a]">
                      You can @mention your company's GitHub organization to link it.
                    </p>
                  </div>

                  {/* Location field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-[#24292f]">Location</label>
                    <input 
                      type="text" 
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-[#ffffff] border border-[#d0d7de] rounded-md px-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] focus:ring-1 focus:ring-[#0969da] outline-none transition-all"
                    />
                  </div>

                  {/* Display local time checkbox */}
                  <div className="flex items-start gap-2.5 py-1">
                    <input 
                      type="checkbox" 
                      id="displayTime"
                      checked={displayTime}
                      onChange={(e) => setDisplayTime(e.target.checked)}
                      className="mt-0.5 w-3.5 h-3.5 bg-[#ffffff] border border-[#d0d7de] rounded text-[#0969da] focus:ring-[#0969da] cursor-pointer"
                    />
                    <div>
                      <label htmlFor="displayTime" className="block text-xs font-semibold text-[#24292f] cursor-pointer">
                        Display current local time
                      </label>
                      <p className="text-[10px] text-[#57606a] mt-0.5">
                        Other users will see the time difference from their local time.
                      </p>
                    </div>
                  </div>

                  {/* ORCID iD section */}
                  <div className="border-t border-[#d0d7de] pt-4 space-y-2">
                    <label className="block text-xs font-semibold text-[#24292f]">ORCID iD</label>
                    <p className="text-[10px] text-[#57606a]">
                      ORCID provides a persistent identifier - an ORCID iD - that distinguishes you from other researchers. Learn more at <span className="text-[#0969da] hover:underline cursor-pointer">ORCID.org</span>.
                    </p>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f6f8fa] border border-[#d0d7de] text-[#24292f] rounded-md text-[11px] font-semibold hover:bg-[#f3f4f6] hover:border-[#57606a] transition-all">
                      <span className="w-2.5 h-2.5 bg-[#a6e22e] rounded-full inline-block mr-1"></span>
                      Connect your ORCID iD
                    </button>
                  </div>

                  {/* Submit Button */}
                  <div className="border-t border-[#d0d7de] pt-4">
                    <button 
                      onClick={handleUpdateProfile}
                      className="px-4 py-1.5 bg-[#2da44e] hover:bg-[#2c974b] border border-[#2c974b]/30 text-white rounded-md text-xs font-semibold transition-all shadow-sm"
                    >
                      Update profile
                    </button>
                  </div>

                </div>

                {/* Right Side: Profile Picture Upload */}
                <div className="w-[200px] shrink-0 flex flex-col items-center space-y-3">
                  <span className="text-xs font-semibold text-[#24292f] self-start">Profile picture</span>
                  <div className="w-44 h-44 rounded-full border border-[#d0d7de] relative overflow-hidden group select-none bg-[#f6f8fa]">
                    <img src={avatarImg} alt="Profile" className="w-full h-full object-cover" />
                    {/* Hover edit mask */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1 transition-opacity cursor-pointer text-white">
                      <Camera className="w-5 h-5 text-[#f0f6fc]" />
                      <span className="text-[10px] font-medium">Edit</span>
                    </div>
                  </div>
                  <button className="w-full flex items-center justify-center gap-1.5 px-3 py-1 bg-[#f6f8fa] border border-[#d0d7de] text-[#24292f] rounded-md text-[11px] font-semibold hover:bg-[#f3f4f6] hover:border-[#57606a] transition-all">
                    <Camera className="w-3.5 h-3.5" />
                    Edit
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* SYSTEM DIAGNOSTICS TAB */}
          {activeTab === 'diagnostics' && (
            <div className="space-y-6">
              
              {/* Title & Description */}
              <div className="border-b border-[#d0d7de] pb-2 flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-medium text-[#24292f]">System Settings & Diagnostics</h1>
                  <p className="text-xs text-[#57606a] mt-1">Configure local workstation behaviors, check synchronization states, and review runtime logs.</p>
                </div>
                <button
                  onClick={handleSaveSettings}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2da44e] hover:bg-[#2c974b] border border-[#2c974b]/30 text-white rounded-md text-xs font-semibold transition-all shadow-sm"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>

              {saveSuccess && (
                <div className="p-3 bg-[#dafbe1] border border-[#2da44e] text-[#1a7f37] rounded-md text-xs flex items-center gap-2 animate-fade-in">
                  <CheckCircle2 className="w-4 h-4 text-[#2da44e]" />
                  Settings successfully saved and synchronized.
                </div>
              )}

              {/* Grid Column Layout */}
              <div className="flex flex-col lg:flex-row gap-6 overflow-hidden">
                {/* Left Side: Settings Forms */}
                <div className="flex-1 space-y-6">
                  {/* Database & Sync Config */}
                  <div className="bg-[#f6f8fa] border border-[#d0d7de] rounded-lg p-5 space-y-4">
                    <h3 className="text-xs font-bold text-[#24292f] uppercase tracking-wider flex items-center gap-2 border-b border-[#d0d7de] pb-3">
                      <Database className="w-4.5 h-4.5 text-[#0969da]" />
                      Database & Sync Config
                    </h3>

                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#ffffff] border border-[#d0d7de]">
                        <div>
                          <div className="text-xs font-semibold text-[#24292f]">Real-Time Blockchain Sync</div>
                          <div className="text-[10px] text-[#57606a] mt-0.5">Propagate records immediately across linked Apollo Hospital nodes.</div>
                        </div>
                        <button onClick={() => setSyncEnabled(!syncEnabled)} className="text-[#57606a] hover:text-[#24292f] transition-colors">
                          {syncEnabled ? <ToggleRight className="w-8 h-8 text-[#0969da]" /> : <ToggleLeft className="w-8 h-8 text-[#57606a]" />}
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#ffffff] border border-[#d0d7de]">
                        <div>
                          <div className="text-xs font-semibold text-[#24292f]">Local Diagnostic Notifications</div>
                          <div className="text-[10px] text-[#57606a] mt-0.5">Display push alerts for critical ECG anomalies or incoming referrals.</div>
                        </div>
                        <button onClick={() => setNotifyAlerts(!notifyAlerts)} className="text-[#57606a] hover:text-[#24292f] transition-colors">
                          {notifyAlerts ? <ToggleRight className="w-8 h-8 text-[#0969da]" /> : <ToggleLeft className="w-8 h-8 text-[#57606a]" />}
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#ffffff] border border-[#d0d7de]">
                        <div>
                          <div className="text-xs font-semibold text-[#24292f]">Verbose CPU & Hardware Logging</div>
                          <div className="text-[10px] text-[#57606a] mt-0.5">Stream performance telemetry to local log console. (Increases disk use).</div>
                        </div>
                        <button onClick={() => setHardwareLogging(!hardwareLogging)} className="text-[#57606a] hover:text-[#24292f] transition-colors">
                          {hardwareLogging ? <ToggleRight className="w-8 h-8 text-[#0969da]" /> : <ToggleLeft className="w-8 h-8 text-[#57606a]" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Local Hardware diagnostics */}
                  <div className="bg-[#f6f8fa] border border-[#d0d7de] rounded-lg p-5 space-y-4">
                    <h3 className="text-xs font-bold text-[#24292f] uppercase tracking-wider flex items-center gap-2 border-b border-[#d0d7de] pb-3">
                      <Cpu className="w-4.5 h-4.5 text-[#0969da]" />
                      Local Workstation Hardware Status
                    </h3>

                    <div className="grid grid-cols-3 gap-4 text-center font-mono">
                      <div className="p-3 rounded-lg bg-[#ffffff] border border-[#d0d7de]">
                        <span className="text-[9px] text-[#57606a] font-sans font-semibold uppercase block">CPU Utilisation</span>
                        <span className="text-xs font-bold text-[#24292f] mt-1 block">4.2%</span>
                        <span className="text-[9px] text-[#1a7f37] font-semibold font-sans mt-1 inline-block">Healthy load</span>
                      </div>
                      <div className="p-3 rounded-lg bg-[#ffffff] border border-[#d0d7de]">
                        <span className="text-[9px] text-[#57606a] font-sans font-semibold uppercase block">Free RAM Allocation</span>
                        <span className="text-xs font-bold text-[#24292f] mt-1 block">1.12 GB</span>
                        <span className="text-[9px] text-[#1a7f37] font-semibold font-sans mt-1 inline-block">Total capacity 4GB</span>
                      </div>
                      <div className="p-3 rounded-lg bg-[#ffffff] border border-[#d0d7de]">
                        <span className="text-[9px] text-[#57606a] font-sans font-semibold uppercase block">Local Database size</span>
                        <span className="text-xs font-bold text-[#24292f] mt-1 block">82.4 KB</span>
                        <span className="text-[9px] text-[#1a7f37] font-semibold font-sans mt-1 inline-block">Sync Complete</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side: Runtime Console Log (Terminal style remains dark as it's a CLI console trace) */}
                <div className="w-full lg:w-[360px] shrink-0 bg-[#f6f8fa] border border-[#d0d7de] rounded-lg flex flex-col overflow-hidden h-[420px]">
                  {/* Console Header */}
                  <div className="p-4 border-b border-[#d0d7de] bg-[#f6f8fa] flex items-center justify-between shrink-0">
                    <div>
                      <span className="text-[8px] font-bold text-[#57606a] uppercase font-mono tracking-wider block">RUN-TIME CONSOLE TRACE</span>
                      <h3 className="font-bold text-xs text-[#24292f] mt-0.5">Diagnostics Log</h3>
                    </div>
                    <div className="flex gap-1">
                      <button 
                        onClick={handleTriggerSelfTest}
                        className="p-1 rounded hover:bg-[#eaeef2] text-[#57606a] hover:text-[#0969da] transition-colors"
                        title="Trigger Diagnostics Self-Test"
                      >
                        <PlayCircle className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={handleClearLogs}
                        className="p-1 rounded hover:bg-[#eaeef2] text-[#57606a] hover:text-[#cf222e] transition-colors"
                        title="Clear Logs Console"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Console logs */}
                  <div className="flex-1 overflow-y-auto bg-[#0d1117] text-[#3fb950] font-mono text-[9px] p-4 space-y-2 leading-relaxed">
                    {logs.map((log, idx) => {
                      let logColor = 'text-[#3fb950]'; // green
                      if (log.includes('[WARNING]')) logColor = 'text-[#d29922]'; // amber
                      if (log.includes('[ERROR]')) logColor = 'text-[#f85149]'; // red
                      return (
                        <div key={idx} className={cn("border-b border-[#30363d]/40 pb-1 last:border-0", logColor)}>
                          {log}
                        </div>
                      );
                    })}
                  </div>

                  {/* Console Footer */}
                  <div className="p-3 bg-[#f6f8fa] border-t border-[#d0d7de] text-[9px] text-[#57606a] font-mono flex items-center justify-between shrink-0">
                    <span>Gateway: AP-HYD-01</span>
                    <span>Sync Node Status: operational</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ACCOUNT TAB */}
          {activeTab === 'account' && (
            <div className="space-y-6">
              <div className="border-b border-[#d0d7de] pb-2">
                <h1 className="text-xl font-medium text-[#24292f]">Account settings</h1>
              </div>
              
              <div className="space-y-6">
                <div className="bg-[#f6f8fa] border border-[#d0d7de] rounded-lg p-5 space-y-4">
                  <h3 className="text-xs font-bold text-[#24292f] uppercase tracking-wider border-b border-[#d0d7de] pb-3">
                    Change username
                  </h3>
                  <p className="text-xs text-[#57606a]">
                    Changing your username can have unintended side effects. Please read the warnings before proceeding.
                  </p>
                  <div className="flex gap-3 max-w-md">
                    <input 
                      type="text" 
                      placeholder="New username"
                      className="flex-1 bg-[#ffffff] border border-[#d0d7de] rounded-md px-3 py-1.5 text-xs text-[#24292f] focus:border-[#0969da] outline-none"
                    />
                    <button className="px-3 py-1.5 bg-[#f6f8fa] border border-[#d0d7de] hover:bg-[#eaeef2] text-[#24292f] rounded-md text-xs font-semibold transition-all">
                      Change username
                    </button>
                  </div>
                </div>

                <div className="border border-[#cf222e]/40 bg-[#cf222e]/5 rounded-lg p-5 space-y-3">
                  <h3 className="text-xs font-bold text-[#cf222e] uppercase tracking-wider">
                    Delete account
                  </h3>
                  <p className="text-xs text-[#57606a]">
                    Once you delete your account, there is no going back. Please be certain.
                  </p>
                  <button className="px-3 py-1.5 bg-[#cf222e] hover:bg-[#a61b24] text-white rounded-md text-xs font-semibold transition-all shadow-sm">
                    Delete your account
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* APPEARANCE TAB */}
          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <div className="border-b border-[#d0d7de] pb-2">
                <h1 className="text-xl font-medium text-[#24292f]">Appearance</h1>
              </div>
              
              <div className="bg-[#f6f8fa] border border-[#d0d7de] rounded-lg p-5 space-y-4">
                <h3 className="text-xs font-bold text-[#24292f] uppercase tracking-wider border-b border-[#d0d7de] pb-3">
                  Theme preferences
                </h3>
                <p className="text-xs text-[#57606a]">
                  Choose how the AxioVital workstation layout appears on your screen.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg border border-[#d0d7de] hover:border-[#8b949e] bg-[#0d1117] text-center cursor-pointer select-none">
                    <div className="w-full h-16 bg-[#161b22] rounded border border-[#30363d] mb-2 flex items-center justify-center">
                      <span className="text-[10px] text-[#8b949e]">Dark Mode</span>
                    </div>
                    <span className="text-xs font-semibold text-[#f0f6fc]">Github Dark</span>
                  </div>
                  <div className="p-4 rounded-lg border-2 border-[#0969da] bg-[#f8f9fc] text-center cursor-pointer select-none">
                    <div className="w-full h-16 bg-[#ffffff] rounded border border-[#e5e7f0] mb-2 flex items-center justify-center">
                      <span className="text-[10px] text-[#5a5f7d]">Light Mode</span>
                    </div>
                    <span className="text-xs font-semibold text-[#1a1d2e] flex items-center justify-center gap-1">
                      <Check className="w-3 h-3 text-[#2da44e]" /> Axio Light (Default)
                    </span>
                  </div>
                  <div className="p-4 rounded-lg border border-[#d0d7de] hover:border-[#8b949e] bg-gradient-to-r from-[#0d1117] to-[#ffffff] text-center cursor-pointer select-none">
                    <div className="w-full h-16 bg-[#161b22] rounded border border-[#30363d] mb-2 overflow-hidden flex">
                      <div className="w-1/2 h-full bg-[#0d1117]"></div>
                      <div className="w-1/2 h-full bg-[#ffffff]"></div>
                    </div>
                    <span className="text-xs font-semibold text-[#24292f]">System Sync</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="border-b border-[#d0d7de] pb-2">
                <h1 className="text-xl font-medium text-[#24292f]">Notifications</h1>
              </div>
              
              <div className="bg-[#f6f8fa] border border-[#d0d7de] rounded-lg p-5 space-y-4">
                <h3 className="text-xs font-bold text-[#24292f] uppercase tracking-wider border-b border-[#d0d7de] pb-3">
                  Notification delivery channels
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start justify-between p-3 rounded-lg bg-[#ffffff] border border-[#d0d7de]">
                    <div>
                      <div className="text-xs font-semibold text-[#24292f]">Email notifications</div>
                      <div className="text-[10px] text-[#57606a] mt-0.5">Send daily/weekly analytical reports and workstation access activity logs.</div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4 mt-1" />
                  </div>
                  <div className="flex items-start justify-between p-3 rounded-lg bg-[#ffffff] border border-[#d0d7de]">
                    <div>
                      <div className="text-xs font-semibold text-[#24292f]">Desktop Alert Banners</div>
                      <div className="text-[10px] text-[#57606a] mt-0.5">Show native OS toast alerts for high priority patient warnings.</div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4 mt-1" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DEVELOPER SETTINGS TAB */}
          {activeTab === 'developer' && (
            <div className="space-y-6">
              <div className="border-b border-[#d0d7de] pb-2 flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-medium text-[#24292f]">Developer settings</h1>
                  <p className="text-xs text-[#57606a] mt-1">Manage API credentials, OAuth tokens, and system hooks.</p>
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2da44e] hover:bg-[#2c974b] border border-[#2c974b]/30 text-white rounded-md text-xs font-semibold transition-all shadow-sm">
                  Generate new token
                </button>
              </div>
              
              <div className="bg-[#f6f8fa] border border-[#d0d7de] rounded-lg p-5 space-y-4">
                <h3 className="text-xs font-bold text-[#24292f] uppercase tracking-wider border-b border-[#d0d7de] pb-3">
                  Personal access tokens
                </h3>
                <div className="p-3 bg-[#ffffff] border border-[#d0d7de] rounded-md flex items-center justify-between text-xs">
                  <div>
                    <span className="font-mono text-[#0969da] font-semibold">axio_pat_910ad13...</span>
                    <span className="text-[10px] text-[#57606a] block mt-1">Scope: read:patients, write:appointments | Expires: Jan 2027</span>
                  </div>
                  <button className="text-[#cf222e] hover:underline font-semibold">Revoke</button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
