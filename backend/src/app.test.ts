import assert from "node:assert/strict";
import express from "express";
import { describe, it } from "node:test";
import request from "supertest";
import { createApp } from "./app.js";
import { createAuthMiddleware, type VerifyToken } from "./lib/auth.js";

const TEST_USER = "user-test-1";
const OTHER_USER = "user-test-2";
const SUPABASE_ISSUER = "https://vwxhdhjhkjlbflhxwubc.supabase.co/auth/v1";

const tokenFor = (
  sub: string,
  claims: { aud?: string; iss?: string } = {}
): string => {
  const encode = (value: unknown) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const header = { alg: "none", typ: "JWT" };
  const payload = {
    sub,
    aud: claims.aud ?? "authenticated",
    iss: claims.iss ?? SUPABASE_ISSUER,
    role: "authenticated",
  };
  return `${encode(header)}.${encode(payload)}.firma-de-prueba`;
};

/**
 * Verificador stub: decodifica el payload y valida claims básicos, sin firmar
 * ni tocar Supabase. Así los tests no hacen llamadas a la red.
 */
const stubVerify: VerifyToken = async (token) => {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Token malformado");

  try {
    const payload = JSON.parse(
      Buffer.from(parts[1], "base64url").toString("utf8")
    ) as { sub?: unknown; aud?: unknown; iss?: unknown };

    if (typeof payload.sub !== "string" || payload.sub.length === 0) {
      throw new Error("Token sin sub");
    }
    if (payload.aud !== "authenticated" || payload.iss !== SUPABASE_ISSUER) {
      throw new Error("Claims no válidos para el stub");
    }
    return { sub: payload.sub };
  } catch {
    throw new Error("Token no válido para el stub");
  }
};

const app = createApp({ verifyToken: stubVerify });
const bearer = (sub: string) => `Bearer ${tokenFor(sub)}`;

const favoritePayload = {
  type: "destino",
  title: "Plaza de Armas de Piura",
  detail: "Piura centro",
  location: "Piura centro",
  image: "/images/rutiva/cultura.jpg",
  alt: "Plaza de Armas de Piura",
  meta: "4.9 · 214 · Gratis",
  rating: 4.9,
  reviews: 214,
  href: "/destinos/plaza-armas",
};

