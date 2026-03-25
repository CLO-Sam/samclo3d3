/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 32px;
  border-bottom: 1px solid #27272a;
  background: #0d0d0d;
`;

const SearchInput = styled.input`
  padding: 12px 20px;
  width: 320px;
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 8px;
  color: #fff;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;

  &::placeholder {
    color: #71717a;
  }
  &:focus {
    border-color: #6366f1;
  }
`;

const GridToggle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: #e4e4e7;
  border-radius: 9999px;
  padding: 4px;
  position: relative;
`;

const GridToggleThumb = styled.span<{ activeIndex: number }>`
  position: absolute;
  left: 4px;
  top: 4px;
  width: 40px;
  height: 40px;
  background: #fff;
  border-radius: 9999px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease;
  transform: translateX(${(props) => props.activeIndex * (40 + 8)}px);
  pointer-events: none;
`;

const GridToggleButton = styled.button<{ active?: boolean }>`
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: 9999px;
  cursor: pointer;
  position: relative;
  z-index: 1;
  transition: color 0.2s;

  color: ${(props) => (props.active ? '#27272a' : '#71717a')};
`;

interface HeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  gridColumns: number;
  onGridChange: (columns: number) => void;
}

export function Header({
  searchValue,
  onSearchChange,
  gridColumns,
  onGridChange,
}: HeaderProps) {
  const isLeftActive = gridColumns === 3;
  const activeIndex = isLeftActive ? 0 : 1;

  return (
    <HeaderContainer>
      <SearchInput
        type="text"
        placeholder="Search"
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <GridToggle>
        <GridToggleThumb activeIndex={activeIndex} />
        <GridToggleButton
          active={isLeftActive}
          onClick={() => onGridChange(3)}
          aria-label="3 column grid (large view)"
        >
          <Grid2x2Icon />
        </GridToggleButton>
        <GridToggleButton
          active={!isLeftActive}
          onClick={() => onGridChange(4)}
          aria-label="4 column grid (compact view)"
        >
          <Grid3x3Icon />
        </GridToggleButton>
      </GridToggle>
    </HeaderContainer>
  );
}

function Grid2x2Icon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ display: 'block' }}
    >
      <rect x="4" y="4" width="6" height="6" rx="1.5" />
      <rect x="14" y="4" width="6" height="6" rx="1.5" />
      <rect x="4" y="14" width="6" height="6" rx="1.5" />
      <rect x="14" y="14" width="6" height="6" rx="1.5" />
    </svg>
  );
}

function Grid3x3Icon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ display: 'block' }}
    >
      <circle cx="5" cy="5" r="2.5" />
      <circle cx="12" cy="5" r="2.5" />
      <circle cx="19" cy="5" r="2.5" />
      <circle cx="5" cy="12" r="2.5" />
      <circle cx="12" cy="12" r="2.5" />
      <circle cx="19" cy="12" r="2.5" />
      <circle cx="5" cy="19" r="2.5" />
      <circle cx="12" cy="19" r="2.5" />
      <circle cx="19" cy="19" r="2.5" />
    </svg>
  );
}
