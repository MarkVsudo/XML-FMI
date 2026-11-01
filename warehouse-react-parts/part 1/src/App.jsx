import { useEffect, useState } from "react";
import { fileUrl } from "./xml.js";

export default function App() {
  const [files, setFiles] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const paths = ["schema/warehouse.dtd", "data/warehouse-01.xml"];
        const texts = await Promise.all(
          paths.map(async (path) => {
            const response = await fetch(fileUrl(path), {
              signal: controller.signal,
            });
            if (!response.ok)
              throw new Error(`Файлът ${path} не може да се зареди.`);
            return response.text();
          }),
        );
        if (!controller.signal.aborted)
          setFiles({ dtd: texts[0], xml: texts[1] });
      } catch (e) {
        if (!controller.signal.aborted) setError(e.message);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  return (
    <main>
      <header>
        <h1>Склад за сладкарски заведения</h1>
        <p>Част 1 - XML схема</p>
      </header>
      <section>
        <h2>Предметна област</h2>
        <p>
          Складът снабдява сладкарници и пекарни с чаши, сламки, кутии, салфетки
          и други консумативи.
        </p>
        <p>
          Моделът описва склад, доставчици, клиенти, артикули и
          приходни/разходни движения.
        </p>
        <p>DTD съдържа 33 различни елемента и 8 различни имена на атрибути.</p>
        <p>
          Групите supplier и customer съдържат име, адрес и контакт и се срещат
          по три пъти в примерния документ.
        </p>
      </section>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {!files && !error && <p role="status">Зареждане…</p>}
      <section>
        <h2>DTD дефиниция</h2>
        <p>
          <a href={fileUrl("schema/warehouse.dtd")}>Отвори warehouse.dtd</a>
        </p>
        {files && <pre aria-label="DTD дефиниция">{files.dtd}</pre>}
      </section>
      <section>
        <h2>Примерен XML документ</h2>
        <p>
          <a href={fileUrl("data/warehouse-01.xml")}>Отвори примерния XML</a>
        </p>
        {files && <pre aria-label="Примерен XML">{files.xml}</pre>}
        <p>
          За валидация отвори XML файла в редактор с включена DTD валидация.
        </p>
      </section>
      <footer>
        <a href={fileUrl("docs/project.md")}>Описание на част 1</a>
      </footer>
    </main>
  );
}
