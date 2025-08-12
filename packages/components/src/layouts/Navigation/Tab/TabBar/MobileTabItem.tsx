import { type GetProps } from 'tamagui';

import {
  Icon,
  SizableText,
  YStack,
  Image,
  Stack,
} from '@onekeyhq/components/src/primitives';
import type { IKeyOfIcons } from '@onekeyhq/components/src/primitives';

import type { Animated, StyleProp, ViewStyle } from 'react-native';

interface IMobileTabItemProps {
  icon?: IKeyOfIcons;
  imageSource?: string;
  label?: string;
  selected?: boolean;
  tabBarStyle?: Animated.WithAnimatedValue<StyleProp<ViewStyle>>;
}

export function MobileTabItem(
  props: IMobileTabItemProps & GetProps<typeof YStack>,
) {
  const { icon, imageSource, label, selected, tabBarStyle, index, ...rest } =
    props;
  return (
    <YStack alignItems="center" py="$1.5" userSelect="none" {...rest}>
      {index === 2 ? (
        <Stack mt={-30}>
          <Image source={imageSource} w={55} h={55} />
        </Stack>
      ) : (
        <Stack>
          <Image source={imageSource} w={20} h={20} />
        </Stack>
      )}
      {label ? (
        <SizableText
          numberOfLines={1}
          mt={imageSource ? '$1' : '$0.5'}
          size="$headingXxs"
          color={selected ? '$text' : '$textSubdued'}
        >
          {label}
        </SizableText>
      ) : null}
    </YStack>
  );
}
