import { useState, useEffect, createContext, useContext } from "react";
import { useToast } from "@/components/ui/use-toast";

export interface DonationItem {
  _id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  donorName: string;
  imageUrl: string;
  postedDate: string;
  email: string;
  phone: string;
}

interface DonationsContextType {
  donations: DonationItem[];
  addDonation: (
    donation: Omit<DonationItem, "_id" | "postedDate">
  ) => Promise<void>;
  editDonation: (donation: DonationItem) => Promise<void>;
  deleteDonation: (id: string) => Promise<void>;
  loading: boolean;
}

const DonationsContext = createContext<DonationsContextType | undefined>(
  undefined
);

export function DonationsProvider({ children }: { children: React.ReactNode }) {
  const [donations, setDonations] = useState<DonationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // 👇 Fetch donations on mount
  useEffect(() => {
    const fetchDonations = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/donations");
        const data = await res.json();
        setDonations(data);
      } catch (err) {
        toast({ title: "Failed to load donations", description: err.message });
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, []);

  const addDonation = async (
    newDonation: Omit<DonationItem, "_id" | "postedDate">
  ) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
        },

        body: JSON.stringify(newDonation),
      });

      const data = await res.json();
      setDonations((prev) => [data, ...prev]);
      toast({
        title: "Donation added",
        description: "Your donation has been listed.",
      });
    } catch (err) {
      toast({ title: "Error adding donation", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  const editDonation = async (updatedDonation: DonationItem) => {
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:5000/api/donations/${updatedDonation._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedDonation),
        }
      );

      const data = await res.json();
      setDonations((prev) =>
        prev.map((d) => (d._id === updatedDonation._id ? data : d))
      );

      toast({
        title: "Donation updated",
        description: "Changes saved successfully.",
      });
    } catch (err) {
      toast({ title: "Update failed", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  const deleteDonation = async (id: string) => {
    setLoading(true);
    try {
      await fetch(`http://localhost:5000/api/donations/${id}`, {
        method: "DELETE",
      });
      setDonations((prev) => prev.filter((d) => d._id !== id));
      toast({ title: "Donation removed" });
    } catch (err) {
      toast({ title: "Error deleting donation", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DonationsContext.Provider
      value={{ donations, addDonation, editDonation, deleteDonation, loading }}
    >
      {children}
    </DonationsContext.Provider>
  );
}

export function useDonations() {
  const context = useContext(DonationsContext);
  if (!context) {
    throw new Error("useDonations must be used within a DonationsProvider");
  }
  return context;
}
