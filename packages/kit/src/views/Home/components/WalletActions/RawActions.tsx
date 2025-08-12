import type { ReactNode } from 'react';
import { Children } from 'react';
import { StyleSheet} from 'react-native';

import { useIntl } from 'react-intl';

import type {
  IActionListProps,
  IButtonProps,
  IIconButtonProps,
  IKeyOfIcons,
  IStackProps,
  IXStackProps,
} from '@onekeyhq/components';
import {
  ActionList,
  Button,
  IconButton,
  SizableText,
  Stack,
  XStack,
  useMedia,
} from '@onekeyhq/components';
import { ETranslations } from '@onekeyhq/shared/src/locale';
import { networkIds } from '@alephium/web3';

export type IActionItemsProps = {
  icon?: IKeyOfIcons;
  label?: string | ReactNode;
  isShow: boolean;
  showButtonStyle?: boolean;
  hiddenIfDisabled?: boolean;
  verticalContainerProps?: IStackProps;
} & Partial<IButtonProps & IIconButtonProps>;

function ActionItem({
  icon = 'TransferAccounts',
  label,
  verticalContainerProps,
  showButtonStyle = false,
  ...rest
}: IActionItemsProps) {
  const media = useMedia();

  if (showButtonStyle || media.gtSm) {
    return (
      <Button
        {...(!label && {
          icon,
          py: '$2',
          pl: '$2.5',
          pr: '$0.5',
        })}
        {...rest}
      >
        {label}
      </Button>
    );
  }

  return (
    <Stack  {...verticalContainerProps} style={styles.container}>
      <IconButton
        // gradientBackground
        size="small"
        icon={icon}
        color="#3330DF"
        {...rest}
        style={styles.icon}
      />
      <SizableText
        mt="$2"
        // textAlign="center"
        // size="$bodySm"
        color="#3330DF"
        // minWidth="$20"
        numberOfLines={1}
        style={styles.size}
      >
        {label}
      </SizableText>
    </Stack>
  );
}

function ActionBuy(props: IActionItemsProps) {
  const intl = useIntl();
  return (
    <ActionItem
      label={intl.formatMessage({ id: ETranslations.global_buy })}
      icon="PlusLargeOutline"
      variant='transparent'
      {...props}
    />
  );
}

function ActionSell(props: IActionItemsProps) {
  const intl = useIntl();
  return (
    <ActionItem
      label={intl.formatMessage({ id: ETranslations.global_cash_out })}
      icon="MinusLargeOutline"
      {...props}
    />
  );
}

function ActionSend(props: IActionItemsProps) {
  const intl = useIntl();
  return (
    <ActionItem
      label={intl.formatMessage({ id: ETranslations.global_send })}
      icon="TransferAccounts"
      variant='transparent'
      {...props}
    />
  );
}

function ActionReceive(props: IActionItemsProps) {
  const intl = useIntl();
  return (
    <ActionItem
      label={intl.formatMessage({ id: ETranslations.global_receive })}
      icon="ReceivePayment"
      variant='transparent'
      {...props}
    />
  );
}

function ActionSwap(props: IActionItemsProps) {
  const intl = useIntl();
  return (
    <ActionItem
      label={intl.formatMessage({ id: ETranslations.global_swap })}
      icon="FlashExchange"
      variant='transparent'
      {...props}
    />
  );
}

function ActionBridge(props: IActionItemsProps) {
  const intl = useIntl();
  return (
    <ActionItem
      label={intl.formatMessage({ id: ETranslations.swap_page_bridge })}
      icon="BridgeOutline"
      variant='transparent'
      {...props}
    />
  );
}

function ActionMore({ sections }: { sections: IActionListProps['sections'] }) {
  const intl = useIntl();
  const media = useMedia();
  return (
    <ActionList
      title={intl.formatMessage({
        id: ETranslations.global_more,
      })}
      floatingPanelProps={{
        w: '$60',
      }}
      renderTrigger={
        <ActionItem
          icon="DotHorOutline"
          {...(media.sm && {
            label: intl.formatMessage({
              id: ETranslations.global_more,
            }),
          })}
        />
      }
      sections={sections}
    />
  );
}

function RawActions({ children, ...rest }: IXStackProps) {
  return (
    <XStack
      justifyContent="center"
      // gap="$10"
      // $gtSm={{
      //   flexDirection: 'row',
      //   justifyContent: 'center',
      //   gap: '$2',
      // }}
      {...rest}
    >
      {Children.toArray(children)}
    </XStack>
  );
}

RawActions.More = ActionMore;
RawActions.Buy = ActionBuy;
RawActions.Sell = ActionSell;
RawActions.Send = ActionSend;
RawActions.Receive = ActionReceive;
RawActions.Swap = ActionSwap;
RawActions.Bridge = ActionBridge;


const styles = StyleSheet.create({
  defaultContainer:{

  },
  container: {
    display:'flex',
    flexDirection:'row',
    flexWrap:'nowrap',
    justifyContent: 'space-around',
    alignItems:'center',
    width:'23%',
    height:33,
    borderRadius:39,
    backgroundColor:'#FFFFFF'
  },
  icon:{
    width: 10,
    height: 10,
    verticalAlign: 'middle',
  },
  size:{
    height:34,
    fontSize: 13,
    fontWeight: '700',
    marginLeft:5,
  }
});

export { RawActions, ActionItem };
