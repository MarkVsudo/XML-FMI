export default function Movements({ warehouse }) {
  const productNames = Object.fromEntries(
    warehouse.products.map((p) => [p.id, p.name]),
  );

  const partnerNames = Object.fromEntries(
    [...warehouse.suppliers, ...warehouse.customers].map((p) => [p.id, p.name]),
  );
  return (
    <section>
      <h2>Складови движения</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Дата</th>
              <th>Документ</th>
              <th>Вид</th>
              <th>Артикул</th>
              <th>Опаковки</th>
              <th>Партньор</th>
            </tr>
          </thead>
          <tbody>
            {warehouse.movements.map((movement) => (
              <tr key={movement.id}>
                <td>{movement.date}</td>
                <td>{movement.documentNumber}</td>
                <td>{movement.type}</td>
                <td>{productNames[movement.productId]}</td>
                <td>{movement.quantity}</td>
                <td>{partnerNames[movement.partnerId]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
