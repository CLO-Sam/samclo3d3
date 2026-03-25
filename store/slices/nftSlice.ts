import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NFTItem } from '@/store/types/nft';

interface NFTState {
  list: NFTItem[];
  detail: NFTItem | null;
  loading: boolean;
  detailLoading: boolean;
  error: string | null;
}

const initialState: NFTState = {
  list: [],
  detail: null,
  loading: false,
  detailLoading: false,
  error: null,
};

const nftSlice = createSlice({
  name: 'nft',
  initialState,
  reducers: {
    fetchListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchListSuccess: (state, action: PayloadAction<{ data: NFTItem[] }>) => {
      state.loading = false;
      state.list = action.payload.data;
      state.error = null;
    },
    fetchListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchDetailRequest: (state, _action: PayloadAction<string>) => {
      state.detailLoading = true;
      state.error = null;
    },
    fetchDetailSuccess: (state, action: PayloadAction<NFTItem>) => {
      state.detailLoading = false;
      state.detail = action.payload;
      state.error = null;
    },
    fetchDetailFailure: (state, action: PayloadAction<string>) => {
      state.detailLoading = false;
      state.error = action.payload;
    },
    clearDetail: (state) => {
      state.detail = null;
    },
  },
});

export const {
  fetchListRequest,
  fetchListSuccess,
  fetchListFailure,
  fetchDetailRequest,
  fetchDetailSuccess,
  fetchDetailFailure,
  clearDetail,
} = nftSlice.actions;

export default nftSlice.reducer;
