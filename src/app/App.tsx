import React, { useState, useEffect } from 'react';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardOverview } from './components/DashboardOverview';
import { EmployeeManagement } from './components/EmployeeManagement';
import { AttendanceLeave } from './components/AttendanceLeave';
import { AIAssistant } from './components/AIAssistant';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { Progress } from './components/ui/progress';
import { 
  DollarSign, 
  UserPlus, 
  TrendingUp, 
  Award, 
  Users,
  Clock,
  Calendar,
  BarChart3,
  FileText,
  Target,
  Star,
  Gift,
  MessageSquare,
  Settings,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

// Placeholder components for remaining features
function PayrollManagement() {
  const mockPayrollData = {
    totalPayroll: 1240000,
    employeesProcessed: 247,
    pendingApprovals: 3,
    nextPayrollDate: '2024-01-31',
    payrollCosts: [
      { month: 'Dec', amount: 1180000 },
      { month: 'Jan', amount: 1240000 },
      { month: 'Feb', amount: 1280000 },
    ]
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium">Payroll Management</h1>
        <p className="text-muted-foreground">Manage employee compensation and benefits</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Payroll</p>
                <p className="text-2xl font-medium">${(mockPayrollData.totalPayroll / 1000000).toFixed(1)}M</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Employees Processed</p>
                <p className="text-2xl font-medium">{mockPayrollData.employeesProcessed}</p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Next Payroll</p>
                <p className="text-2xl font-medium">Jan 31</p>
              </div>
              <Calendar className="w-8 h-8 text-chart-1" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Payroll Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2">
              <DollarSign className="w-6 h-6" />
              Process Payroll
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <FileText className="w-6 h-6" />
              Generate Reports
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Settings className="w-6 h-6" />
              Tax Settings
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <BarChart3 className="w-6 h-6" />
              Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function RecruitmentManagement() {
  const mockRecruitmentData = {
    openPositions: 12,
    activeApplications: 34,
    interviewsScheduled: 8,
    offersExtended: 3,
    recentApplications: [
      { name: 'Alex Chen', position: 'Senior Developer', status: 'Interview Scheduled', avatar: 'AC' },
      { name: 'Maria Garcia', position: 'UX Designer', status: 'Under Review', avatar: 'MG' },
      { name: 'John Smith', position: 'Product Manager', status: 'Offer Extended', avatar: 'JS' },
    ]
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-medium">Recruitment</h1>
          <p className="text-muted-foreground">Manage job openings and candidate pipeline</p>
        </div>
        <Button className="gap-2">
          <UserPlus className="w-4 h-4" />
          Post New Job
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Open Positions</p>
                <p className="text-2xl font-medium">{mockRecruitmentData.openPositions}</p>
              </div>
              <UserPlus className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Applications</p>
                <p className="text-2xl font-medium">{mockRecruitmentData.activeApplications}</p>
              </div>
              <FileText className="w-8 h-8 text-chart-1" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Interviews</p>
                <p className="text-2xl font-medium">{mockRecruitmentData.interviewsScheduled}</p>
              </div>
              <Calendar className="w-8 h-8 text-chart-2" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offers Extended</p>
                <p className="text-2xl font-medium">{mockRecruitmentData.offersExtended}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Recent Applications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockRecruitmentData.recentApplications.map((application, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium">{application.avatar}</span>
                  </div>
                  <div>
                    <p className="font-medium">{application.name}</p>
                    <p className="text-sm text-muted-foreground">{application.position}</p>
                  </div>
                </div>
                <Badge variant="secondary">{application.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PerformanceManagement() {
  const mockPerformanceData = {
    averageRating: 4.2,
    reviewsCompleted: 234,
    reviewsPending: 13,
    goalCompletionRate: 87,
    topPerformers: [
      { name: 'Sarah Johnson', score: 4.8, department: 'Engineering' },
      { name: 'Mike Chen', score: 4.7, department: 'Product' },
      { name: 'Lisa Brown', score: 4.6, department: 'Design' },
    ]
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium">Performance Management</h1>
        <p className="text-muted-foreground">Track employee performance and development</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Average Rating</p>
                <p className="text-2xl font-medium">{mockPerformanceData.averageRating}/5.0</p>
              </div>
              <Star className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Reviews Completed</p>
                <p className="text-2xl font-medium">{mockPerformanceData.reviewsCompleted}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Reviews</p>
                <p className="text-2xl font-medium">{mockPerformanceData.reviewsPending}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Goal Completion</p>
                <p className="text-2xl font-medium">{mockPerformanceData.goalCompletionRate}%</p>
              </div>
              <Target className="w-8 h-8 text-primary" />
            </div>
            <Progress value={mockPerformanceData.goalCompletionRate} className="mt-3" />
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Top Performers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockPerformanceData.topPerformers.map((performer, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium">{performer.name}</p>
                    <p className="text-sm text-muted-foreground">{performer.department}</p>
                  </div>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">{performer.score}/5.0</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function EmployeeEngagement() {
  const mockEngagementData = {
    overallScore: 87,
    surveyResponses: 234,
    recognitionsGiven: 45,
    activePrograms: 8,
    recentRecognitions: [
      { giver: 'John Smith', receiver: 'Sarah Johnson', reason: 'Outstanding project delivery', type: 'Excellence' },
      { giver: 'Lisa Brown', receiver: 'Mike Chen', reason: 'Great teamwork on the new feature', type: 'Teamwork' },
      { giver: 'David Wilson', receiver: 'Emma Davis', reason: 'Innovative problem solving', type: 'Innovation' },
    ]
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium">Employee Engagement</h1>
        <p className="text-muted-foreground">Foster positive workplace culture and recognition</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Engagement Score</p>
                <p className="text-2xl font-medium">{mockEngagementData.overallScore}%</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
            <Progress value={mockEngagementData.overallScore} className="mt-3" />
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Survey Responses</p>
                <p className="text-2xl font-medium">{mockEngagementData.surveyResponses}</p>
              </div>
              <MessageSquare className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recognitions</p>
                <p className="text-2xl font-medium">{mockEngagementData.recognitionsGiven}</p>
              </div>
              <Award className="w-8 h-8 text-chart-1" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Programs</p>
                <p className="text-2xl font-medium">{mockEngagementData.activePrograms}</p>
              </div>
              <Gift className="w-8 h-8 text-chart-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Recent Recognitions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockEngagementData.recentRecognitions.map((recognition, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-border/50">
                <div>
                  <p className="font-medium">{recognition.giver} recognized {recognition.receiver}</p>
                  <p className="text-sm text-muted-foreground">{recognition.reason}</p>
                </div>
                <Badge variant="secondary">{recognition.type}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-medium">Settings</h1>
        <p className="text-muted-foreground">Configure your HR system preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Company Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Configure company-wide HR policies and settings</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>User Permissions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Manage user roles and access permissions</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Integrations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Connect with external systems and tools</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Configure notification preferences and alerts</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'employees':
        return <EmployeeManagement />;
      case 'attendance':
        return <AttendanceLeave />;
      case 'payroll':
        return <PayrollManagement />;
      case 'recruitment':
        return <RecruitmentManagement />;
      case 'performance':
        return <PerformanceManagement />;
      case 'engagement':
        return <EmployeeEngagement />;
      case 'ai-assistant':
        return <AIAssistant />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <DashboardLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
    >
      {renderContent()}
    </DashboardLayout>
  );
}