import { DfAccordion, DfAccordionItem } from '@design-factory/react/accordion';

const BODY =
  "Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.";

export default function AccordionDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <DfAccordion itemHeadingLevel={3} subtitleType="inline" separator>
        <DfAccordionItem defaultExpanded subtitle="Sub Simple" title={<>Simple</>}>
          {BODY}
        </DfAccordionItem>
        <DfAccordionItem subtitle="Sub Focus" title={<>Focus</>}>
          {BODY}
        </DfAccordionItem>
      </DfAccordion>

      <DfAccordion itemHeadingLevel={3} subtitleType="block" separator>
        <DfAccordionItem defaultExpanded subtitle="Sub Simple" title={<>Simple</>}>
          {BODY}
        </DfAccordionItem>
        <DfAccordionItem subtitle="Sub Focus" title={<>Focus</>}>
          {BODY}
        </DfAccordionItem>
      </DfAccordion>
    </div>
  );
}
