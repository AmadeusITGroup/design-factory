import { useState } from 'react';
import { DfAccordion, DfAccordionItemInteractive } from '@design-factory/react/accordion';
import { DfToggle } from '@design-factory/react/toggle';

const BODY =
  "Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.";

export default function AccordionInteractiveToggle() {
  const [first, setFirst] = useState(false);
  const [second, setSecond] = useState(false);
  const [third, setThird] = useState(false);

  return (
    <DfAccordion itemHeadingLevel={3} arrowPosition="start">
      <DfAccordionItemInteractive
        defaultExpanded
        title="Simple"
        interactiveSection={
          <DfToggle checked={first} onCheckedChange={setFirst} aria-label="Simple">
            {first ? 'On' : 'Off'}
          </DfToggle>
        }
      >
        {BODY}
      </DfAccordionItemInteractive>
      <DfAccordionItemInteractive
        title="Second"
        interactiveSection={
          <DfToggle checked={second} onCheckedChange={setSecond} aria-label="Second">
            {second ? 'On' : 'Off'}
          </DfToggle>
        }
      >
        {BODY}
      </DfAccordionItemInteractive>
      <DfAccordionItemInteractive
        title="Disabled"
        interactiveSection={
          <DfToggle checked={third} onCheckedChange={setThird} aria-label="Disabled" disabled>
            {third ? 'On' : 'Off'}
          </DfToggle>
        }
      >
        {BODY}
      </DfAccordionItemInteractive>
    </DfAccordion>
  );
}
