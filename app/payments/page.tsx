export default function Payments() {
  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px" }}>
      <h1 className="text-3xl font-bold mb-6">Payments</h1>

      <table className="w-full border mt-4 text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Driver</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Amount</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-2">Rahul</td>
            <td className="border p-2">12 Dec 2025</td>
            <td className="border p-2">₹3,000</td>
            <td className="border p-2 text-green-600">Paid</td>
          </tr>
          <tr>
            <td className="border p-2">Aman</td>
            <td className="border p-2">13 Dec 2025</td>
            <td className="border p-2">₹2,500</td>
            <td className="border p-2 text-orange-600">Pending</td>
          </tr>
          <tr>
            <td className="border p-2">Suresh</td>
            <td className="border p-2">13 Dec 2025</td>
            <td className="border p-2">₹2,500</td>
            <td className="border p-2 text-orange-600">Pending</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
