import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, LogOut, Users, Home, AlertCircle, DollarSign } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const AdminDashboard = () => {
  const { user, role, signOut, isLoading } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalRooms: 0,
    occupiedRooms: 0,
    pendingComplaints: 0,
    unpaidFees: 0,
  });

  useEffect(() => {
    if (!isLoading && (!user || role !== 'admin')) {
      navigate('/auth');
    }
  }, [user, role, isLoading, navigate]);

  useEffect(() => {
    if (user && role === 'admin') {
      fetchStats();
    }
  }, [user, role]);

  const fetchStats = async () => {
    const { count: studentsCount } = await supabase
      .from('user_roles')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'student');

    const { count: roomsCount } = await supabase
      .from('rooms')
      .select('*', { count: 'exact', head: true });

    const { data: occupiedRoomsData } = await supabase
      .from('room_allocations')
      .select('room_id')
      .eq('is_active', true);

    const { count: complaintsCount } = await supabase
      .from('complaints')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending');

    const { count: feesCount } = await supabase
      .from('fees')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'unpaid');

    setStats({
      totalStudents: studentsCount || 0,
      totalRooms: roomsCount || 0,
      occupiedRooms: new Set(occupiedRoomsData?.map(r => r.room_id)).size,
      pendingComplaints: complaintsCount || 0,
      unpaidFees: feesCount || 0,
    });
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">HostelHub</h1>
                <p className="text-sm text-muted-foreground">Admin Dashboard</p>
              </div>
            </div>
            <Button variant="outline" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Admin Overview</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Students
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.totalStudents}</p>
              <p className="text-sm text-muted-foreground">Total registered students</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="w-5 h-5" />
                Rooms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.occupiedRooms}/{stats.totalRooms}</p>
              <p className="text-sm text-muted-foreground">Occupied rooms</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Complaints
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.pendingComplaints}</p>
              <p className="text-sm text-muted-foreground">Pending resolution</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Unpaid Fees
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{stats.unpaidFees}</p>
              <p className="text-sm text-muted-foreground">Outstanding payments</p>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage hostel operations</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button className="w-full" variant="outline">
              Manage Rooms
            </Button>
            <Button className="w-full" variant="outline">
              View Complaints
            </Button>
            <Button className="w-full" variant="outline">
              Fee Management
            </Button>
            <Button className="w-full" variant="outline">
              User Management
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AdminDashboard;
