import AccordionItem from "./AccordionItem";
import accordionData from "./accordionData";

function SupportAccordion() {
  return (
    <div className="accordion ps-5 ms-5" id="supportAccordion">
      {accordionData.map((item) => (
        <AccordionItem
          key={item.id}
          id={item.id}
          title={item.title}
          links={item.links}
          parentId="supportAccordion"
        />
      ))}
    </div>
  );
}

export default SupportAccordion;
