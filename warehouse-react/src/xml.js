// Файловете в public се обслужват от Vite без допълнителен сървър.
export function fileUrl(path) {
  return `${import.meta.env.BASE_URL}${path}`;
}

export function parseWarehouse(text) {
  const xml = new DOMParser().parseFromString(text, "application/xml");
  if (xml.querySelector("parsererror"))
    throw new Error("XML документът има синтактична грешка.");
  const root = xml.documentElement;
  if (root.tagName !== "warehouse")
    throw new Error("Очаква се документ с корен warehouse.");

  function value(node, tag) {
    return node.querySelector(tag)?.textContent ?? "";
  }
  const suppliers = [...root.querySelectorAll("suppliers > supplier")].map(
    (node) => ({
      id: node.getAttribute("id"),
      name: value(node, "name"),
    }),
  );
  const customers = [...root.querySelectorAll("customers > customer")].map(
    (node) => ({
      id: node.getAttribute("id"),
      name: value(node, "name"),
    }),
  );
  const movements = [...root.querySelectorAll("movements > movement")].map(
    (node) => ({
      id: node.getAttribute("id"),
      type: node.getAttribute("type"),
      date: node.getAttribute("date"),
      productId: node.getAttribute("productRef"),
      partnerId: node.getAttribute("partnerRef"),
      quantity: Number(value(node, "quantity")),
      documentNumber: value(node, "documentNumber"),
    }),
  );
  const products = [...root.querySelectorAll("products > product")].map(
    (node) => {
      const id = node.getAttribute("id");
      const opening = Number(value(node, "openingStock"));
      const stock = movements
        .filter((m) => m.productId === id)
        .reduce(
          (total, m) =>
            total + (m.type === "приход" ? m.quantity : -m.quantity),
          opening,
        );
      return {
        id,
        name: value(node, "name"),
        category: value(node, "category"),
        packSize: Number(value(node, "packSize")),
        price: Number(value(node, "unitPrice")),
        minimum: Number(value(node, "minimumStock")),
        stock,
      };
    },
  );
  return {
    name: value(root, "name"),
    date: root.getAttribute("date"),
    currency: root.getAttribute("currency"),
    city: value(root, "address > city"),
    suppliers,
    customers,
    products,
    movements,
  };
}
