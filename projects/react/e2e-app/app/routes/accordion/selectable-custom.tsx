import { DfAccordionSelectable, DfAccordionItemSelectable } from '@design-factory/react/accordion';
import styles from './accordion.module.css';

const items = [
  {
    id: 'panel1',
    name: 'Mastercard',
    value: 'method1',
    badge: 'Charging fees',
    subtitle: 'John Smith 05/28',
    data: 'XXXX.1234'
  },
  { id: 'panel2', name: 'Visa', value: 'method2', badge: 'Charging fees' },
  { id: 'panel3', name: 'Paypal', value: 'method3' }
];

export default function AccordionSelectableCustom() {
  return (
    <form>
      <DfAccordionSelectable itemHeadingLevel={3} aria-label="Accordion radio group">
        {items.map((item) => (
          <DfAccordionItemSelectable
            key={item.id}
            id={item.id}
            value={item.value}
            title={
              <span style={{ display: 'flex', alignItems: 'center' }}>
                <span>{item.name}</span>
                {item.badge !== undefined && (
                  <span className={`${styles['badge']} badge`} style={{ marginLeft: '0.75rem' }}>
                    {item.badge}
                  </span>
                )}
              </span>
            }
            subsection={
              (item.data || item.subtitle) && (
                <div style={{ fontWeight: 'normal' }}>
                  <span>{item.subtitle}</span>
                  <br />
                  <span>{item.data}</span>
                </div>
              )
            }
          >
            Components for {item.name} payment
          </DfAccordionItemSelectable>
        ))}
      </DfAccordionSelectable>
    </form>
  );
}
