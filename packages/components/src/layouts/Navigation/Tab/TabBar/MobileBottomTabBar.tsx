import { useMemo } from 'react';

import { CommonActions } from '@react-navigation/native';
import { StyleSheet, Dimensions } from 'react-native';

import { useSafeAreaInsets } from '@onekeyhq/components/src/hooks';
import { Stack } from '@onekeyhq/components/src/primitives';
import type { IKeyOfIcons } from '@onekeyhq/components/src/primitives';

import { MobileTabItem } from './MobileTabItem';

import type { BottomTabBarProps } from '@react-navigation/bottom-tabs/src/types';
import type { Animated, StyleProp, ViewStyle } from 'react-native';
import { Svg, Path, Defs, Filter, FeDropShadow } from 'react-native-svg';
import { useTheme } from 'tamagui';

const screenWidth = Dimensions.get('window').width;
const CURVE_HEIGHT = 20;

export type IMobileBottomTabBarProps = BottomTabBarProps & {
  backgroundColor?: string;
  style?: Animated.WithAnimatedValue<StyleProp<ViewStyle>>;
};

export default function MobileBottomTabBar({
  navigation,
  state,
  descriptors,
}: IMobileBottomTabBarProps) {
  // const isKeyboardShown = useIsKeyboardShown();
  const { routes } = state;
  const { bottom } = useSafeAreaInsets();

  const TabBarBackground = () => {
    const height = 52;
    const curveHeight = 30;
    const curveWidth = 120;

    const lineStart = (screenWidth - curveWidth) / 2;
    const lineEnd = lineStart + curveWidth;
    const centerX = screenWidth / 2;

    const magicNumber = 0.5;

    const controlPoint1X = (curveWidth / 2) * magicNumber;
    const controlPoint1Y = curveHeight;
    const controlPoint2X = (curveWidth / 2) * magicNumber;
    const controlPoint2Y = 0;
    const theme = useTheme();
    const bgColor = theme.bgBarStrong.val;
    return (
      <Svg
        width={screenWidth}
        height={height + curveHeight}
        style={{
          position: 'absolute',
          bottom: 0,
        }}
      >
        <Path
          d={`
            M 0 ${height + curveHeight}
            L 0 ${curveHeight}
            L ${lineStart} ${curveHeight}
            C ${lineStart + controlPoint1X} ${controlPoint1Y} ${
            lineStart + controlPoint2X
          } ${controlPoint2Y} ${centerX} 0
            C ${lineEnd - controlPoint2X} ${controlPoint2Y} ${
            lineEnd - controlPoint1X
          } ${controlPoint1Y} ${lineEnd} ${curveHeight}
            L ${screenWidth} ${curveHeight}
            L ${screenWidth} ${height + curveHeight}
            Z
          `}
          fill={bgColor}
          stroke="none"
        />
      </Svg>
    );
  };

  const tabs = useMemo(
    () =>
      routes.map((route, index) => {
        const isActive = index === state.index;
        const { options } = descriptors[route.key];

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isActive && !event.defaultPrevented) {
            navigation.dispatch({
              ...CommonActions.navigate({ name: route.name, merge: true }),
              target: state.key,
            });
          }
        };

        const renderItemContent = (renderActive: boolean) => (
          <MobileTabItem
            testID="Mobile-AppTabBar-TabItem-Icon"
            // @ts-expect-error
            index={index}
            icon={options?.tabBarIcon?.(renderActive) as IKeyOfIcons}
            label={options?.tabBarLabel as string}
            imageSource={options?.imageSource?.(renderActive)}
            style={[StyleSheet.absoluteFill]}
            selected={renderActive}
            {...(!(isActive === renderActive) && {
              opacity: 0,
            })}
          />
        );

        return (
          <Stack
            testID={route.name.toLowerCase()}
            flex={1}
            key={route.name}
            onPress={onPress}
          >
            {renderItemContent(false)}
            {renderItemContent(true)}
          </Stack>
        );
      }),
    [descriptors, navigation, routes, state.index, state.key],
  );
  return (
    <Stack
      testID="Mobile-AppTabBar"
      bg="$bgApp"
      pb={bottom}
      position="relative"
      zIndex={1000}
    >
      <TabBarBackground />
      <Stack
        testID="Mobile-AppTabBar-Content"
        accessibilityRole="tablist"
        flexDirection="row"
        justifyContent="space-around"
        mt="$6"
        h={52}
      >
        {tabs}
      </Stack>
    </Stack>
  );
}
