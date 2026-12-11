import { DfButton } from '@design-factory/react/button';
import { DfButtonGroup } from '@design-factory/react/buttongroup';
import styles from './demo.module.css';

export default function ButtonGroupSizes() {
  return (
    <div className={`demo-grid ${styles['grid']}`}>
      <div id="sizes" className={`demo-row ${styles['row']}`}>
        <div className={`demo-cell ${styles['cell']}`}>
          <DfButtonGroup size="sm" appearance="outline" aria-label="Small example">
            <DfButton>Left</DfButton>
            <DfButton>Middle</DfButton>
            <DfButton>Right</DfButton>
          </DfButtonGroup>
          <DfButtonGroup size="sm" orientation="vertical" appearance="outline" aria-label="Small vertical example">
            <DfButton>Top</DfButton>
            <DfButton>Middle</DfButton>
            <DfButton>Bottom</DfButton>
          </DfButtonGroup>
        </div>

        <div className={`demo-cell ${styles['cell']}`}>
          <DfButtonGroup appearance="outline" aria-label="Default example">
            <DfButton>Left</DfButton>
            <DfButton>Middle</DfButton>
            <DfButton>Right</DfButton>
          </DfButtonGroup>
          <DfButtonGroup orientation="vertical" appearance="outline" aria-label="Default vertical example">
            <DfButton>Top</DfButton>
            <DfButton>Middle</DfButton>
            <DfButton>Bottom</DfButton>
          </DfButtonGroup>
        </div>

        <div className={`demo-cell ${styles['cell']}`}>
          <DfButtonGroup size="lg" appearance="outline" aria-label="Large example">
            <DfButton>Left</DfButton>
            <DfButton>Middle</DfButton>
            <DfButton>Right</DfButton>
          </DfButtonGroup>
          <DfButtonGroup size="lg" orientation="vertical" appearance="outline" aria-label="Large vertical example">
            <DfButton>Top</DfButton>
            <DfButton>Middle</DfButton>
            <DfButton>Bottom</DfButton>
          </DfButtonGroup>
        </div>
      </div>
    </div>
  );
}
