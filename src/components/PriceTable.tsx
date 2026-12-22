import type { PriceTableData } from "../data/prices";

export function PriceTable({ table }: { table: PriceTableData }) {
  return (
    <table className="prices">
      <caption>{table.title}</caption>
      <thead className="sr"><tr><th scope="col">Item</th><th scope="col">Price</th></tr></thead>
      <tbody>
        {table.rows.map(([item, cost]) => (
          <tr key={item}><th scope="row">{item}</th><td>{cost}</td></tr>
        ))}
      </tbody>
    </table>
  );
}
