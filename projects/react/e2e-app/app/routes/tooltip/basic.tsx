import { useSearchParams } from 'react-router';
import { DfButton } from '@design-factory/react/button';
import { DfTooltip, type DfTooltipPlacementArray, type DfTooltipSize } from '@design-factory/react/tooltip';
import styles from './tooltip.module.css';

export default function TooltipBasic() {
  const [params] = useSearchParams();
  return (
    <div className={styles['buttons']}>
      <DfTooltip
        content="Very long tooltip message that needs several lines to fit everything in."
        placement={(params.get('placement') ?? 'auto') as DfTooltipPlacementArray}
        size={(params.get('size') ?? 'md') as DfTooltipSize}
      >
        <DfButton variant="primary" appearance="outline">
          Button
        </DfButton>
      </DfTooltip>
    </div>
  );
}
