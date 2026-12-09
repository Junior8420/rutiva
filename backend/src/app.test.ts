import assert from "node:assert/strict";
import { describe, it } from "node:test";
import request from "supertest";
import { app } from "./app.js";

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
    const res = await request(app).get("/api/destinations").query({ categoria: "playas" });

    assert.equal(res.status, 200);
    assert.ok(res.body.length > 0);
    assert.ok(
      res.body.every((item: { category: string }) => item.category === "playas")
    );
  });

  it("GET /api/destinations/:slug devuelve detalle", async () => {
    const res = await request(app).get("/api/destinations/plaza-armas");

    assert.equal(res.status, 200);
    assert.equal(res.body.destination.slug, "plaza-armas");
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

  it("GET /api/routes devuelve rutas", async () => {
    const res = await request(app).get("/api/routes");

    assert.equal(res.status, 200);
    assert.ok(res.body.length > 0);
  });

  it("GET /api/routes/:slug devuelve detalle", async () => {
    const res = await request(app).get("/api/routes/aventura-cultural-catacaos");

    assert.equal(res.status, 200);
    assert.equal(res.body.route.slug, "aventura-cultural-catacaos");
    assert.ok(Array.isArray(res.body.detail?.stops));
  });

  it("GET /api/routes/:slug devuelve 404 si no existe", async () => {
    const res = await request(app).get("/api/routes/no-existe");

    assert.equal(res.status, 404);
    assert.equal(res.body.error.code, "NOT_FOUND");
  });

  it("Gestiona favoritos por usuario", async () => {
    const userId = "test-user";

    const empty = await request(app).get("/api/favorites").set("x-user-id", userId);
    assert.equal(empty.status, 200);
    assert.equal(empty.body.length, 0);

    const created = await request(app)
      .post("/api/favorites")
      .set("x-user-id", userId)
      .send({
        type: "destino",
        title: "Plaza de Armas de Piura",
        detail: "Piura centro",
        location: "Piura centro",
        image: "/images/rutiva/cultura.jpg",
        alt: "Plaza de Armas de Piura",
        meta: "4.9 · 214 · Gratis",
        rating: 4.9,
        reviews: 214,
        addedAt: 1,
        href: "/destinos/plaza-armas",
      });

    assert.equal(created.status, 201);
    assert.ok(created.body.id);

    const list = await request(app).get("/api/favorites").set("x-user-id", userId);
    assert.equal(list.status, 200);
    assert.equal(list.body.length, 1);
    assert.equal(list.body[0].title, "Plaza de Armas de Piura");

    const removed = await request(app)
      .delete(`/api/favorites/${created.body.id}`)
      .set("x-user-id", userId);

    assert.equal(removed.status, 204);

    const finalList = await request(app)
      .get("/api/favorites")
      .set("x-user-id", userId);

    assert.equal(finalList.status, 200);
    assert.equal(finalList.body.length, 0);
  });

  it("GET /ruta-inexistente devuelve 404", async () => {
    const res = await request(app).get("/api/ruta-inexistente");

    assert.equal(res.status, 404);
    assert.equal(res.body.error.code, "NOT_FOUND");
  });
});
