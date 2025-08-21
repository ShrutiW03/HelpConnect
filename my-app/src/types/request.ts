export interface Request {
    _id?: string;
    type: string;
    title: string;
    category: string;
    description?: string;
    location?: string;
    requesterName?: string;
    urgency?:string;
  }
  
  export interface RequestResponse {
    requests: Request[];
    totalPages: number;
    currentPage: number;
  }
 