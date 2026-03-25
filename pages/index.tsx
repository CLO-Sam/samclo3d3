/** @jsxImportSource @emotion/react */
import { useEffect, useMemo, useState } from 'react';
import styled from '@emotion/styled';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchListRequest } from '@/store/slices/nftSlice';
import { Header } from '@/components/Header';
import { NftCard } from '@/components/NftCard';
import { SkeletonCard } from '@/components/Skeleton';

const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Content = styled.main`
  flex: 1;
  padding: 32px;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
`;

const Grid = styled.div<{ columns: number }>`
  display: grid;
  grid-template-columns: repeat(${(props) => props.columns}, 1fr);
  gap: 24px;
`;

const EmptyState = styled.p`
  grid-column: 1 / -1;
  text-align: center;
  color: #71717a;
  font-size: 16px;
  padding: 48px 0;
`;

export default function HomePage() {
  const dispatch = useAppDispatch();
  const { list, loading } = useAppSelector((state) => state.nft);
  const [searchValue, setSearchValue] = useState('');
  const [gridColumns, setGridColumns] = useState(4);

  useEffect(() => {
    dispatch(fetchListRequest());
  }, [dispatch]);

  const filteredList = useMemo(() => {
    if (!searchValue.trim()) return list;
    const search = searchValue.toLowerCase();
    return list.filter(
      (item) =>
        item.name.toLowerCase().includes(search) ||
        item.description.toLowerCase().includes(search)
    );
  }, [list, searchValue]);

  return (
    <PageContainer>
      <Header
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        gridColumns={gridColumns}
        onGridChange={setGridColumns}
      />
      <Content>
        {loading ? (
          <Grid columns={gridColumns}>
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </Grid>
        ) : (
          <Grid columns={gridColumns}>
            {filteredList.length > 0 ? (
              filteredList.map((item) => (
                <NftCard key={item.closetId} item={item} />
              ))
            ) : (
              <EmptyState>No NFTs found. Try a different search term.</EmptyState>
            )}
          </Grid>
        )}
      </Content>
    </PageContainer>
  );
}
