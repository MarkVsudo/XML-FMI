import { useEffect, useState } from "react";
import { fileUrl } from "./xml.js";
import DomExample from "./components/DomExample.jsx";

const documents = [
  ["warehouse-01.xml", "Централен склад София"],
  ["warehouse-02.xml", "Склад Пловдив"],
  ["warehouse-03.xml", "Склад Варна"],
  ["warehouse-04.xml", "Сезонен склад"],
  ["warehouse-05.xml", "Склад с ниски наличности"],
];

export default function App() {
  const [filename, setFilename] = useState(documents[0][0]);
  const [source, setSource] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setSource("");
    setError("");
    async function load() {
      try {
        const response = await fetch(fileUrl(`data/${filename}`), {
          signal: controller.signal,
        });
        if (!response.ok)
          throw new Error(`Файлът ${filename} не може да се зареди.`);
        const text = await response.text();
        const xml = new DOMParser().parseFromString(text, "application/xml");
        if (xml.querySelector("parsererror"))
          throw new Error("XML документът има синтактична грешка.");
        if (!controller.signal.aborted) setSource(text);
      } catch (e) {
        if (!controller.signal.aborted) setError(e.message);
      }
    }
    load();
    return () => controller.abort();
  }, [filename]);

  return (
    <main>
      <header>
        <h1>Склад за сладкарски заведения</h1>
        <p>Част 2 - XML екземпляри и DOM</p>
      </header>
      <section>
        <h2>Пет XML документа</h2>
        <label htmlFor="warehouse">Избери документ: </label>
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
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        {!source && !error && <p role="status">Зареждане…</p>}
        {source && <pre aria-label="Избран XML">{source}</pre>}
        <p>
          DOMParser проверява синтаксиса. За DTD валидация използвай XML
          редактор.
        </p>
      </section>
      <DomExample />
      <footer>
        <a href={fileUrl("docs/project.md")}>Описание на част 2</a>
      </footer>
    </main>
  );
}
