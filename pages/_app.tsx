import type { AppProps } from 'next/app';
import { Provider } from 'react-redux';
import { wrapper } from '@/store/withStore';
import { Global, css } from '@emotion/react';

const globalStyles = css`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, sans-serif;
    background-color: #0d0d0d;
    color: #fff;
    min-height: 100vh;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
`;

function App({ Component, ...rest }: AppProps) {
  const { store, props } = wrapper.useWrappedStore(rest);

  return (
    <Provider store={store}>
      <Global styles={globalStyles} />
      <Component {...props.pageProps} />
    </Provider>
  );
}

export default App;
