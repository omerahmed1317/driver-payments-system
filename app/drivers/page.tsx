import { drivers } from "../data/drivers";

export default function DriversPage() {
  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px" }}>
      <h1 className="text-3xl font-bold mb-6">Drivers</h1>

    <table className="w-full border mt-4 text-left">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Driver Name</th>
            <th className="border p-2">Trips</th>
            <th className="border p-2">Amount</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {drivers.map((driver) => (
            <tr key={driver.id}>
              <td className="border p-2">{driver.name}</td>
              <td className="border p-2">{driver.trips}</td>
              <td className="border p-2">₹{driver.amount}</td>
              <td
  className={`border p-2 font-semibold ${
    driver.status === "Paid"
      ? "text-green-600"
      : "text-red-600"
  }`}
>
  {driver.status}
</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
