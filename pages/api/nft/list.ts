import type { NextApiRequest, NextApiResponse } from 'next';
import { mockNFTList } from '@/api/mock/nftMockData';

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponse
): void {
  res.status(200).json({
    data: mockNFTList,
    total: mockNFTList.length,
  });
}
