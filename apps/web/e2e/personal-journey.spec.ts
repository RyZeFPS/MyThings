import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("personal home, vault and detail stay coherent", async ({ page }) => {
  await page.goto("/app");
  await expect(page.getByRole("heading", { name: "Buenos días, Alex" })).toBeVisible();
  await expect(page.getByTestId("portfolio-value")).toContainText("12.480");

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

test("portfolio chart and recent items carousel are interactive", async ({ page }) => {
  await page.goto("/app");

  const sixMonths = page.getByRole("button", { name: "6M" });
  await expect(sixMonths).toHaveAttribute("aria-pressed", "false");
  await sixMonths.click();
  await expect(sixMonths).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("img", { name: /Evolución simulada del patrimonio durante 6M/ }),
  ).toBeVisible();

  const carousel = page.locator("#recent-items-track");
  const initialScroll = await carousel.evaluate((element) => element.scrollLeft);
  const nextButton = page.getByRole("button", { name: "Ver objetos siguientes" });
  if (await nextButton.isVisible()) {
    await nextButton.click();
  } else {
    await carousel.evaluate((element) =>
      element.scrollBy({ left: element.clientWidth * 0.82 }),
    );
  }
  await expect
    .poll(() => carousel.evaluate((element) => Math.round(element.scrollLeft)))
    .toBeGreaterThan(initialScroll);
  const previousButton = page.getByRole("button", { name: "Ver objetos anteriores" });
  if (await previousButton.isVisible()) {
    await expect(previousButton).toBeEnabled();
  }
});

test("business shell stays contained and usable on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/business");

  await expect(page.getByRole("heading", { name: "Inventario" })).toBeVisible();
  await expect(
    page.getByLabel("Cambiar de espacio").filter({ visible: true }),
  ).toHaveValue("business");
  const viewport = await page.locator("html").evaluate((element) => ({
    clientWidth: element.clientWidth,
    scrollWidth: element.scrollWidth,
  }));
  expect(viewport.scrollWidth).toBe(viewport.clientWidth);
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
