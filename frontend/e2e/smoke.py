"""Full-stack smoke test using test SMTP, Chromium and a dedicated demo DB."""

import os
import re
import time
from base64 import b64decode
from datetime import UTC, datetime, timedelta
from email import policy
from email.parser import BytesParser
from pathlib import Path
from queue import Empty, Queue
from uuid import uuid4

from aiosmtpd.controller import Controller
from playwright.sync_api import expect, sync_playwright

FRONTEND = os.environ.get("E2E_FRONTEND_URL", "http://127.0.0.1:3000")
API = os.environ.get("E2E_API_URL", "http://127.0.0.1:8100")
OUTPUT = Path(os.environ.get("E2E_SCREENSHOTS", "test-results/screenshots"))
PASSWORD = "Local-Test-Password-123!"
OUTBOX = Queue()


class TestMailer:
    async def handle_DATA(self, _server, _session, envelope):
        message = BytesParser(policy=policy.default).parsebytes(envelope.content)
        OUTBOX.put((envelope.rcpt_tos, message.get_body(preferencelist=("plain",)).get_content()))
        return "250 Message accepted"


def mail_link(recipient, path):
    deadline = time.monotonic() + 15
    while time.monotonic() < deadline:
        try:
            recipients, body = OUTBOX.get(timeout=max(0.1, deadline - time.monotonic()))
        except Empty:
            break
        match = re.search(re.escape(FRONTEND + path) + r"[A-Za-z0-9_-]+", body)
        if recipient in recipients and match:
            return match.group(0)
    raise AssertionError(f"No local SMTP message for {path}")


def screen(page, name):
    page.screenshot(path=OUTPUT / f"{name}.png", animations="disabled", full_page=name == "01-landing")


def submit(container):
    container.locator("button[type=submit]").click()


def register(page, email, name):
    page.goto(FRONTEND + "/register")
    form = page.locator("form")
    form.locator("[name=name]").fill(name)
    form.locator("[name=email]").fill(email)
    form.locator("[name=password]").fill(PASSWORD)
    confirm = form.locator("[name=confirm-password]")
    if confirm.count():
        confirm.fill(PASSWORD)
    submit(form)
    page.goto(mail_link(email, "/verify-email/"))
    form = page.locator("form")
    form.locator("[name=password]").fill(PASSWORD)
    submit(form)
    page.wait_for_url("**/dashboard")


def create_organization(page, name):
    page.goto(FRONTEND + "/organizations/new")
    form = page.locator("form")
    form.locator("[name=name]").fill(name)
    submit(form)
    page.wait_for_url("**/dashboard")
    expect(page.get_by_role("heading", name=name)).to_be_visible()


def create_client(page, name):
    page.goto(FRONTEND + "/clients")
    page.get_by_role("button", name="Add client").click()
    dialog = page.locator("dialog[open]")
    dialog.locator("[name=company-name]").fill(name)
    dialog.locator("[name=contact-name]").fill("Taylor Reed")
    dialog.locator("[name=email]").fill("contact@example.com")
    dialog.locator("[name=tel]").fill("+1 (415) 555-0101")
    dialog.locator("[name=notes]").fill("Quarterly reporting and onboarding.")
    submit(dialog)
    expect(page.get_by_role("link", name=name, exact=True)).to_be_visible()
    return int(page.get_by_role("link", name=name, exact=True).get_attribute("href").split("/")[-1])


def login(page, email, password=PASSWORD):
    page.goto(FRONTEND + "/login")
    form = page.locator("form")
    form.locator("[name=email]").fill(email)
    form.locator("[name=password]").fill(password)
    submit(form)
    page.wait_for_url("**/dashboard")


def load_demo_order(page, company, title, capture=False):
    page.get_by_role("button", name="New order", exact=True).click()
    dialog = page.locator("dialog[open]")
    dialog.locator("[name=title]").fill(title)
    dialog.locator("[name=description]").fill("Review the service brief and deliver the first milestone.")
    dialog.locator("[name=client_company_id]").select_option(str(company))
    dialog.locator("[name=deadline]").fill(str(datetime.now(UTC).date() + timedelta(days=10)))
    if capture:
        screen(page, "07-new-order")
    submit(dialog)
    order = page.get_by_role("link").filter(has_text=title)
    expect(order).to_be_visible()
    assert page.url.endswith("/dashboard")
    return order.get_attribute("href")


