import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, LogOut, Home, AlertCircle, DollarSign, FileText } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const StudentDashboard = () => {
  const { user, signOut, isLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profile, setProfile] = useState<any>(null);
  const [roomAllocation, setRoomAllocation] = useState<any>(null);
  const [complaints, setComplaints] = useState<any[]>([]);
  const [fees, setFees] = useState<any[]>([]);
  const [isComplaintDialogOpen, setIsComplaintDialogOpen] = useState(false);
  const [complaintData, setComplaintData] = useState({
    title: "",
    description: "",
    priority: "medium",
    category: "",
  });

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/auth');
    }
  }, [user, isLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchStudentData();
    }
  }, [user]);

  const fetchStudentData = async () => {
    if (!user) return;

    // Fetch profile
    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    setProfile(profileData);

    // Fetch room allocation
    const { data: allocationData } = await supabase
      .from('room_allocations')
      .select('*, rooms(*)')
      .eq('student_id', user.id)
      .eq('is_active', true)
      .single();
    setRoomAllocation(allocationData);

    // Fetch complaints
    const { data: complaintsData } = await supabase
      .from('complaints')
      .select('*')
      .eq('student_id', user.id)
      .order('created_at', { ascending: false });
    setComplaints(complaintsData || []);

    // Fetch fees
    const { data: feesData } = await supabase
      .from('fees')
      .select('*')
      .eq('student_id', user.id)
      .order('due_date', { ascending: true });
    setFees(feesData || []);
  };

  const handleSubmitComplaint = async () => {
    if (!user) return;

    const { error } = await supabase
      .from('complaints')
      .insert({
        student_id: user.id,
        ...complaintData,
      });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to submit complaint",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "Complaint submitted successfully",
      });
      setIsComplaintDialogOpen(false);
      setComplaintData({
        title: "",
        description: "",
        priority: "medium",
        category: "",
      });
      fetchStudentData();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'in_progress': return 'text-blue-600 bg-blue-100';
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">HostelHub</h1>
                <p className="text-sm text-muted-foreground">Student Portal</p>
              </div>
            </div>
            <Button variant="outline" onClick={signOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Welcome, {profile?.full_name}!</h2>
          <p className="text-muted-foreground">Roll Number: {profile?.roll_number} | Department: {profile?.department}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
          {/* Room Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="w-5 h-5" />
                Room Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {roomAllocation ? (
                <div className="space-y-2">
                  <p><strong>Room:</strong> {roomAllocation.rooms.room_number}</p>
                  <p><strong>Block:</strong> {roomAllocation.rooms.hostel_block || 'N/A'}</p>
                  <p><strong>Floor:</strong> {roomAllocation.rooms.floor_number || 'N/A'}</p>
                  <p><strong>Capacity:</strong> {roomAllocation.rooms.capacity}</p>
                </div>
              ) : (
                <p className="text-muted-foreground">No room allocated</p>
              )}
            </CardContent>
          </Card>

          {/* Complaints Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Complaints
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p>Total: {complaints.length}</p>
                <p>Pending: {complaints.filter(c => c.status === 'pending').length}</p>
                <p>Resolved: {complaints.filter(c => c.status === 'resolved').length}</p>
                <Dialog open={isComplaintDialogOpen} onOpenChange={setIsComplaintDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full mt-2">File Complaint</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>File a Complaint</DialogTitle>
                      <DialogDescription>Submit your complaint and we'll address it as soon as possible.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="title">Title</Label>
                        <Input
                          id="title"
                          value={complaintData.title}
                          onChange={(e) => setComplaintData({ ...complaintData, title: e.target.value })}
                          placeholder="Brief description"
                        />
                      </div>
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <Input
                          id="category"
                          value={complaintData.category}
                          onChange={(e) => setComplaintData({ ...complaintData, category: e.target.value })}
                          placeholder="e.g., Maintenance, Food, Security"
                        />
                      </div>
                      <div>
                        <Label htmlFor="priority">Priority</Label>
                        <Select value={complaintData.priority} onValueChange={(value) => setComplaintData({ ...complaintData, priority: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="urgent">Urgent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          value={complaintData.description}
                          onChange={(e) => setComplaintData({ ...complaintData, description: e.target.value })}
                          placeholder="Detailed description of your complaint"
                          rows={4}
                        />
                      </div>
                      <Button onClick={handleSubmitComplaint} className="w-full">Submit Complaint</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

          {/* Fees Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Fees Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p>Unpaid: {fees.filter(f => f.status === 'unpaid').length}</p>
                <p>Paid: {fees.filter(f => f.status === 'paid').length}</p>
                <p>Overdue: {fees.filter(f => f.status === 'overdue').length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Complaints List */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>My Complaints</CardTitle>
            <CardDescription>Track your submitted complaints</CardDescription>
          </CardHeader>
          <CardContent>
            {complaints.length > 0 ? (
              <div className="space-y-3">
                {complaints.map((complaint) => (
                  <div key={complaint.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold">{complaint.title}</h4>
                      <span className={`px-2 py-1 rounded text-xs ${getStatusColor(complaint.status)}`}>
                        {complaint.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{complaint.description}</p>
                    <div className="text-xs text-muted-foreground">
                      <span>Priority: {complaint.priority}</span> • 
                      <span> Category: {complaint.category || 'General'}</span> • 
                      <span> {new Date(complaint.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">No complaints filed yet</p>
            )}
          </CardContent>
        </Card>

        {/* Fees List */}
        <Card>
          <CardHeader>
            <CardTitle>Fee Records</CardTitle>
            <CardDescription>View your hostel fee payments</CardDescription>
          </CardHeader>
          <CardContent>
            {fees.length > 0 ? (
              <div className="space-y-3">
                {fees.map((fee) => (
                  <div key={fee.id} className="p-4 border rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-semibold">${fee.amount}</p>
                      <p className="text-sm text-muted-foreground">
                        {fee.semester} {fee.academic_year}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Due: {new Date(fee.due_date).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded text-sm ${
                      fee.status === 'paid' ? 'bg-green-100 text-green-700' :
                      fee.status === 'overdue' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {fee.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">No fee records found</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default StudentDashboard;
