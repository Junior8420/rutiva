import { randomUUID } from "node:crypto";
import { getPool, hasDatabase } from "../lib/db.js";
import { ApiError } from "../lib/errors.js";

export type BusinessLead = {
  id: string;
  business_name: string;
  category: string;
  contact_email: string;
  whatsapp: string | null;
  description: string | null;
  status: string;
  created_at: string;
};

type BusinessLeadRow = {
  id: string;
  business_name: string;
  category: string;
  contact_email: string;
  whatsapp: string | null;
  description: string | null;
  status: string;
  created_at: Date | string;
};

// Lista en memoria vacía: los lead se guardan en PostgreSQL en producción.
// En tests (NODE_ENV=test) se usa memoria para no necesitar la base.
const memoryLeads: BusinessLead[] = [];

function mapLead(row: BusinessLeadRow): BusinessLead {
  return {
    id: row.id,
    business_name: row.business_name,
    category: row.category,
    contact_email: row.contact_email,
    whatsapp: row.whatsapp,
    description: row.description,
    status: row.status,
    created_at:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : row.created_at,
  };
}

export const businessLeadsRepository = {
  async create(input: {
    business_name: string;
    category: string;
    contact_email: string;
    whatsapp: string | null;
    description: string | null;
  }): Promise<BusinessLead> {
    if (!hasDatabase()) {
      if (process.env.NODE_ENV === "production") {
        throw new ApiError(
          503,
          "STORAGE_UNAVAILABLE",
          "Base de datos no disponible; escritura deshabilitada"
        );
      }

      const lead: BusinessLead = {
        id: randomUUID(),
        ...input,
        status: "nuevo",
        created_at: new Date().toISOString(),
      };
      memoryLeads.push(lead);
      return lead;
    }

    const pool = getPool();
    const result = await pool.query<BusinessLeadRow>(
      `insert into business_leads
        (business_name, category, contact_email, whatsapp, description)
       values ($1, $2, $3, $4, $5)
       returning *`,
      [
        input.business_name,
        input.category,
        input.contact_email,
        input.whatsapp,
        input.description,
      ]
    );

    return mapLead(result.rows[0]);
  },
};