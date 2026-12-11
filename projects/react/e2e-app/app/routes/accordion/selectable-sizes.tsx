import { DfAccordionSelectable, DfAccordionItemSelectable } from '@design-factory/react/accordion';

const BODY =
  "Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.";
const accordionSizes = ['sm', 'md', 'lg'] as const;

export default function AccordionDemo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {accordionSizes.map((size) => (
        <div key={size} style={{ display: 'contents' }}>
          <form>
            <DfAccordionSelectable defaultValue="option1" itemHeadingLevel={3} size={size}>
              <DfAccordionItemSelectable id={size + '-panel1'} value="option1" title={<>First</>}>
                {BODY}
              </DfAccordionItemSelectable>
              <DfAccordionItemSelectable id={size + '-panel2'} value="option2" title={<>Second</>}>
                {BODY}
              </DfAccordionItemSelectable>
              <DfAccordionItemSelectable id={size + '-panel3'} value="option3" disabled title={<>Disabled</>}>
                {BODY}
              </DfAccordionItemSelectable>
            </DfAccordionSelectable>
          </form>
        </div>
      ))}
    </div>
  );
}
