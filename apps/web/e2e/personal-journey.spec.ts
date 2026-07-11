import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("personal home, vault and detail stay coherent", async ({ page }) => {
  await page.goto("/app");
  await expect(page.getByRole("heading", { name: "Buenos días, Alex" })).toBeVisible();
  await expect(page.getByText(/12\.480/)).toBeVisible();

  await page.getByRole("link", { name: "Mis cosas" }).first().click();
  await page.getByRole("searchbox", { name: "Buscar en la bóveda" }).fill("Canon");
  await expect(page.getByText("Canon EOS R6", { exact: true })).toBeVisible();
  await page.getByText("Canon EOS R6", { exact: true }).click();
  await expect(page.getByRole("heading", { name: "Canon EOS R6" })).toBeVisible();
  await expect(page.getByText("Prestado a Marta")).toBeVisible();
});

test("manual add persists a private local item", async ({ page }) => {
  await page.goto("/app/things/new");
  await page.getByLabel("Nombre del objeto").fill("Sintetizador del estudio");
  await page.getByLabel("Marca (opcional)").fill("Korg");
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByLabel("Valor actual estimado en euros (opcional)").fill("450");
  await page.getByRole("button", { name: "Revisar" }).click();
  await page.getByRole("button", { name: "Guardar en mi bóveda" }).click();
  await expect(
    page.getByRole("heading", { name: "Sintetizador del estudio" }),
  ).toBeVisible();
  await expect(page.getByText("Privado", { exact: true })).toBeVisible();
});

test("key screens have no automatically detectable serious accessibility violations", async ({
  page,
}) => {
  for (const path of ["/app", "/app/things", "/app/things/new", "/business"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .disableRules(["color-contrast"])
      .analyze();
    expect(
      results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      ),
    ).toEqual([]);
  }
});
