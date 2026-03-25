/** @jsxImportSource @emotion/react */
import { keyframes, css } from '@emotion/react';
import styled from '@emotion/styled';

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

const SkeletonBase = styled.div<{ width?: string; height?: string }>`
  background: linear-gradient(
    90deg,
    #1a1a1a 0%,
    #2a2a2a 50%,
    #1a1a1a 100%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s ease-in-out infinite;
  border-radius: 8px;
  width: ${(props) => props.width || '100%'};
  height: ${(props) => props.height || '20px'};
`;

export const Skeleton = SkeletonBase;

export const SkeletonCard = () => (
  <div
    css={css`
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: #151515;
      border-radius: 12px;
      overflow: hidden;
      padding: 12px;
    `}
  >
    <Skeleton width="100%" height="200px" />
    <Skeleton width="80%" height="20px" />
    <Skeleton width="60%" height="16px" />
  </div>
);

export const SkeletonDetail = () => (
  <div
    css={css`
      display: flex;
      flex-direction: column;
      gap: 24px;
      max-width: 800px;
      margin: 0 auto;
    `}
  >
    <Skeleton width="100%" height="400px" />
    <Skeleton width="60%" height="32px" />
    <Skeleton width="100%" height="100px" />
  </div>
);
