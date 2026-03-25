export interface NFTItem {
  closetId: string;
  image: string;
  name: string;
  description: string;
}

export interface NFTListResponse {
  data: NFTItem[];
  total: number;
}
