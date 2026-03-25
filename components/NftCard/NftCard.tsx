/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { useRouter } from 'next/router';
import type { NFTItem } from '@/store/types/nft';

const CardWrapper = styled.div`
  position: relative;
  background: #151515;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.4);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;

  ${CardWrapper}:hover & {
    transform: scale(1.05);
  }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;

  ${CardWrapper}:hover & {
    opacity: 1;
  }
`;

const BuyButton = styled.button`
  padding: 12px 24px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;

  &:hover {
    transform: scale(1.05);
    opacity: 0.9;
  }
`;

const Content = styled.div`
  padding: 16px;
`;

const Name = styled.h3`
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #f4f4f5;
`;

const Description = styled.p`
  font-size: 13px;
  color: #a1a1aa;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

interface NftCardProps {
  item: NFTItem;
}

export function NftCard({ item }: NftCardProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    router.push(`/nft/${item.closetId}`);
  };

  return (
    <CardWrapper onClick={handleClick}>
      <ImageContainer>
        <Image src={item.image} alt={item.name} />
        <Overlay>
          <BuyButton
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/nft/${item.closetId}`);
            }}
          >
            Buy Now
          </BuyButton>
        </Overlay>
      </ImageContainer>
      <Content>
        <Name>{item.name}</Name>
        <Description>{item.description}</Description>
      </Content>
    </CardWrapper>
  );
}
