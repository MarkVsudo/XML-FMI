import { fileUrl } from "../xml.js";

const reports = [
  ["Наличности", "html/inventory.xsl", "inventory.html", "HTML"],
  ["Дозареждане", "html/reorder.xsl", "reorder.html", "HTML"],
  ["Партньори", "html/partners.xsl", "partners.html", "HTML"],
  ["Движения", "html/movements.xsl", "movements.html", "HTML"],
  ["Обмен на наличности", "xml/stock.xsl", "stock.xml", "XML"],
  ["Поръчки по доставчик", "xml/orders.xsl", "orders.xml", "XML"],
  ["Наличности в текст", "text/inventory.xsl", "inventory.txt", "Текст"],
  ["Експедиционен списък", "text/dispatch.xsl", "dispatch.txt", "Текст"],
];

export default function Reports() {
  return (
    <section>
      <h2>XSLT трансформации</h2>
      <p>
        Готовите резултати са за първия документ - централния склад София. Те не
        се променят при избор на друг склад.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Справка</th>
              <th>Стилова таблица</th>
              <th>Резултат</th>
            </tr>
          </thead>
          <tbody>
            {reports.map(([name, stylesheet, output, type]) => (
              <tr key={stylesheet}>
                <td>{name}</td>
                <td>
                  <a href={fileUrl(`xslt/${stylesheet}`)}>XSLT</a>
                </td>
                <td>
                  <a href={fileUrl(`reports/warehouse-01/${output}`)}>{type}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
