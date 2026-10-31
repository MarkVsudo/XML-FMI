import {datasets} from './datasets.js';
// Every element, text node and attribute is built through the browser DOM API.
export function createWarehouse(index) {
  const spec = datasets[index];
  if (!spec) throw new Error('Невалиден екземпляр');
  const doctype = document.implementation.createDocumentType('warehouse', '', '../schema/warehouse.dtd');
  const xml = document.implementation.createDocument(null, 'warehouse', doctype);
  function fill(element, source) {
    for (const [name, value] of Object.entries(source.attrs)) element.setAttribute(name, value);
    if (source.text !== null) element.appendChild(xml.createTextNode(source.text));
    for (const child of source.children) {
      const node = xml.createElement(child.tag);
      fill(node, child);
      element.appendChild(node);
    }
  }
  fill(xml.documentElement, spec);
  return xml;
}
export function serialize(index) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n' + new XMLSerializer().serializeToString(createWarehouse(index));
}
