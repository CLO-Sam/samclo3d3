import { NFTItem } from '@/store/types/nft';

const baseNFTs: Array<{ name: string; description: string }> = [
  { name: 'Cosmic Dragon', description: 'A legendary dragon forged in the cosmic flames. Rare collectible from the Genesis collection.' },
  { name: 'Neon Samurai', description: 'Cyberpunk-inspired samurai warrior. Part of the Neon Dreams collection.' },
  { name: 'Pixel Princess', description: 'Retro 8-bit style character. Nostalgic vibes from the Pixel Era.' },
  { name: 'Ocean Guardian', description: 'Mystical guardian of the deep sea. From the Aqua Legends series.' },
  { name: 'Phoenix Rising', description: 'Rebirth in flames. One of the most sought-after pieces in the collection.' },
  { name: 'Lunar Wolf', description: 'Mysterious wolf blessed by the moon. Night Hunter collection.' },
  { name: 'Cyber Cat', description: 'Futuristic feline with augmented reality enhancements.' },
  { name: 'Golden Tiger', description: 'Majestic golden tiger symbolizing wealth and power.' },
  { name: 'Astronaut Panda', description: 'Space-exploring panda. Limited edition from the Galaxy Zoo.' },
  { name: 'Crystal Unicorn', description: 'Magical unicorn with crystalline mane. Fantasy Kingdom collection.' },
  { name: 'Storm Rider', description: 'Thunder-wielding hero. Sky Warriors collection.' },
  { name: 'Shadow Fox', description: 'Elusive creature of the midnight forest. Dark Legends series.' },
  { name: 'Solar Phoenix', description: 'Sun-blessed bird of fire. Celestial Beasts collection.' },
  { name: 'Ice Queen', description: 'Frozen elegance from the winter realm. Frost Collection.' },
  { name: 'Electric Hawk', description: 'Lightning-fast avian warrior. Storm Chasers NFT.' },
];

/**
 * Mock NFT 데이터 (100개)
 * 추후 실제 API로 교체 시 이 파일의 데이터 소스만 변경하면 됩니다.
 */
export const mockNFTList: NFTItem[] = Array.from({ length: 100 }, (_, i) => {
  const base = baseNFTs[i % baseNFTs.length];
  return {
    closetId: String(i + 1),
    image: `https://picsum.photos/seed/nft${i + 1}/400/400`,
    name: `${base.name} #${Math.floor(i / baseNFTs.length) + 1}`,
    description: base.description,
  };
});