describe("Rutiva backend", () => {
  it("GET /api/health responde ok", async () => {
    const res = await request(app).get("/api/health");

    assert.equal(res.status, 200);
    assert.equal(res.body.status, "ok");
    assert.equal(res.body.service, "rutiva-backend");
    assert.equal(res.body.storage, "in-memory");
  });

  it("GET /api/destinations devuelve la lista completa", async () => {
    const res = await request(app).get("/api/destinations");

    assert.equal(res.status, 200);
    assert.ok(Array.isArray(res.body));
    assert.ok(res.body.length > 0);
  });

  it("GET /api/destinations filtra por categoria", async () => {
    const res = await request(app)
      .get("/api/destinations")
      .query({ categoria: "playas" });

    assert.equal(res.status, 200);
    assert.ok(res.body.length > 0);
    assert.ok(
      res.body.every((item: { category: string }) => item.category === "playas")
    );
  });

  it("GET /api/destinations/:slug devuelve detalle", async () => {
    const res = await request(app).get("/api/destinations/plaza-armas-piura");

    assert.equal(res.status, 200);
    assert.equal(res.body.destination.slug, "plaza-armas-piura");
    assert.ok(Array.isArray(res.body.detail?.stops));
  });

  it("GET /api/destinations/:slug devuelve 404 si no existe", async () => {
    const res = await request(app).get("/api/destinations/no-existe");

    assert.equal(res.status, 404);
    assert.equal(res.body.error.code, "NOT_FOUND");
  });

  it("GET /api/businesses devuelve negocios", async () => {
    const res = await request(app).get("/api/businesses");

    assert.equal(res.status, 200);
    assert.ok(res.body.length > 0);
  });

  it("GET /api/content/posts devuelve publicaciones", async () => {
    const res = await request(app).get("/api/content/posts");

    assert.equal(res.status, 200);
    assert.ok(res.body.length > 0);
  });

  it("POST /api/content/posts requiere token y crea publicación", async () => {
    const noToken = await request(app)
      .post("/api/content/posts")
      .send({ text: "Sin token" });

    assert.equal(noToken.status, 401);

    const res = await request(app)
      .post("/api/content/posts")
      .set("Authorization", bearer(TEST_USER))
      .send({ text: "Publicación de prueba desde el test", tags: ["qa"] });

    assert.equal(res.status, 201);
    assert.equal(res.body.text, "Publicación de prueba desde el test");
    assert.equal(res.body.kind, "comunidad");
    assert.equal(res.body.userId, TEST_USER);
    assert.equal(res.body.author, "Viajero");

    const list = await request(app).get("/api/content/posts");
    assert.equal(list.status, 200);
    assert.ok(list.body.some((post: { id: string }) => post.id === res.body.id));
  });

  it("GET /api/routes devuelve rutas", async () => {
    const res = await request(app).get("/api/routes");

    assert.equal(res.status, 200);
    assert.ok(res.body.length > 0);
  });

  it("GET /api/routes/:slug devuelve detalle", async () => {
    const res = await request(app).get(
      "/api/routes/piura-centro-catacaos-narihuala"
    );

    assert.equal(res.status, 200);
    assert.equal(res.body.route.slug, "piura-centro-catacaos-narihuala");
    assert.ok(Array.isArray(res.body.detail?.stops));
  });

  it("GET /api/routes/:slug devuelve 404 si no existe", async () => {
    const res = await request(app).get("/api/routes/no-existe");

    assert.equal(res.status, 404);
    assert.equal(res.body.error.code, "NOT_FOUND");
  });

  describe("Favoritos con autenticación", () => {
    it("GET /api/favorites sin token devuelve 401", async () => {
      const res = await request(app).get("/api/favorites");

      assert.equal(res.status, 401);
      assert.equal(res.body.error.code, "UNAUTHORIZED");
    });

    it("rechaza tokens basura o con claims inválidos con 401", async () => {
      const invalidTokens = [
        "Bearer",
        "Bearer not-a-jwt",
        "Bearer aaa.bbb.ccc",
        `Bearer ${tokenFor(TEST_USER, { aud: "otro" })}`,
        `Bearer ${tokenFor(TEST_USER, { iss: "https://evil.example.auth/v1" })}`,
      ];

      for (const header of invalidTokens) {
        const res = await request(app)
          .get("/api/favorites")
          .set("Authorization", header);

        assert.equal(res.status, 401, `esperaba 401 para ${header}`);
        assert.equal(res.body.error.code, "UNAUTHORIZED");
      }
    });

    it("POST /api/favorites con token basura devuelve 401 y no crea", async () => {
      const res = await request(app)
        .post("/api/favorites")
        .set("Authorization", "Bearer no-es-un-jwt")
        .send(favoritePayload);

      assert.equal(res.status, 401);
      assert.equal(res.body.error.code, "UNAUTHORIZED");

      const list = await request(app)
        .get("/api/favorites")
        .set("Authorization", bearer(TEST_USER));
      assert.equal(list.status, 200);
      assert.equal(list.body.length, 0);
    });

    it("DELETE /api/favorites/:id sin token devuelve 401", async () => {
      const res = await request(app).delete("/api/favorites/algun-id");

      assert.equal(res.status, 401);
      assert.equal(res.body.error.code, "UNAUTHORIZED");
    });

    it("Gestiona favoritos del usuario del token", async () => {
      const empty = await request(app)
        .get("/api/favorites")
        .set("Authorization", bearer(TEST_USER));
      assert.equal(empty.status, 200);
      assert.equal(empty.body.length, 0);

      const created = await request(app)
        .post("/api/favorites")
        .set("Authorization", bearer(TEST_USER))
        .send(favoritePayload);

      assert.equal(created.status, 201);
      assert.ok(created.body.id);

      const list = await request(app)
        .get("/api/favorites")
        .set("Authorization", bearer(TEST_USER));
      assert.equal(list.status, 200);
      assert.equal(list.body.length, 1);
      assert.equal(list.body[0].title, "Plaza de Armas de Piura");

      // x-user-id no se respeta: el usuario lo define el token.
      const impostor = await request(app)
        .get("/api/favorites")
        .set("Authorization", bearer(OTHER_USER))
        .set("x-user-id", TEST_USER);
      assert.equal(impostor.status, 200);
      assert.equal(impostor.body.length, 0);

      const removed = await request(app)
        .delete(`/api/favorites/${created.body.id}`)
        .set("Authorization", bearer(TEST_USER));
      assert.equal(removed.status, 204);

      const finalList = await request(app)
        .get("/api/favorites")
        .set("Authorization", bearer(TEST_USER));
      assert.equal(finalList.status, 200);
      assert.equal(finalList.body.length, 0);
    });

    it("Crea el favorito bajo el usuario del token, no bajo x-user-id", async () => {
      const created = await request(app)
        .post("/api/favorites")
        .set("Authorization", bearer(OTHER_USER))
        .set("x-user-id", TEST_USER)
        .send({ ...favoritePayload, title: "Favorito de otro usuario" });

      assert.equal(created.status, 201);

      const asOwner = await request(app)
        .get("/api/favorites")
        .set("Authorization", bearer(OTHER_USER));
      assert.equal(asOwner.status, 200);
      assert.equal(asOwner.body.length, 1);
      assert.equal(asOwner.body[0].title, "Favorito de otro usuario");

      const asImpostor = await request(app)
        .get("/api/favorites")
        .set("Authorization", bearer(TEST_USER))
        .set("x-user-id", OTHER_USER);
      assert.equal(asImpostor.status, 200);
      assert.equal(asImpostor.body.length, 0);

      await request(app)
        .delete(`/api/favorites/${created.body.id}`)
        .set("Authorization", bearer(OTHER_USER));
    });

    it("optionalAuth identifica al usuario y no falla sin token", async () => {
      const probe = express();
      probe.get(
        "/",
        createAuthMiddleware(stubVerify).optionalAuth,
        (req, res) => {
          res.json({ userId: req.userId ?? null });
        }
      );

      const anon = await request(probe).get("/");
      assert.equal(anon.status, 200);
      assert.equal(anon.body.userId, null);

      const authed = await request(probe)
        .get("/")
        .set("Authorization", bearer(TEST_USER));
      assert.equal(authed.status, 200);
      assert.equal(authed.body.userId, TEST_USER);

      const garbage = await request(probe)
        .get("/")
        .set("Authorization", "Bearer basura");
      assert.equal(garbage.status, 200);
      assert.equal(garbage.body.userId, null);
    });
  });

  describe("Leads de negocios", () => {
    const leadPayload = {
      business_name: "Café Chabé",
      category: "Restaurante",
      contact_email: "hola@cafechabe.pe",
      whatsapp: "+51 999 000 000",
      description: "Café de especialidad y repostería artesanal.",
    };

    it("POST /api/business-leads acepta una solicitud válida", async () => {
      const res = await request(app).post("/api/business-leads").send(leadPayload);

      assert.equal(res.status, 201);
      assert.ok(res.body.id);
      assert.equal(res.body.business_name, "Café Chabé");
      assert.equal(res.body.category, "Restaurante");
      assert.equal(res.body.contact_email, "hola@cafechabe.pe");
      assert.equal(res.body.whatsapp, "+51 999 000 000");
      assert.equal(res.body.status, "nuevo");
      assert.ok(!Number.isNaN(Date.parse(res.body.created_at)));
    });

    it("POST /api/business-leads acepta campos opcionales vacíos como null", async () => {
      const res = await request(app)
        .post("/api/business-leads")
        .send({
          business_name: "Mercado prueba",
          category: "Turismo",
          contact_email: "tour@prueba.pe",
          whatsapp: "",
          description: "",
        });

      assert.equal(res.status, 201);
      assert.equal(res.body.whatsapp, null);
      assert.equal(res.body.description, null);
      assert.equal(res.body.status, "nuevo");
    });

    it("POST /api/business-leads valida correo y campos obligatorios con 400", async () => {
      const invalid = await request(app)
        .post("/api/business-leads")
        .send({ ...leadPayload, contact_email: "no-es-correo" });
      assert.equal(invalid.status, 400);
      assert.equal(invalid.body.error.code, "VALIDATION");
      assert.ok(
        invalid.body.error.details.some(
          (detail: { path: string }) => detail.path === "contact_email"
        )
      );

      const missing = await request(app)
        .post("/api/business-leads")
        .send({ category: "Restaurante", contact_email: "a@b.pe" });
      assert.equal(missing.status, 400);
      assert.equal(missing.body.error.code, "VALIDATION");
      assert.ok(
        missing.body.error.details.some(
          (detail: { path: string }) => detail.path === "business_name"
        )
      );
    });
  });


  describe("Reseñas de destinos", () => {
    const REVIEW_SLUG = "plaza-armas-piura";
    const REVIEW_USER = "user-reviews-test-1";

    it("GET /api/destinations/:slug/reviews es público", async () => {
      const res = await request(app).get(`/api/destinations/${REVIEW_SLUG}/reviews`);
      assert.equal(res.status, 200);
      assert.ok(Array.isArray(res.body));
    });

    it("POST de reseña sin token devuelve 401", async () => {
      const res = await request(app)
        .post(`/api/destinations/${REVIEW_SLUG}/reviews`)
        .send({ rating: 5, body: "Un lugar muy bonito." });
      assert.equal(res.status, 401);
    });

    it("POST con rating fuera de rango devuelve 400", async () => {
      const res = await request(app)
        .post(`/api/destinations/${REVIEW_SLUG}/reviews`)
        .set("Authorization", bearer(REVIEW_USER))
        .send({ rating: 9, body: "Un lugar muy bonito." });
      assert.equal(res.status, 400);
      assert.equal(res.body.error.code, "VALIDATION");
    });

    it("POST con texto muy corto devuelve 400", async () => {
      const res = await request(app)
        .post(`/api/destinations/${REVIEW_SLUG}/reviews`)
        .set("Authorization", bearer(REVIEW_USER))
        .send({ rating: 4, body: "cort" });
      assert.equal(res.status, 400);
    });

    it("POST de slug inexistente devuelve 404", async () => {
      const res = await request(app)
        .post("/api/destinations/slug-que-no-existe/reviews")
        .set("Authorization", bearer(REVIEW_USER))
        .send({ rating: 4, body: "Reseña para destino inexistente." });
      assert.equal(res.status, 404);
    });

    it("Crea y actualiza la reseña del usuario del token", async () => {
      const created = await request(app)
        .post(`/api/destinations/${REVIEW_SLUG}/reviews`)
        .set("Authorization", bearer(REVIEW_USER))
        .send({ rating: 5, body: "Reseña de prueba automatica: la plaza es hermosa." });
      assert.equal(created.status, 201);
      assert.equal(created.body.rating, 5);

      const updated = await request(app)
        .post(`/api/destinations/${REVIEW_SLUG}/reviews`)
        .set("Authorization", bearer(REVIEW_USER))
        .send({ rating: 4, body: "Reseña de prueba automatica actualizada." });
      assert.equal(updated.status, 201);
      assert.equal(updated.body.rating, 4);

      const list = await request(app).get(`/api/destinations/${REVIEW_SLUG}/reviews`);
      const mine = list.body.filter(
        (review: { body: string }) =>
          review.body.includes("Reseña de prueba automatica")
      );
      assert.equal(mine.length, 1);
      assert.equal(mine[0].rating, 4);
    });
  });

  it("GET /ruta-inexistente devuelve 404", async () => {
    const res = await request(app).get("/api/ruta-inexistente");

    assert.equal(res.status, 404);
    assert.equal(res.body.error.code, "NOT_FOUND");
  });
});