import { DfAccordion, DfAccordionItemInteractive } from '@design-factory/react/accordion';
import { DfButton } from '@design-factory/react/button';

const BODY =
  "Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.";

export default function AccordionDemo() {
  return (
    <DfAccordion itemHeadingLevel={3}>
      <DfAccordionItemInteractive
        defaultExpanded
        number="1"
        title={<>Simple</>}
        interactiveSection={
          <>
            <DfButton appearance="outline">Button label</DfButton>
          </>
        }
      >
        {BODY}
      </DfAccordionItemInteractive>
      <DfAccordionItemInteractive
        number="3"
        title={<>Second</>}
        interactiveSection={
          <>
            <DfButton appearance="outline">Button label</DfButton>
          </>
        }
      >
        {BODY}
      </DfAccordionItemInteractive>
      <DfAccordionItemInteractive
        number="2"
        disabled
        title={<>Disabled</>}
        interactiveSection={
          <>
            <DfButton appearance="outline" disabled>
              Button label
            </DfButton>
          </>
        }
      >
        {BODY}
      </DfAccordionItemInteractive>
    </DfAccordion>
  );
}
