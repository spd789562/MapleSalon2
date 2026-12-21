import { Portal } from 'solid-js/web';
import { useTranslate } from '@/context/i18n';

import { Switch, type ChangeDetails } from '@/components/ui/switch';
import * as Tooltip from '@/components/ui/tooltip';

export interface AdjustBlackSwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

/** switch to decide whether the hsv effect will apply to pure black */
export const AdjustBlackSwitch = (props: AdjustBlackSwitchProps) => {
  const t = useTranslate();

  function handleChange(detail: ChangeDetails) {
    props.onCheckedChange(detail.checked);
  }

  return (
    <Tooltip.Root openDelay={100}>
      <Tooltip.Trigger
        asChild={(triggerProps) => (
          <div {...triggerProps()} style={{ 'margin-left': 'auto' }}>
            <Switch
              size="sm"
              checked={props.checked}
              onCheckedChange={handleChange}
            >
              {t('dye.adjustBlack')}
            </Switch>
          </div>
        )}
      />
      <Portal>
        <Tooltip.Positioner style={{ 'z-index': 1500 }}>
          <Tooltip.Arrow>
            <Tooltip.ArrowTip />
          </Tooltip.Arrow>
          <Tooltip.Content>{t('dye.adjustBlackTip')}</Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  );
};