def scenario(browser):
    tag = uuid4().hex[:8]
    owner_email = f"owner-{tag}@example.com"
    staff_email = f"employee-{tag}@example.com"
    other_email = f"other-{tag}@example.com"
    english = {"name": "language", "value": "en", "url": FRONTEND}
    owner = browser.new_context(viewport={"width": 1440, "height": 1000})
    owner.add_cookies([english])
    page = owner.new_page()
    failures = []
    page.on("pageerror", lambda error: failures.append(str(error)))

    assert owner.request.get(FRONTEND + "/api/avatar?v=before-login").status == 401
    page.goto(FRONTEND)
    expect(page.get_by_role("button", name="Switch to dark theme")).to_be_visible()
    expect(page.locator("aside")).to_have_count(0)
    screen(page, "01-landing")
    page.get_by_role("button", name="Switch to dark theme").click()
    page.goto(FRONTEND + "/login")
    expect(page.get_by_role("button", name="Switch to light theme")).to_be_visible()
    page.get_by_role("button", name="Switch to light theme").click()
    expect(page.get_by_role("heading", name="Sign in to ClientFlow")).to_be_visible()
    screen(page, "02-login")

    register(page, owner_email, "Alex Morgan")
    page.goto(FRONTEND + "/login")
    page.wait_for_url("**/dashboard")
    page.get_by_role("button", name="Log out", exact=True).click()
    page.wait_for_url(FRONTEND + "/")
    page.goto(FRONTEND + "/login")
    endpoint = API + "/auth/login"
    page.route(endpoint, lambda route: route.abort())
    login_form = page.locator("form")
    login_form.locator("[name=email]").fill(owner_email)
    login_form.locator("[name=password]").fill(PASSWORD)
    submit(login_form)
    expect(login_form.get_by_role("alert")).to_have_text("Could not reach the server. Please try again.")
    page.unroute(endpoint)
    login(page, owner_email)
    session = next(cookie for cookie in owner.cookies() if cookie["name"] == "session_token")
    assert session["httpOnly"] and session["sameSite"] == "Lax"
    private_response = owner.request.get(API + "/auth/me")
    assert private_response.ok and "no-store" in private_response.headers["cache-control"]
    assert owner.request.post(
        API + "/organizations", data={"name": "Rejected origin"},
        headers={"Origin": "https://outside.invalid"},
    ).status == 403

    avatar_png = b64decode(
        "iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAIAAAAmkwkpAAAAFElEQVR4nGN0k6tggAEmBiSAmwMAK8oA5HbbiCMAAAAASUVORK5CYII="
    )
    uploaded = owner.request.put(API + "/users/me/avatar", multipart={
        "file": {"name": "avatar.png", "mimeType": "image/png", "buffer": avatar_png},
    })
    assert uploaded.ok
    avatar = owner.request.get(FRONTEND + "/api/avatar?v=uploaded")
    assert avatar.ok and avatar.headers["content-type"] == "image/jpeg"
    assert avatar.headers["etag"] == "uploaded"
    assert avatar.body().startswith(b"\xff\xd8")
    create_organization(page, "Aurora Studio")
    company = create_client(page, "Northstar Logistics")
    create_client(page, "Atlas Supply")
    screen(page, "04-clients")

    page.goto(FRONTEND + f"/clients/{company}")
    page.get_by_role("button", name="Edit", exact=True).click()
    dialog = page.locator("dialog[open]")
    dialog.locator("[name=notes]").fill("Renewal briefing and quarterly reporting.")
    submit(dialog)
    expect(page.get_by_role("definition").filter(has_text="Renewal briefing and quarterly reporting.")).to_be_visible()

    page.goto(FRONTEND + "/dashboard")
    title = "Customer portal onboarding"
    order_path = load_demo_order(page, company, title, capture=True)
    load_demo_order(page, company, "Operations dashboard review")
    owner_id = owner.request.get(API + "/auth/me").json()["id"]
    archive_candidate = owner.request.post(API + "/orders", data={
        "client_company_id": company, "title": "Previous contract handoff", "status": "Completed",
    })
    assert archive_candidate.ok
    assert owner.request.patch(API + f"/orders/{archive_candidate.json()['id']}", data={"is_archived": True}).ok
    archived_orders = owner.request.get(API + "/orders?archived=true").json()
    assert [order["id"] for order in archived_orders] == [archive_candidate.json()["id"]]
    for sample in (
        {"title": "Verify implementation brief", "status": "In Progress", "assignee_id": owner_id,
         "due_date": str(datetime.now(UTC).date() - timedelta(days=1))},
        {"title": "Summer service review", "status": "Completed"},
    ):
        assert owner.request.post(API + "/orders", data={"client_company_id": company, **sample}).ok
    page.reload()
    expect(page.get_by_role("link", name="Overdue 1")).to_be_visible()
    expect(page.get_by_role("heading", name="Assigned to me")).to_be_visible()
    screen(page, "03-dashboard")
    order_id = int(order_path.split("/")[-1])

    page.goto(FRONTEND + "/employees")
    page.get_by_role("button", name="Invite employee").click()
    dialog = page.locator("dialog[open]")
    dialog.locator("[name=email]").fill(staff_email)
    submit(dialog)
    invite_url = mail_link(staff_email, "/register/")
    page.get_by_role("button", name="Close", exact=True).click()

    employee = browser.new_context(viewport={"width": 1440, "height": 1000})
    employee.add_cookies([english])
    colleague = employee.new_page()
    colleague.goto(invite_url)
    invite_form = colleague.locator("form")
    invite_form.locator("[name=name]").fill("Taylor Reed")
    invite_form.locator("[name=password]").fill(PASSWORD)
    invite_form.locator("[name=confirm-password]").fill(PASSWORD)
    submit(invite_form)
    colleague.wait_for_url("**/dashboard")
    assert employee.request.get(API + "/auth/me").json()["role"] == "Employee"
    page.reload()
    expect(page.get_by_text("Taylor Reed", exact=True)).to_be_visible()
    screen(page, "09-employees")

    page.goto(FRONTEND + order_path)
    page.get_by_role("button", name="Edit", exact=True).click()
    dialog = page.locator("dialog[open]")
    dialog.locator("[name=status]").select_option("In Progress")
    dialog.locator("[name=assignee_id]").select_option(label="Taylor Reed")
    submit(dialog)
    expect(page.get_by_role("definition").filter(has_text="Taylor Reed")).to_be_visible()
    expect(page.locator("header span").get_by_text("In progress", exact=True)).to_be_visible()
    screen(page, "06-order-detail")

    colleague.goto(FRONTEND + "/notifications")
    expect(colleague.get_by_text("1 unread", exact=True)).to_be_visible()
    expect(colleague.get_by_text("New order assigned", exact=True)).to_be_visible()
    screen(colleague, "10-notifications")
    colleague.get_by_role("button", name="Mark as read").click()
    expect(colleague.get_by_text("0 unread", exact=True)).to_be_visible()
    colleague.get_by_role("link", name="Open order", exact=True).click()
    expect(colleague.get_by_role("heading", name=title)).to_be_visible()

    page.goto(FRONTEND + "/orders")
    screen(page, "05-orders")
    row = page.get_by_role("row").filter(has_text=title)
    row.get_by_role("button", name="Archive", exact=True).click()
    expect(row).to_have_count(0)
    page.goto(FRONTEND + "/archive")
    row = page.get_by_role("row").filter(has_text=title)
    expect(row).to_be_visible()
    screen(page, "08-archive")
    row.get_by_role("button", name="Restore", exact=True).click()
    expect(row).to_have_count(0)

    page.goto(FRONTEND + "/settings")
    screen(page, "11-settings-light")
    page.locator("select[name=date_format]").select_option("YYYY-MM-DD")
    page.locator("[name=notify_email]").uncheck()
    submit(page.locator("form").filter(has=page.locator("[name=date_format]")))
    expect(page.locator("[name=date_format]")).to_have_value("YYYY-MM-DD")
    page.wait_for_function("document.querySelector('[name=notify_email]').defaultChecked === false")
    page.get_by_role("button", name="Dark", exact=True).click()
    expect(page.locator(".theme-dark")).to_have_count(1)
    page.goto(FRONTEND + "/dashboard")
    expect(page.locator(".theme-dark")).to_have_count(1)
    screen(page, "12-dark-dashboard")
    page.set_viewport_size({"width": 390, "height": 844})
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    screen(page, "13-mobile")

    other = browser.new_context()
    other.add_cookies([english])
    outsider = other.new_page()
    register(outsider, other_email, "Casey Wells")
    create_organization(outsider, "Boreal Operations")
    own_client = create_client(outsider, "Boreal Customer")
    for path, payload in [
        (f"/client_companies/{company}", {"name": "Changed"}),
        (f"/orders/{order_id}", {"is_archived": True}),
    ]:
        assert other.request.get(API + path).status == 404
        assert other.request.patch(API + path, data=payload).status == 404
        assert other.request.delete(API + path).status == 404
    assert other.request.post(API + "/orders", data={"client_company_id": company, "title": "Different workspace"}).status == 404
    assert [record["id"] for record in other.request.get(API + "/client_companies").json()] == [own_client]
    assert other.request.get(API + "/orders").json() == []

    page.get_by_role("button", name="Log out", exact=True).click()
    page.wait_for_url(FRONTEND + "/")
    assert owner.request.get(API + "/auth/me").status == 401
    page.goto(FRONTEND + "/dashboard")
    page.wait_for_url("**/login")
    expect(page.get_by_role("button", name="Switch to dark theme")).to_be_visible()
    page.get_by_role("button", name="ru", exact=True).click()
    expect(page.get_by_role("heading", name="Вход в ClientFlow")).to_be_visible()
    page.get_by_role("button", name="en", exact=True).click()
    expect(page.get_by_role("heading", name="Sign in to ClientFlow")).to_be_visible()
    page.goto(FRONTEND + "/forgot-password")
    reset_form = page.locator("form")
    reset_form.locator("[name=email]").fill(owner_email)
    submit(reset_form)
    page.goto(mail_link(owner_email, "/reset-password/"))
    new_password = PASSWORD + "-updated"
    reset_form = page.locator("form")
    reset_form.locator("[name=password]").fill(new_password)
    reset_form.locator("[name=repeat]").fill(new_password)
    submit(reset_form)
    expect(page.get_by_text("Password changed. Sign in with the new password.")).to_be_visible()

    login(page, owner_email, new_password)
    page.goto(FRONTEND + "/settings")
    new_email = f"owner-confirmed-{tag}@example.com"
    email_form = page.locator("form").filter(has=page.locator("input[name=newValue][type=email]"))
    email_form.locator("[name=currentPassword]").fill(new_password)
    email_form.locator("[name=newValue]").fill(new_email)
    submit(email_form)
    expect(page.get_by_text(f"Waiting for the new address confirmation · {new_email}")).to_be_visible()
    page.goto(mail_link(new_email, "/confirm-email/"))
    page.get_by_role("button", name="Confirm", exact=True).click()
    expect(page.get_by_text("Address confirmed. Sign in again to continue.")).to_be_visible()
    assert owner.request.get(API + "/auth/me").status == 401
    login(page, new_email, new_password)
    assert not failures, failures
    print("PASS: public pages, registration and login, companies, Dashboard order creation, editing, invitation, assignment, notification, archive and restore, preferences, logout, organization isolation, network errors, password reset and email change")


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    smtp = Controller(TestMailer(), hostname="127.0.0.1", port=int(os.environ.get("E2E_SMTP_PORT", "11025")))
    smtp.start()
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(
                executable_path=os.environ.get("E2E_CHROMIUM") or None,
                args=["--no-sandbox"],
            )
            try:
                scenario(browser)
            finally:
                browser.close()
    finally:
        smtp.stop()


if __name__ == "__main__":
    main()
