import React from 'react';
import { Building2, LogOut, Calendar, Users, ClipboardList, FileText, Settings, Bell } from 'lucide-react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { User as UserType } from '../../App';

interface CompanyLayoutProps {
  user: UserType;
  onLogout: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
}

export function CompanyLayout({ user, onLogout, activeTab, onTabChange, children }: CompanyLayoutProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: ClipboardList },
    { id: 'profile', label: 'Company Profile', icon: Building2 },
    { id: 'drives', label: 'My Drives', icon: Calendar },
    { id: 'applications', label: 'Applications', icon: Users },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-8 w-8 text-purple-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Company Portal</h1>
                <p className="text-sm text-gray-600">Training & Placement Office</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="text-right">
                <p className="font-medium text-gray-900">{user.name}</p>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">Company</Badge>
                  {user.isApproved && <Badge variant="default" className="bg-green-600">Verified</Badge>}
                </div>
              </div>
            </div>
            <Button variant="outline" onClick={onLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-80px)]">
          <div className="p-4">
            <div className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                
                return (
                  <Button
                    key={item.id}
                    variant={isActive ? "default" : "ghost"}
                    className={`w-full justify-start ${isActive ? '' : 'text-gray-600 hover:text-gray-900'}`}
                    onClick={() => onTabChange(item.id)}
                  >
                    <Icon className="h-4 w-4 mr-3" />
                    {item.label}
                  </Button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}