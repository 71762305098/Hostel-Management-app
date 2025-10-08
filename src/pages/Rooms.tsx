import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, Plus, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Room {
  id: string;
  room_number: string;
  hostel_block: string;
  floor_number: number;
  capacity: number;
  current_occupancy: number;
}

const Rooms = () => {
  const { role } = useAuth();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const { data, error } = await supabase
        .from("rooms")
        .select("*")
        .order("hostel_block")
        .order("floor_number")
        .order("room_number");

      if (error) throw error;
      setRooms(data || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to fetch rooms",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getRoomStatus = (room: Room) => {
    if (room.current_occupancy === 0) return { label: "Vacant", variant: "default" as const };
    if (room.current_occupancy >= room.capacity) return { label: "Full", variant: "destructive" as const };
    return { label: "Partially Occupied", variant: "secondary" as const };
  };

  const groupedRooms = rooms.reduce((acc, room) => {
    const block = room.hostel_block || "Unassigned";
    if (!acc[block]) acc[block] = [];
    acc[block].push(room);
    return acc;
  }, {} as Record<string, Room[]>);

  if (loading) {
    return <div className="p-8">Loading rooms...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Room Management</h1>
          <p className="text-muted-foreground">View and manage hostel rooms</p>
        </div>
        {(role === "admin" || role === "staff") && (
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Room
          </Button>
        )}
      </div>

      <div className="grid gap-4">
        {Object.entries(groupedRooms).map(([block, blockRooms]) => (
          <Card key={block}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="w-5 h-5" />
                Block {block}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {blockRooms.map((room) => {
                  const status = getRoomStatus(room);
                  return (
                    <Card key={room.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">Room {room.room_number}</h3>
                            <p className="text-sm text-muted-foreground">Floor {room.floor_number}</p>
                          </div>
                          <Badge variant={status.variant}>{status.label}</Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4" />
                          <span>{room.current_occupancy}/{room.capacity}</span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Rooms;
