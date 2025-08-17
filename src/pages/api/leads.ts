import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { name, email, phone, industry } = req.body;

    if (!name || !email || !phone || !industry) {
      return res.status(400).json({ error: "All fields are required" });
    }

    try {
      const lead = await prisma.lead.create({
        data: { name, email, phone, industry },
      });
      return res.status(200).json(lead);
    } catch (error) {
      console.error("Error creating lead:", error);
      return res.status(500).json({ error: "Failed to create lead" });
    }
  }

  if (req.method === "GET") {
    try {
      const leads = await prisma.lead.findMany({
        orderBy: { createdAt: "desc" },
      });
      return res.status(200).json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      return res.status(500).json({ error: "Failed to fetch leads" });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
