import {
  ImageBackground,
  StyleSheet,
  StatusBar,
  Dimensions,
  View,
} from 'react-native';

import { Stack } from '@onekeyhq/components';

import HomeSelector from '../components/HomeSelector';
import { HomeTokenListProviderMirror } from '../components/HomeTokenListProvider/HomeTokenListProviderMirror';
import { WalletActions } from '../components/WalletActions';

import { HomeOverviewContainer } from './HomeOverviewContainer';
import { LinearGradient } from '@onekeyhq/components';

const image = require('./assets/img/headerbgImage.png');

const { width, height } = Dimensions.get('screen');

function HomeHeaderContainer() {
  return (
    <LinearGradient
      colors={['#2931E0', '#9927CE']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
    >
      {/* 沉浸式状态栏 */}
      <HomeTokenListProviderMirror>
        <Stack testID="Wallet-Tab-Header" p="$5" bg="" style={{ height }}>
          <HomeSelector mb="$2" />
          <Stack
            $gtLg={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <HomeOverviewContainer />
            <WalletActions pt="$5" />
          </Stack>
        </Stack>
      </HomeTokenListProviderMirror>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  image: {
    justifyContent: 'center',
  },
});

export { HomeHeaderContainer };
