from http.server import BaseHTTPRequestHandler
import html
import json
import os
import re
import urllib.request

import psycopg2


ALLOWED_TESTS = {"CAC", "CCTA", "CAC +CCTA"}
_HOSPITALS = {
    "Tenet Diagnostics": {"Jayanagar", "Indiranagar"},
    "Narayana Hospital": {"Banashakari"},
    "Bangalore Hospitals": {"Jayanagar / Basavanagudi", "Kengeri"},
    "Kanva Diagnostics": {"Rajajinagar", "Nagarbhavi", "Kormangala"},
    # old spelling kept so earlier form versions still work
    "Canva Diagnostics": {"Rajajinagar", "Nagarbhavi", "Kormangala"},
}
ALLOWED_HOSPITALS_BY_TEST = {test: _HOSPITALS for test in ALLOWED_TESTS}


def _post_resend(api_key: str, payload: dict) -> None:
    req = urllib.request.Request(
        "https://api.resend.com/emails",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "iambangalorean-register/1.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        resp.read()


def send_registration_emails(data: dict) -> None:
    api_key = os.environ.get("RESEND_API_KEY", "").strip()
    from_email = os.environ.get(
        "RESEND_FROM_EMAIL", "Hrdaya Siddhi <noreply@iambangalorean.com>"
    ).strip()
    admin_email = "lnrameshbs@gmail.com"

    if not api_key:
        print("RESEND_API_KEY missing; skipping emails.")
        return

    name = str(data.get("name", "")).strip()
    age = str(data.get("age", "")).strip()
    phone = str(data.get("phone", "")).strip()
    user_email = str(data.get("email", "")).strip()
    test_type = str(data.get("test", "")).strip()
    hospital = str(data.get("hospital", "")).strip()
    location = str(data.get("location", "")).strip()
    address = html.escape(str(data.get("address", "")).strip())
    referral = str(data.get("referral", "") or data.get("referred_by", "")).strip()
    other_referral = str(
        data.get("otherReferral", "") or data.get("other_referral", "")
    ).strip()
    referral_display = (
        f"{referral} ({other_referral})"
        if referral == "Other" and other_referral
        else referral
    )

    if user_email:
        user_html = f"""
        <h2>Hrdaya Siddhi Registration Confirmed</h2>
        <p>Dear {name},</p>
        <p>Thank you for registering for the Hrdaya Siddhi cardiac screening camp.</p>
        <ul>
          <li><strong>Test:</strong> {test_type}</li>
          <li><strong>Hospital:</strong> {hospital}</li>
          <li><strong>Location:</strong> {location}</li>
        </ul>
        <p>Warm regards,<br/>Team Hrdaya Siddhi (iambangalorean.com)</p>
        """
        try:
            _post_resend(
                api_key,
                {
                    "from": from_email,
                    "to": [user_email],
                    "subject": "Hrdaya Siddhi Registration Confirmation",
                    "html": user_html,
                },
            )
        except Exception as exc:
            print("Failed to send participant email:", exc)

    admin_html = f"""
    <h2>New Hrdaya Siddhi Registration</h2>
    <table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse;">
      <tr><th align="left">Full Name</th><td>{name}</td></tr>
      <tr><th align="left">Age</th><td>{age}</td></tr>
      <tr><th align="left">Phone</th><td>{phone}</td></tr>
      <tr><th align="left">Email</th><td>{user_email}</td></tr>
      <tr><th align="left">Address</th><td>{address}</td></tr>
      <tr><th align="left">Selected Test</th><td>{test_type}</td></tr>
      <tr><th align="left">Hospital</th><td>{hospital}</td></tr>
      <tr><th align="left">Location</th><td>{location}</td></tr>
      <tr><th align="left">Referral Source</th><td>{referral_display}</td></tr>
    </table>
    """
    try:
        payload = {
            "from": from_email,
            "to": [admin_email],
            "subject": f"New Registration: {name} - {test_type} ({hospital})",
            "html": admin_html,
        }
        if user_email:
            payload["reply_to"] = user_email
        _post_resend(api_key, payload)
    except Exception as exc:
        print("Failed to send admin email:", exc)


def save_registration_to_neon(data: dict) -> None:
    db_url = os.environ.get("DATABASE_URL", "").strip()
    if not db_url:
        raise RuntimeError("DATABASE_URL is not configured.")

    name = str(data.get("name", "")).strip()
    age_raw = data.get("age")
    phone = str(data.get("phone", "")).strip()
    email = str(data.get("email", "")).strip()
    test_type = str(data.get("test", "")).strip()
    hospital = str(data.get("hospital", "")).strip()
    location = str(data.get("location", "")).strip()
    address = re.sub(r"\s+", " ", str(data.get("address", ""))).strip()
    referral = str(data.get("referral", "") or data.get("referred_by", "")).strip()
    other_referral = str(
        data.get("otherReferral", "") or data.get("other_referral", "")
    ).strip()

    if not (10 <= len(address) <= 250) or not re.search(r"[A-Za-z]{3,}", address):
        raise ValueError("Please enter a valid address (10-250 characters).")

    if not name or not phone or not email or test_type not in ALLOWED_TESTS:
        raise ValueError("Please complete all required registration fields.")

    valid_locations = ALLOWED_HOSPITALS_BY_TEST.get(test_type, {}).get(hospital)
    if not valid_locations or location not in valid_locations:
        raise ValueError("Invalid hospital or location selection.")

    age = int(age_raw) if age_raw not in (None, "") else None
    raw_referral = (
        f"{referral} ({other_referral})"
        if referral == "Other" and other_referral
        else referral
    ).strip()
    referred_by_value = raw_referral or "Not specified"

    conn = psycopg2.connect(db_url)
    try:
        with conn:
            with conn.cursor() as cur:
                cur.execute(
                    "ALTER TABLE registrations ADD COLUMN IF NOT EXISTS address TEXT"
                )
                cur.execute(
                    """
                    INSERT INTO registrations (
                        name, age, phone, email, address, test, hospital, location,
                        referred_by
                    )
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
                    """,
                    (
                        name,
                        age,
                        phone,
                        email,
                        address,
                        test_type,
                        hospital,
                        location,
                        referred_by_value,
                    ),
                )
    finally:
        conn.close()


class handler(BaseHTTPRequestHandler):
    def _send_json(self, status_code: int, body: dict) -> None:
        encoded = json.dumps(body).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Content-Length", str(len(encoded)))
        self.end_headers()
        self.wfile.write(encoded)

    def do_OPTIONS(self) -> None:
        self._send_json(200, {"ok": True})

    def do_POST(self) -> None:
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
            raw_body = self.rfile.read(content_length).decode("utf-8")
            data = json.loads(raw_body) if raw_body else {}

            save_registration_to_neon(data)
            send_registration_emails(data)

            self._send_json(200, {"ok": True, "message": "Registration saved."})
        except ValueError as exc:
            self._send_json(400, {"ok": False, "error": str(exc)})
        except Exception as exc:
            print("Registration error:", exc)
            self._send_json(500, {"ok": False, "error": "Failed to process registration."})