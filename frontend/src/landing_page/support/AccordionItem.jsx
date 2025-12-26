function AccordionItem({ id, title, links, parentId }) {
  return (
    <div className="accordion-item  mx-auto my-3 border">
      <h2 className="accordion-header  ">
        <button
          className="accordion-button collapsed fs-5"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#${id}`}
          aria-expanded="false"
          aria-controls={id}
        >
          {title}
        </button>
      </h2>

      <div
        id={id}
        className="accordion-collapse collapse"
        data-bs-parent={`#${parentId}`}
      >
        <div className="accordion-body">
          <ul>
            {links.map((link, index) => (
              <li key={index}className="pt-3">
                <a className="text-decoration-none fs-5">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AccordionItem;
