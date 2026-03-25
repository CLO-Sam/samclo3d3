import type { NextApiRequest, NextApiResponse } from 'next';
import { mockNFTList } from '@/api/mock/nftMockData';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
): void {
  const { closetId } = req.query;

  if (typeof closetId !== 'string') {
    res.status(400).json({ error: 'Invalid closetId' });
    return;
  }

  const nft = mockNFTList.find((item) => item.closetId === closetId);

  if (!nft) {
    res.status(404).json({ error: 'NFT not found' });
    return;
  }

  res.status(200).json(nft);
}
