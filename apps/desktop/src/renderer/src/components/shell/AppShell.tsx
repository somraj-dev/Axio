import { MenuBar } from './MenuBar';
import { Sidebar } from './Sidebar';
import { ActivityStream } from './ActivityStream';
import { WorkspaceTabs } from './WorkspaceTabs';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { PatientsModule } from '@/components/modules/PatientsModule';
import { AppointmentsModule } from '@/components/modules/AppointmentsModule';
import { ClaimsModule } from '@/components/modules/ClaimsModule';
import { RevenueModule } from '@/components/modules/RevenueModule';
import { AnalyticsModule } from '@/components/modules/AnalyticsModule';
import { NetworkModule } from '@/components/modules/NetworkModule';
import { ReferralsModule } from '@/components/modules/ReferralsModule';
import { CommunicationsModule } from '@/components/modules/CommunicationsModule';
import { WorkforceModule } from '@/components/modules/WorkforceModule';
import { SettingsModule } from '@/components/modules/SettingsModule';
import { IntelligenceModule } from '@/components/modules/IntelligenceModule';
import { ComplianceModule } from '@/components/modules/ComplianceModule';
import { ReportsModule } from '@/components/modules/ReportsModule';
import { ProfileModule } from '@/components/modules/ProfileModule';

export function AppShell() {
  const { activeTabId, tabs } = useWorkspaceStore();
  const activeTab = tabs.find((t) => t.id === activeTabId);
  const activeModuleId = activeTab?.moduleId || 'dashboard';

  const renderModule = () => {
    switch (activeModuleId) {
      case 'dashboard':
        return <Dashboard />;
      case 'patients':
        return <PatientsModule />;
      case 'appointments':
        return <AppointmentsModule />;
      case 'claims':
        return <ClaimsModule />;
      case 'revenue':
        return <RevenueModule />;
      case 'analytics':
        return <AnalyticsModule />;
      case 'network':
        return <NetworkModule />;
      case 'referrals':
        return <ReferralsModule />;
      case 'communications':
        return <CommunicationsModule />;
      case 'workforce':
        return <WorkforceModule />;
      case 'settings':
        return <SettingsModule />;
      case 'profile':
        return <ProfileModule />;
      case 'intelligence':
        return <IntelligenceModule />;
      case 'compliance':
        return <ComplianceModule />;
      case 'reports':
        return <ReportsModule />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="h-full w-full flex flex-col bg-ws-bg overflow-hidden">
      {/* Top Menu Bar */}
      <MenuBar />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Workspace Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Workspace Tabs Header */}
          <WorkspaceTabs />

          {/* Main Workspace */}
          <div className="flex-1 overflow-hidden">
            {renderModule()}
          </div>

          {/* Activity Stream Ticker */}
          <ActivityStream />
        </div>
      </div>
    </div>
  );
}
