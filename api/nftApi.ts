import axios from 'axios';
import { API_BASE_URL } from './config';
import { NFTItem } from '@/store/types/nft';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const nftApi = {
  getList: async (): Promise<{ data: NFTItem[]; total: number }> => {
    const response = await api.get<{ data: NFTItem[]; total: number }>(
      '/nft/list'
    );
    return response.data;
  },

  getDetail: async (closetId: string): Promise<NFTItem> => {
    const response = await api.get<NFTItem>(`/nft/${closetId}`);
    return response.data;
  },
};
