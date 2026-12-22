import type { PriceTableData } from "../data/prices";

export const tableId = (table: PriceTableData) => table.title.toLowerCase().replaceAll(" ", "-");

export function PriceTable({ table }: { table: PriceTableData }) {
  return (
    <table className="prices" id={tableId(table)}>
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
