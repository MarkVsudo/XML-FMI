import { useEffect, useState } from "react";
import { fileUrl, parseWarehouse } from "./xml.js";
import Inventory from "./components/Inventory.jsx";
import Movements from "./components/Movements.jsx";
import DomExample from "./components/DomExample.jsx";
import Reports from "./components/Reports.jsx";

const documents = [
  ["warehouse-01.xml", "Централен склад София"],
  ["warehouse-02.xml", "Склад Пловдив"],
  ["warehouse-03.xml", "Склад Варна"],
  ["warehouse-04.xml", "Сезонен склад"],
  ["warehouse-05.xml", "Склад с ниски наличности"],
];

export default function App() {
  const [filename, setFilename] = useState(documents[0][0]);
  const [warehouse, setWarehouse] = useState(null);
  const [source, setSource] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    setWarehouse(null);
    setSource("");

    async function load() {
      try {
        const response = await fetch(fileUrl(`data/${filename}`), {
          signal: controller.signal,
        });
        if (!response.ok)
          throw new Error(
            `Файлът ${filename} не може да се зареди (${response.status}).`,
          );
        const text = await response.text();
        const data = parseWarehouse(text);
        if (!controller.signal.aborted) {
          setWarehouse(data);
          setSource(text);
        }
      } catch (e) {
        if (!controller.signal.aborted) setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [filename]);

  return (
    <main>
      <header>
        <h1>Склад за сладкарски заведения</h1>
        <p>Консумативи: чаши, сламки, кутии, салфетки и други.</p>
      </header>
      <section>
        <label htmlFor="warehouse">Складов документ: </label>
        <select
          id="warehouse"
          value={filename}
          onChange={(e) => setFilename(e.target.value)}
        >
          {documents.map(([file, name]) => (
            <option key={file} value={file}>
              {name}
            </option>
          ))}
        </select>
        <p>
          <a href={fileUrl(`data/${filename}`)}>Отвори XML</a> ·{" "}
          <a href={fileUrl("schema/warehouse.dtd")}>DTD схема</a>
        </p>
        {loading && <p role="status">Зареждане…</p>}
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        {warehouse && (
          <>
            <h2>{warehouse.name}</h2>
            <p>
              {warehouse.city} · Отчет към {warehouse.date}
            </p>
            <p>
              Артикули: {warehouse.products.length} · Доставчици:{" "}
              {warehouse.suppliers.length} · Клиенти:{" "}
              {warehouse.customers.length}
            </p>
            <details>
              <summary>Покажи XML съдържанието</summary>
              <pre>{source}</pre>
            </details>
          </>
        )}
      </section>
      {warehouse && (
        <>
          <Inventory
            products={warehouse.products}
            currency={warehouse.currency}
          />
          <Movements warehouse={warehouse} />
        </>
      )}
      <DomExample />
      <Reports />
      <footer>
        <p>
          <a href={fileUrl("docs/project.md")}>Описание на XML проекта</a> ·{" "}
          <a href={fileUrl("docs/presentation.pptx")}>Презентация</a>
        </p>
        <p>Учебен проект по XML програмиране. Данните са примерни.</p>
      </footer>
    </main>
  );
}
