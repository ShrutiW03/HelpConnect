import { useState, useEffect, createContext, useContext } from "react";
import { useToast } from "@/components/ui/use-toast";
import { useAuth } from "@/hooks/useAuth"; // Assumes you're using useAuth hook with token

export interface RequestItem {
  _id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  requesterName: string;
  urgency: "low" | "medium" | "high";
  postedDate: string;
}

interface RequestsContextType {
  requests: RequestItem[];
  addRequest: (
    request: Omit<RequestItem, "_id" | "postedDate">
  ) => Promise<void>;
  editRequest: (request: RequestItem) => Promise<void>;
  deleteRequest: (id: string) => Promise<void>;
  loading: boolean;
}

const RequestsContext = createContext<RequestsContextType | undefined>(
  undefined
);

export function RequestsProvider({ children }: { children: React.ReactNode }) {
  const [requests, setRequests] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/requests");
        const data = await res.json();
        setRequests(data);
      } catch (err) {
        toast({ title: "Error", description: "Failed to fetch requests" });
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const addRequest = async (
    newRequest: Omit<RequestItem, "_id" | "postedDate">
  ) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
        },
        body: JSON.stringify(newRequest),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add request");

      setRequests((prev) => [data, ...prev]);
      toast({
        title: "Request added successfully",
        description: "Your help request has been posted",
      });
    } catch (err: any) {
      toast({ title: "Error", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  const editRequest = async (updatedRequest: RequestItem) => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:5000/api/requests/${updatedRequest._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
          },
          body: JSON.stringify(updatedRequest),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update request");

      setRequests((prev) =>
        prev.map((request) => (request._id === data._id ? data : request))
      );

      toast({
        title: "Request updated successfully",
        description: "Your help request has been updated",
      });
    } catch (err: any) {
      toast({ title: "Error", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  const deleteRequest = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/requests/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete request");

      setRequests((prev) => prev.filter((request) => request._id !== id));
      toast({ title: "Request deleted" });
    } catch (err: any) {
      toast({ title: "Error", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <RequestsContext.Provider
      value={{ requests, addRequest, editRequest, deleteRequest, loading }}
    >
      {children}
    </RequestsContext.Provider>
  );
}

export function useRequests() {
  const context = useContext(RequestsContext);
  if (context === undefined) {
    throw new Error("useRequests must be used within a RequestsProvider");
  }
  return context;
}
