import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const pages = ["/", "/work", "/writing"]
const widths = [320, 390, 600, 820, 960, 1024, 1280, 1920]

for (const path of pages) {
  test(`${path} fits every screen width`, async ({ page }) => {
    await page.goto(path)
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 })
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(extra, `at ${width} pixels`).toBeLessThanOrEqual(0)
      const cut = await page.evaluate(
        () => [...document.querySelectorAll(".row, .chip, .button")].filter((e) => e.scrollWidth > e.clientWidth + 1).length,
      )
      expect(cut, `cut text at ${width} pixels`).toBe(0)
    }
  })

  for (const width of [320, 1280]) {
    test(`${path} has no accessibility faults at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(path)
      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([])
    })
  }

  test(`${path} opens without errors`, async ({ page }) => {
    const errors: string[] = []
    page.on("pageerror", (e) => errors.push(e.message))
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()))
    await page.goto(path)
    await page.waitForLoadState("networkidle")
    expect(errors).toEqual([])
  })
}

test("the card opens on hover and keeps its size", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/")
  const card = page.locator(".card").first()
  const text = card.locator(".row-text").first()
  await expect(text).toHaveCSS("opacity", "0")
  const height = await card.evaluate((e) => (e as HTMLElement).offsetHeight)
  await card.hover()
  await expect(text).toHaveCSS("opacity", "1")
  expect(await card.evaluate((e) => (e as HTMLElement).offsetHeight)).toBe(height)
})

test("keyboard focus opens the card", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto("/")
  await page.getByRole("link", { name: "Say hello" }).focus()
  await page.keyboard.press("Tab")
  await expect(page.getByRole("link", { name: "Tilly: see the code" })).toBeFocused()
  await expect(page.locator(".card").first().locator(".row-text").first()).toHaveCSS("opacity", "1")
})

test.describe("touch", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 1180, height: 820 } })
  test("card texts are visible without hover", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator(".row-text").first()).toHaveCSS("opacity", "1")
  })
})

test("menu, See all and old addresses go to the right pages", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "Work", exact: true }).click()
  await expect(page).toHaveURL("/work")
  await expect(page.getByRole("link", { name: "Work", exact: true })).toHaveAttribute("aria-current", "page")
  await page.getByRole("link", { name: "Skills" }).click()
  await expect(page).toHaveURL("/#skills")
  await expect(page.locator("#skills")).toBeInViewport()
  await page.goto("/")
  await page.getByRole("link", { name: "See all articles" }).click()
  await expect(page).toHaveURL("/writing")
  for (const [from, to] of [["/about", "/"], ["/case-studies", "/writing"], ["/use-cases", "/work"]]) {
    await page.goto(from)
    await expect(page).toHaveURL(to)
  }
  expect((await page.goto("/nothing-here"))?.status()).toBe(404)
})

test("search and counts", async ({ page }) => {
  await page.goto("/work")
  await expect(page.locator(".row")).toHaveCount(20)
  await expect(page.getByText("Projects (20)")).toBeVisible()
  await page.getByRole("searchbox").fill("python")
  await expect(page.locator(".list-status")).toHaveText("1 project found")
  await page.getByRole("searchbox").fill("zzz")
  await expect(page.locator(".list-status")).toContainText("Nothing found")
  await page.getByRole("link", { name: "Writing (32)" }).click()
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Everything I've written")
  await expect(page.locator(".row")).toHaveCount(32)
})

test("skills and copy email", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")
  await page.getByRole("button", { name: "Docker" }).click()
  await expect(page.locator(".skill-use")).toContainText("It packages Tilly")
  await page.getByRole("button", { name: "Copy email" }).click()
  await expect(page.getByText("Email address copied")).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("ayomideb007@gmail.com")
})
