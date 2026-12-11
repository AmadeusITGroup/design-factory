import { DfAccordionSelectable, DfAccordionItemSelectable } from '@design-factory/react/accordion';

const BODY =
  "Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus terry richardson ad squid. 3 wolf moon officia aute, non cupidatat skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod. Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid single-origin coffee nulla assumenda shoreditch et. Nihil anim keffiyeh helvetica, craft beer labore wes anderson cred nesciunt sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings occaecat craft beer farm-to-table, raw denim aesthetic synth nesciunt you probably haven't heard of them accusamus labore sustainable VHS.";

export default function AccordionDemo() {
  return (
    <form>
      <DfAccordionSelectable itemHeadingLevel={3} addon="icon" subtitleType="inline">
        <DfAccordionItemSelectable
          id="panel1"
          value="option1"
          iconClass="fa-light fa-user"
          subtitle="Sub Simple"
          title={<>First</>}
        >
          {BODY}
        </DfAccordionItemSelectable>
        <DfAccordionItemSelectable
          id="panel2"
          value="option2"
          iconClass="fa-light fa-user"
          subtitle="Sub Simple"
          title={<>Second</>}
        >
          {BODY}
        </DfAccordionItemSelectable>
        <DfAccordionItemSelectable
          id="panel3"
          value="option3"
          disabled
          iconClass="fa-light fa-user"
          subtitle="Sub Simple"
          title={<>Disabled</>}
        >
          {BODY}
        </DfAccordionItemSelectable>
      </DfAccordionSelectable>
    </form>
  );
}
