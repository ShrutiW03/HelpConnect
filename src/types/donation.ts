export interface Donation {
  _id?: string;
  type: string;
  title: string;
  category: string;
  description?: string;
  location: string;
  donorName?: string;
  contact?: string;
  imageUrl?: string;
  createdAt?: Date;
  email?: string;
  phone?: number;
}

export interface DonationResponse {
  donations: Donation[];
  totalPages: number;
  currentPage: number;
}
