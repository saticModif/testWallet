import { useMemo } from 'react';

import { useIntl } from 'react-intl';

import type { ISizableTextProps, IXStackProps } from '@onekeyhq/components';
import {
  Badge,
  Icon,
  SizableText,
  Tooltip,
  XStack,
  Stack
} from '@onekeyhq/components';
import { ETranslations } from '@onekeyhq/shared/src/locale';

import { useAccountData } from '../../hooks/useAccountData';

type IProps = {
  name: string;
  isNative?: boolean;
  isAllNetworks?: boolean;
  withNetwork?: boolean;
  networkId: string | undefined;
  textProps?: ISizableTextProps;
} & IXStackProps;

function TokenNameView(props: IProps) {
  const {
    symbol,
    name,
    isNative,
    isAllNetworks,
    withNetwork,
    networkId,
    textProps,
    ...rest
  } = props;
  const intl = useIntl();

  const { network } = useAccountData({ networkId });

  const content = useMemo(
    () => (
      <XStack alignItems="center" gap="$1" {...rest}>
        <Stack flexDirection='row' alignItems='center'>
          <SizableText minWidth={0} numberOfLines={1} {...textProps}>
            {symbol}
          </SizableText>
          <SizableText ml="$2" mt="$1" paddingHorizontal={2} minWidth={0} numberOfLines={1} size="$headingXxs" backgroundColor="$bgVale" borderRadius={3} color={"#B0B0B0"}>
            {name}
          </SizableText>
        </Stack>

        {withNetwork && network ? (
          <Badge flexShrink={1}>
            <Badge.Text numberOfLines={1}>{network.name}</Badge.Text>
          </Badge>
        ) : null}
        {
          isNative && !isAllNetworks ? (
            <Tooltip
              renderContent={intl.formatMessage({
                id: ETranslations.native_token_tooltip,
              })}
              renderTrigger={
                <Icon
                  flexShrink={0}
                  name="GasSolid"
                  color="$iconSubdued"
                  size="$5"
                />
              }
            />
          ) : null
        }
      </XStack >
    ),
    [
      rest,
      textProps,
      symbol,
      name,
      withNetwork,
      network,
      isNative,
      isAllNetworks,
      intl,
    ],
  );
  return content;
}

export { TokenNameView };
