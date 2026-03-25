import { call, put, takeEvery } from 'redux-saga/effects';
import { nftApi } from '@/api/nftApi';
import {
  fetchListRequest,
  fetchListSuccess,
  fetchListFailure,
  fetchDetailRequest,
  fetchDetailSuccess,
  fetchDetailFailure,
} from '@/store/slices/nftSlice';
import type { NFTItem } from '@/store/types/nft';

function* fetchListSaga(): Generator<unknown, void, { data: NFTItem[] }> {
  try {
    const response = (yield call(nftApi.getList)) as { data: NFTItem[] };
    yield put(fetchListSuccess(response));
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch NFT list';
    yield put(fetchListFailure(message));
  }
}

function* fetchDetailSaga(action: {
  type: string;
  payload: string;
}): Generator<unknown, void, NFTItem> {
  try {
    const response = (yield call(nftApi.getDetail, action.payload)) as NFTItem;
    yield put(fetchDetailSuccess(response));
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch NFT detail';
    yield put(fetchDetailFailure(message));
  }
}

export function* nftSaga() {
  yield takeEvery(fetchListRequest.type, fetchListSaga);
  yield takeEvery(fetchDetailRequest.type, fetchDetailSaga);
}
