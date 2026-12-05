import json
import os
import re
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler
import psycopg2

try:
    from dotenv import load_dotenv
    load_dotenv(".env.local")
    load_dotenv(".env")
except ImportError:
    pass

HOSPITAL_LOCATIONS = {
    "Tenet Diagnostics": ["Jayanagar", "Sadashivya"],
    "Narayana Hospital": ["Banashakari"],
    "Canva Diagnostics": ["Rajajinagar", "Nagarbhavi", "Kormangala"],
}

ALLOWED_TESTS = {"CAC", "CCTA"}
ALLOWED_REFERRALS = {
    "Social Media",
    "WhatsApp",
    "Friends & Family",
    "Hospital Poster / Pamphlet",
}


def send_confirmation_email(name, age, phone, email, test, hospital, location):
    api_key = os.environ.get("RESEND_API_KEY")
    from_email = os.environ.get(
        "RESEND_FROM_EMAIL", "Hrdaya Siddhi <noreply@iambangalorean.com>"
    )
    if not api_key:
        print("RESEND_API_KEY is not configured; skipping email.")
        return False

    html_body = f"""
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden;">
      <div style="background-color: #1e3a8a; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">Hrdaya Siddhi – Registration Confirmed</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #cbd5e1;">Lions International District 317F &bull; I Am Bangalorean</p>
      </div>
      <div style="padding: 24px;">
        <p>Dear <strong>{name}</strong>,</p>
        <p>Thank you for registering for the <strong>Hrdaya Siddhi</strong> early cardiac screening awareness programme. Here are your submitted details:</p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Name</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">{name}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Age</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">{age}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Phone</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">{phone}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Test Selected</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">{test}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Hospital / Centre</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">{hospital}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Location</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">{location}</td></tr>
        </table>
        <p style="font-size: 13px; color: #475569; line-height: 1.5;">
          <strong>Note:</strong> Hrdaya Siddhi is an independent heart-health awareness initiative. Please consult a qualified physician before undergoing any screening or diagnostic procedure.
        </p>
      </div>
    </div>
    """

    payload = json.dumps(
        {
            "from": from_email,
            "to": [email],
            "subject": f"Hrdaya Siddhi Registration Confirmed – {test} ({hospital})",
            "html": html_body,
        }
    ).encode("utf-8")

    req = urllib.request.Request(
        "https://api.resend.com/emails",
        data=payload,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "iambangalorean-portal/1.0",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            return 200 <= resp.status < 300
    except urllib.error.HTTPError as err:
        print("Resend HTTP error:", err.code, err.read().decode("utf-8", errors="ignore"))
        return False
    except Exception as err:
        print("Resend request error:", err)
        return False


class handler(BaseHTTPRequestHandler):
    def _send_json(self, status_code, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Allow", "POST, OPTIONS")
        self.end_headers()

    def do_POST(self):
        conn = None
        cur = None
        try:
            content_length = int(self.headers.get("Content-Length", 0))
            raw_body = self.rfile.read(content_length) if content_length > 0 else b"{}"
            data = json.loads(raw_body.decode("utf-8"))

            if not isinstance(data, dict):
                self._send_json(400, {"error": "Invalid request payload."})
                return

            if not data.get("terms_accepted"):
                self._send_json(400, {"error": "You must accept the terms and conditions."})
                return

            name = str(data.get("name", "")).strip()
            if not re.fullmatch(r"[A-Za-z\s]{2,100}", name):
                self._send_json(400, {"error": "Invalid name. Use only letters and spaces (2-100 characters)."})
                return

            try:
                age = int(str(data.get("age", "")).strip())
            except (ValueError, TypeError):
                age = -1
            if age < 1 or age > 120:
                self._send_json(400, {"error": "Age must be a valid number between 1 and 120."})
                return

            phone_raw = str(data.get("phone", "")).strip()
            digits_only = re.sub(r"\D", "", phone_raw)
            if len(digits_only) != 10:
                self._send_json(400, {"error": "Phone number must be exactly 10 digits."})
                return
            phone = digits_only

            email = str(data.get("email", "")).strip()
            if not re.fullmatch(r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]{2,}", email):
                self._send_json(400, {"error": "Please enter a valid email address."})
                return

            test = str(data.get("test", "")).strip()
            if test not in ALLOWED_TESTS:
                self._send_json(400, {"error": "Invalid test selection."})
                return

            hospital = str(data.get("hospital", "")).strip()
            location = str(data.get("location", "")).strip()
            if location not in HOSPITAL_LOCATIONS.get(hospital, []):
                self._send_json(400, {"error": "Invalid hospital or location selection."})
                return

            referred_by_raw = str(data.get("referred_by", "")).strip()
            referred_by_other = str(data.get("referred_by_other", "")).strip()
            if referred_by_raw == "Other":
                if not referred_by_other:
                    self._send_json(400, {"error": "Please specify how you heard about the event."})
                    return
                referred_by = referred_by_other[:100]
            else:
                if referred_by_raw not in ALLOWED_REFERRALS:
                    self._send_json(400, {"error": "Invalid referral source."})
                    return
                referred_by = referred_by_raw

            database_url = os.environ.get("DATABASE_URL")
            if not database_url:
                self._send_json(500, {"error": "DATABASE_URL is not configured."})
                return

            conn = psycopg2.connect(database_url)
            cur = conn.cursor()
            cur.execute(
                """
                INSERT INTO registrations
                (name, age, phone, email, test, hospital, location, referred_by)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (name, age, phone, email, test, hospital, location, referred_by),
            )
            conn.commit()

            email_sent = send_confirmation_email(
                name=name,
                age=age,
                phone=phone,
                email=email,
                test=test,
                hospital=hospital,
                location=location,
            )

            self._send_json(
                200,
                {
                    "success": True,
                    "email_sent": email_sent,
                    "message": (
                        "Registration successful! A confirmation email has been sent."
                        if email_sent
                        else "Registration successful!"
                    ),
                },
            )

        except Exception as e:
            self._send_json(500, {"error": str(e)})
        finally:
            if cur:
                cur.close()
            if conn:
                conn.close()