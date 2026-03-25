/** @jsxImportSource @emotion/react */
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import styled from '@emotion/styled';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchDetailRequest, clearDetail } from '@/store/slices/nftSlice';
import { SkeletonDetail } from '@/components/Skeleton';

const PageContainer = styled.div`
  min-height: 100vh;
  padding: 32px;
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  margin-bottom: 24px;
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #27272a;
  }
`;

const Content = styled.div`
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Image = styled.img`
  width: 100%;
  max-height: 500px;
  object-fit: cover;
  border-radius: 12px;
  background: #151515;
`;

const Name = styled.h1`
  font-size: 32px;
  font-weight: 700;
  color: #f4f4f5;
  line-height: 1.3;
`;

const Description = styled.p`
  font-size: 16px;
  color: #a1a1aa;
  line-height: 1.7;
`;

const ErrorMessage = styled.p`
  color: #ef4444;
  font-size: 16px;
  text-align: center;
  padding: 48px;
`;

export default function NftDetailPage() {
  const router = useRouter();
  const { closetId } = router.query;
  const dispatch = useAppDispatch();
  const { detail, detailLoading, error } = useAppSelector((state) => state.nft);

  useEffect(() => {
    if (typeof closetId === 'string') {
      dispatch(fetchDetailRequest(closetId));
    }
    return () => {
      dispatch(clearDetail());
    };
  }, [closetId, dispatch]);

  if (detailLoading) {
    return (
      <PageContainer>
        <BackButton onClick={() => router.push('/')}>← Back to List</BackButton>
        <Content>
          <SkeletonDetail />
        </Content>
      </PageContainer>
    );
  }

  if (error || !detail) {
    return (
      <PageContainer>
        <BackButton onClick={() => router.push('/')}>← Back to List</BackButton>
        <ErrorMessage>{error || 'NFT not found'}</ErrorMessage>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <BackButton onClick={() => router.push('/')}>← Back to List</BackButton>
      <Content>
        <Image src={detail.image} alt={detail.name} />
        <Name>{detail.name}</Name>
        <Description>{detail.description}</Description>
      </Content>
    </PageContainer>
  );
}
