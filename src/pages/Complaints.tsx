import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { formatDistanceToNow } from "date-fns";

interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string | null;
  priority: string;
  status: string;
  created_at: string;
  student_id: string;
  student_profile?: {
    full_name: string;
    roll_number: string | null;
  } | null;
}

const Complaints = () => {
  const { role } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const { data, error } = await supabase
        .from("complaints")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      // Fetch student profiles separately
      if (data && data.length > 0) {
        const studentIds = [...new Set(data.map(c => c.student_id))];
        const { data: profiles } = await supabase
          .from("profiles")
          .select("id, full_name, roll_number")
          .in("id", studentIds);

        const profileMap = new Map(profiles?.map(p => [p.id, p]) || []);
        const complaintsWithProfiles = data.map(complaint => ({
          ...complaint,
          student_profile: profileMap.get(complaint.student_id) || null,
        }));
        setComplaints(complaintsWithProfiles);
      } else {
        setComplaints([]);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch complaints",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      pending: "secondary",
      "in-progress": "default",
      resolved: "default",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      low: "secondary",
      medium: "default",
      high: "destructive",
    };
    return <Badge variant={variants[priority] || "default"}>{priority}</Badge>;
  };

  if (loading) {
    return <div className="p-8">Loading complaints...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Complaints Management</h1>
          <p className="text-muted-foreground">View and manage student complaints</p>
        </div>
      </div>

      <div className="space-y-4">
        {complaints.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No complaints found</p>
            </CardContent>
          </Card>
        ) : (
          complaints.map((complaint) => (
            <Card key={complaint.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      {complaint.title}
                    </CardTitle>
                    <div className="flex items-center gap-2 flex-wrap">
                      {getStatusBadge(complaint.status)}
                      {getPriorityBadge(complaint.priority)}
                      {complaint.category && (
                        <Badge variant="outline">{complaint.category}</Badge>
                      )}
                    </div>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    <p>{complaint.student_profile?.full_name}</p>
                    <p>{complaint.student_profile?.roll_number}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-4">{complaint.description}</p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{formatDistanceToNow(new Date(complaint.created_at), { addSuffix: true })}</span>
                  {(role === "admin" || role === "staff") && (
                    <Button variant="outline" size="sm">
                      Update Status
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Complaints;
