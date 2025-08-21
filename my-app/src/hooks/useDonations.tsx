
import { useState, useEffect, createContext, useContext } from 'react';
import { useToast } from '@/components/ui/use-toast';

export interface DonationItem {
  id: string;
  type: string;
  category: string;
  description: string;
  location: string;
  donorName: string;
  imageUrl: string;
  postedDate: string;
  email : string;
  phone: string;
}

// Sample initial data
const initialDonations: DonationItem[] = [
 
];

interface DonationsContextType {
  donations: DonationItem[];
  addDonation: (donation: Omit<DonationItem, 'id' | 'postedDate'>) => void;
  editDonation: (donation: DonationItem) => void;
  deleteDonation: (id: string) => void;
  loading: boolean;
}

const DonationsContext = createContext<DonationsContextType | undefined>(undefined);

export function DonationsProvider({ children }: { children: React.ReactNode }) {
  const [donations, setDonations] = useState<DonationItem[]>(() => {
    const savedDonations = localStorage.getItem('donations');
    return savedDonations ? JSON.parse(savedDonations) : initialDonations;
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    localStorage.setItem('donations', JSON.stringify(donations));
  }, [donations]);

const addDonation = async (newDonation: Omit<DonationItem, 'id' | 'postedDate'>) => {
  setLoading(true);
  try {
    const response = await fetch('http://localhost:5000/api/donations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newDonation),
    });

    if (!response.ok) {
      throw new Error('Failed to add donation');
    }

    const savedDonation = await response.json();
    setDonations(prev => [savedDonation, ...prev]);
    toast({
      title: "Donation added successfully",
      description: "Your donation has been added to the listings",
    });
  } catch (error) {
    console.error(error);
    toast({
      title: "Error",
      description: error.message,
    });
  } finally {
    setLoading(false);
  }
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const donation: DonationItem = {
        ...newDonation,
        id: `${Date.now()}`,
        postedDate: 'Just now'
      };
      
      setDonations(prev => [donation, ...prev]);
      setLoading(false);
      
      toast({
        title: "Donation added successfully",
        description: "Your donation has been added to the listings",
      });
    }, 1000);
  };

  const editDonation = (updatedDonation: DonationItem) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setDonations(prev => 
        prev.map(donation => 
          donation.id === updatedDonation.id ? updatedDonation : donation
        )
      );
      setLoading(false);
      
      toast({
        title: "Donation updated successfully",
        description: "Your donation has been updated",
      });
    }, 1000);
  };

  const deleteDonation = (id: string) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setDonations(prev => prev.filter(donation => donation.id !== id));
      setLoading(false);
    }, 500);
  };

  return (
    <DonationsContext.Provider value={{ donations, addDonation, editDonation, deleteDonation, loading }}>
      {children}
    </DonationsContext.Provider>
  );
}

export function useDonations() {
  const context = useContext(DonationsContext);
  if (context === undefined) {
    return {
      donations: initialDonations,
      addDonation: () => console.warn('DonationsProvider not found'),
      editDonation: () => console.warn('DonationsProvider not found'),
      deleteDonation: () => console.warn('DonationsProvider not found'),
      loading: false
    };
  }
  return context;
}
