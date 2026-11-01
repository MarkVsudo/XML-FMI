import { useState } from "react";
import { createWarehouse } from "../createWarehouse.js";

export default function DomExample() {
  const [xml, setXml] = useState("");

  function generate() {
    setXml(
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
        new XMLSerializer().serializeToString(createWarehouse()),
    );
  }

  function download() {
    const url = URL.createObjectURL(
      new Blob([xml], { type: "application/xml;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "warehouse-dom.xml";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section>
      <h2>Създаване на XML чрез DOM</h2>
      <p>
        Примерът винаги създава документа за централния склад София. Стойностите
        са записани в JavaScript кода.
      </p>
      <div className="buttons">
        <button onClick={generate}>Създай XML</button>
        <button onClick={download} disabled={!xml}>
          Изтегли XML
        </button>
      </div>
      <p>
        За DTD валидация запази изтегления файл в <code>public/data</code> и го
        отвори в XML редактор с включена DTD валидация.
      </p>
      {xml && <pre aria-label="Генериран XML">{xml}</pre>}
    </section>
  );
}
