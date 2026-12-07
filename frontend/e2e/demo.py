"""Browser smoke for a seeded, read-only demo behind the Next.js API rewrite."""

import os

from playwright.sync_api import expect, sync_playwright

FRONTEND = os.environ.get("E2E_FRONTEND_URL", "http://127.0.0.1:3000")
API = os.environ.get("E2E_API_URL", FRONTEND + "/api")


def main():
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.environ.get("E2E_CHROMIUM") or None,
            args=["--no-sandbox"],
        )
        try:
            context = browser.new_context()
            context.add_cookies([{"name": "language", "value": "en", "url": FRONTEND}])
            page = context.new_page()
            page.goto(FRONTEND + "/register/unused-token")
            page.wait_for_url("**/login")
            expect(page.get_by_role("link", name="Forgot password?")).to_have_count(0)

            page.goto(FRONTEND)
            expect(page.locator('a[href="/register"]')).to_have_count(0)
            page.get_by_role("button", name="Try the demo").first.click()
            page.wait_for_url("**/dashboard")
            expect(page.get_by_role("heading", name="ClientFlow Demo")).to_be_visible()
            expect(page.get_by_role("status")).to_have_text("Данные демонстрационной организации доступны для просмотра.")
            expect(page.get_by_role("button", name="Новый заказ")).to_have_count(0)
            assert context.request.get(API + "/auth/me").json()["email"] == "demo@example.com"

            page.goto(FRONTEND + "/orders")
            expect(page.get_by_role("button", name="Новый заказ")).to_have_count(0)
            expect(page.get_by_role("columnheader", name="Действия")).to_have_count(0)
            assert context.request.post(API + "/orders", data={}).status == 403

            page.goto(FRONTEND + "/settings")
            expect(page.locator("form")).to_have_count(0)
            assert context.request.delete(API + "/users/me", data={}).status == 403

            page.get_by_role("button", name="Выйти", exact=True).click()
            page.wait_for_url(FRONTEND + "/")
            assert context.request.get(API + "/auth/me").status == 401
        finally:
            browser.close()

    print("PASS: public demo quick sign-in, read-only workspace, protected account, sign-out")


if __name__ == "__main__":
    main()
