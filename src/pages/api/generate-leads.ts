import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { count, industry } = req.body;
    const leads = [];

    for (let i = 0; i < count; i++) {
      const lead = await prisma.lead.create({
        data: {
          name: `Lead ${Math.random().toString(36).substring(7)}`,
          email: `lead${Date.now()}${i}@example.com`,
          phone: `+91${Math.floor(9000000000 + Math.random() * 1000000000)}`,
          industry,
        },
      });
      leads.push(lead);
    }

    res.status(200).json(leads);
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
