import { drivers } from "../data/drivers";

export default function Dashboard() {
  const totalDrivers = drivers.length;

  const totalPayments = drivers.reduce(
    (sum, d) => sum + d.amount,
    0
  );

  const pendingPayments = drivers
    .filter((d) => d.status === "Pending")
    .reduce((sum, d) => sum + d.amount, 0);

  return (
     <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px" }}>
      <h1 className="text-3xl font-bold mb-6">
        Driver Payments Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border p-4 rounded">
          <p className="text-gray-500">Total Drivers</p>
          <h2 className="text-2xl font-bold">{totalDrivers}</h2>
        </div>

        <div className="border p-4 rounded">
          <p className="text-gray-500">Total Payments</p>
          <h2 className="text-2xl font-bold">₹{totalPayments}</h2>
        </div>

        <div className="border p-4 rounded">
          <p className="text-gray-500">Pending Payments</p>
          <h2 className="text-2xl font-bold">₹{pendingPayments}</h2>
        </div>
      </div>
    </div>
  );
}
