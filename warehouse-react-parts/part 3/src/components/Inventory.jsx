export default function Inventory({ products, currency }) {
  const money = new Intl.NumberFormat("bg-BG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return (
    <section>
      <h2>Наличности</h2>
      <p>
        Количествата са в опаковки. Оцветените редове са под минималния запас.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Артикул</th>
              <th>Категория</th>
              <th>Брой в опаковка</th>
              <th>Налични</th>
              <th>Минимум</th>
              <th>Цена {currency}</th>
              <th>За поръчка</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className={product.stock < product.minimum ? "low-stock" : ""}
              >
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>{product.packSize}</td>
                <td>{product.stock}</td>
                <td>{product.minimum}</td>
                <td>{money.format(product.price)}</td>
                <td>{Math.max(0, product.minimum - product.stock)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
