import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AgentPage() {
  const [leads, setLeads] = useState([]);
  const [industry, setIndustry] = useState("realestate");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    const res = await fetch("/api/leads");
    const data = await res.json();
    setLeads(data);
  }

  async function generateLeads(count: number) {
    setLoading(true);
    const res = await fetch(`/api/generate-leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ count, industry }),
    });
    const data = await res.json();
    setLeads((prev) => [...prev, ...data]);
    setLoading(false);
  }

  async function handleGenerate(count: number) {
    if (count === 5) {
      await generateLeads(5);
    } else if (count === 10) {
      // Razorpay Payment Flow
      const res = await fetch("/api/payment", { method: "POST" });
      const order = await res.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "LeadGen AI",
        description: "Generate 10 Premium Leads",
        order_id: order.id,
        handler: async function (response: any) {
          await generateLeads(10);
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    }
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold text-center mb-6"
      >
        🚀 AI Agent Lead Dashboard
      </motion.h1>

      {/* Industry Selector */}
      <div className="flex justify-center gap-4 mb-6">
        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="p-2 border rounded shadow"
        >
          <option value="realestate">Real Estate</option>
          <option value="tech">Tech</option>
        </select>

        <button
          onClick={() => handleGenerate(5)}
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow"
        >
          Generate 5 Leads (Free)
        </button>

        <button
          onClick={() => handleGenerate(10)}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
        >
          Generate 10 Leads (₹100)
        </button>
      </div>

      {/* Leads Table */}
      <motion.table
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full bg-white rounded shadow overflow-hidden"
      >
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Phone</th>
            <th className="p-3 text-left">Industry</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <motion.tr
              key={lead.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-3">{lead.name}</td>
              <td className="p-3">{lead.email}</td>
              <td className="p-3">{lead.phone}</td>
              <td className="p-3">{lead.industry}</td>
            </motion.tr>
          ))}
        </tbody>
      </motion.table>
    </div>
  );
}
