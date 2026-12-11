import { DfAccordion, DfAccordionItemInteractive } from '@design-factory/react/accordion';
import { DfButton } from '@design-factory/react/button';

const BODY =
  'Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.';

export default function AccordionDemo() {
  return (
    <DfAccordion itemHeadingLevel={3} subtitleType="block">
      <DfAccordionItemInteractive
        defaultExpanded
        subtitle="Additional info about first item"
        title={<>First item</>}
        interactiveSection={
          <>
            <DfButton appearance="outline">Button label</DfButton>
          </>
        }
      >
        {BODY}
      </DfAccordionItemInteractive>
      <DfAccordionItemInteractive
        subtitle="Additional info about second item"
        title={<>Second item</>}
        interactiveSection={
          <>
            <DfButton appearance="outline">Button label</DfButton>
          </>
        }
      >
        {BODY}
      </DfAccordionItemInteractive>
    </DfAccordion>
  );
}
