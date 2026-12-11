import { DfAccordion, DfAccordionItem } from '@design-factory/react/accordion';

const BODY =
  'Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et.';

export default function AccordionDemo() {
  return (
    <DfAccordion itemHeadingLevel={3} addon="icon" subtitleType="block">
      <DfAccordionItem
        defaultExpanded
        iconClass="fa-light fa-home"
        subtitle="Additional info about first item"
        title={<>First item</>}
      >
        {BODY}
      </DfAccordionItem>
      <DfAccordionItem
        iconClass="fa-light fa-user"
        subtitle="Additional info about second item"
        title={<>Second item</>}
      >
        {BODY}
      </DfAccordionItem>
    </DfAccordion>
  );
}
