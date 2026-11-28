"""
==============================================================================
NAVEENKUMAR S. - PORTFOLIO CONTACT & INQUIRY ROUTER (FASTAPI)
==============================================================================
Deliverable 3: Python + FastAPI Backend Endpoint (Self-Hosted Option)
Provides high-performance async inquiry reception, Pydantic validation, CORS,
and dual-mode routing to naveenkumarstalin1@gmail.com and naveenkumars.work@gmail.com.
==============================================================================
"""

import os
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from datetime import datetime
from typing import Optional, Literal
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, BackgroundTasks, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
from dotenv import load_dotenv
import httpx

# Load environment configuration
load_dotenv()

# Configuration constants
HR_INBOX = os.getenv("HR_INBOX", "naveenkumarstalin1@gmail.com")
FREELANCE_INBOX = os.getenv("FREELANCE_INBOX", "naveenkumars.work@gmail.com")

SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")  # Use Google App Password

RESEND_API_KEY = os.getenv("RESEND_API_KEY", "")
BREVO_API_KEY = os.getenv("BREVO_API_KEY", "")

ALLOWED_ORIGINS = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://localhost:3000,https://sri-lakshmi-pg-sigma.vercel.app"
).split(",")


# -----------------------------------------------------------------------------
# PYDANTIC SCHEMAS
# -----------------------------------------------------------------------------
class ContactInquiryRequest(BaseModel):
    mode: Literal["HR", "FREELANCE"] = Field(
        default="HR",
        description="Target routing audience: 'HR' or 'FREELANCE'"
    )
    senderName: str = Field(
        ...,
        min_length=2,
        max_length=120,
        description="Name of the recruiter or prospective client"
    )
    senderEmail: EmailStr = Field(
        ...,
        description="Direct email of the sender for reply communication"
    )
    phoneOrCompany: Optional[str] = Field(
        default="N/A",
        max_length=120,
        description="Company, Organization, or Phone number"
    )
    subject: Optional[str] = Field(
        default=None,
        max_length=200,
        description="Optional custom subject line"
    )
    message: str = Field(
        ...,
        min_length=5,
        max_length=5000,
        description="Detailed job description or project requirements"
    )
    targetInbox: Optional[EmailStr] = Field(
        default=None,
        description="Explicit inbox override if provided by client"
    )
    timestamp: Optional[str] = Field(
        default=None,
        description="Client submission timestamp (ISO 8601)"
    )


class ContactInquiryResponse(BaseModel):
    status: str
    message: str
    recipient: str
    timestamp: str


# -----------------------------------------------------------------------------
# APPLICATION LIFECYCLE & SETUP
# -----------------------------------------------------------------------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup check
    print("🚀 Naveenkumar S. Portfolio API Backend Initialized.")
    yield
    print("🛑 Portfolio API Backend shutting down.")


app = FastAPI(
    title="Naveenkumar S. Portfolio API",
    description="High-throughput inquiry pipeline for Full-Stack Developer portfolio.",
    version="1.0.0",
    lifespan=lifespan,
)

# Enable CORS for frontend clients
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust to specific domains in production
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


# -----------------------------------------------------------------------------
# EMAIL DISPATCH ENGINES
# -----------------------------------------------------------------------------
def compose_html_email(inquiry: ContactInquiryRequest, target_inbox: str) -> str:
    """Generates a high-contrast executive email layout."""
    mode_title = (
        "💼 New Freelance / Business Project Lead"
        if inquiry.mode == "FREELANCE"
        else "👔 New Full-Stack Developer Role Inquiry"
    )

    return f"""
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #000000; color: #FFFFFF; padding: 20px; margin: 0;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #0A0A0A; border: 1px solid #27272A; border-radius: 12px; overflow: hidden;">
        <div style="background-color: #121214; padding: 20px 24px; border-bottom: 2px solid #f6570a;">
          <div style="font-size: 11px; font-weight: 700; color: #f6570a; text-transform: uppercase; letter-spacing: 1px;">{mode_title}</div>
          <h2 style="margin: 6px 0 0; color: #FFFFFF; font-size: 20px;">{inquiry.senderName}</h2>
          <div style="font-size: 12px; color: #A1A1AA; margin-top: 4px;">Target: <strong>{target_inbox}</strong></div>
        </div>

        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 13px;">
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #1F1F22; color: #71717A; width: 130px; text-transform: uppercase; font-size: 11px; font-weight: 600;">Sender Email</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #1F1F22; color: #f6570a; font-family: monospace;">
                <a href="mailto:{inquiry.senderEmail}" style="color: #f6570a; text-decoration: none;">{inquiry.senderEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #1F1F22; color: #71717A; text-transform: uppercase; font-size: 11px; font-weight: 600;">Organization / Phone</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #1F1F22; color: #E4E4E7;">{inquiry.phoneOrCompany}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; border-bottom: 1px solid #1F1F22; color: #71717A; text-transform: uppercase; font-size: 11px; font-weight: 600;">Submission Time</td>
              <td style="padding: 8px 0; border-bottom: 1px solid #1F1F22; color: #A1A1AA; font-family: monospace;">{inquiry.timestamp or datetime.utcnow().isoformat()}</td>
            </tr>
          </table>

          <div style="background-color: #000000; border: 1px solid #1F1F22; border-left: 3px solid #f6570a; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
            <div style="font-size: 11px; font-weight: 700; color: #71717A; text-transform: uppercase; margin-bottom: 6px;">Inquiry Scope & Message</div>
            <div style="color: #F4F4F5; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">{inquiry.message}</div>
          </div>

          <div style="text-align: center;">
            <a href="mailto:{inquiry.senderEmail}?subject=Re: {inquiry.subject or 'Portfolio Inquiry'}" style="display: inline-block; background-color: #f6570a; color: #FFFFFF; padding: 10px 20px; border-radius: 6px; font-size: 13px; font-weight: 600; text-decoration: none;">
              Reply Directly to {inquiry.senderName}
            </a>
          </div>
        </div>

        <div style="background-color: #050505; padding: 12px 24px; border-top: 1px solid #1F1F22; text-align: center; font-size: 11px; color: #71717A;">
          Naveenkumar S. Portfolio API Backend Dispatch
        </div>
      </div>
    </body>
    </html>
    """


async def send_via_resend(target_inbox: str, subject: str, html_body: str, reply_to: str):
    """Dispatches email using Resend HTTP API (High Deliverability)."""
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.resend.com/emails",
            headers={
                "Authorization": f"Bearer {RESEND_API_KEY}",
                "Content-Type": "application/json"
            },
            json={
                "from": "Naveenkumar Portfolio <onboarding@resend.dev>",
                "to": [target_inbox],
                "subject": subject,
                "html": html_body,
                "reply_to": reply_to
            },
            timeout=10.0
        )
        if response.status_code not in (200, 201):
            raise Exception(f"Resend error: {response.text}")


async def send_via_brevo(target_inbox: str, subject: str, html_body: str, reply_to: str):
    """Dispatches email using Brevo (Sendinblue) HTTP API."""
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.brevo.com/v3/smtp/email",
            headers={
                "api-key": BREVO_API_KEY,
                "Content-Type": "application/json"
            },
            json={
                "sender": {"name": "Portfolio Dispatch", "email": "dispatch@portfolio.local"},
                "to": [{"email": target_inbox}],
                "replyTo": {"email": reply_to},
                "subject": subject,
                "htmlContent": html_body
            },
            timeout=10.0
        )
        if response.status_code not in (200, 201):
            raise Exception(f"Brevo error: {response.text}")


def send_via_smtp(target_inbox: str, subject: str, html_body: str, reply_to: str):
    """Synchronous SMTP send helper run in background thread pool."""
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = f"Naveenkumar Portfolio <{SMTP_USER}>"
    msg["To"] = target_inbox
    msg["Reply-To"] = reply_to

    part = MIMEText(html_body, "html")
    msg.attach(part)

    with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
        server.starttls()
        server.login(SMTP_USER, SMTP_PASSWORD)
        server.sendmail(SMTP_USER, target_inbox, msg.as_string())


async def dispatch_inquiry_email(inquiry: ContactInquiryRequest, target_inbox: str, subject: str):
    """Router that dispatches email via Resend, Brevo, or SMTP based on configured credentials."""
    html_body = compose_html_email(inquiry, target_inbox)

    try:
        if RESEND_API_KEY:
            await send_via_resend(target_inbox, subject, html_body, inquiry.senderEmail)
        elif BREVO_API_KEY:
            await send_via_brevo(target_inbox, subject, html_body, inquiry.senderEmail)
        elif SMTP_USER and SMTP_PASSWORD:
            send_via_smtp(target_inbox, subject, html_body, inquiry.senderEmail)
        else:
            print(f"[LOCAL SIMULATION] Target: {target_inbox} | Subject: {subject} | From: {inquiry.senderEmail}")
    except Exception as e:
        print(f"[DISPATCH ERROR] Failed to deliver inquiry: {e}")
        raise e


# -----------------------------------------------------------------------------
# API ROUTE HANDLERS
# -----------------------------------------------------------------------------
@app.get("/api/health")
async def health_check():
    """System health check endpoint."""
    return {
        "status": "healthy",
        "service": "Naveenkumar S. Portfolio Contact Pipeline",
        "timestamp": datetime.utcnow().isoformat(),
        "developer": "Naveenkumar S.",
        "role": "Full-Stack Software Developer"
    }


@app.post(
    "/api/contact",
    response_model=ContactInquiryResponse,
    status_code=status.HTTP_200_OK,
    summary="Submit portfolio inquiry"
)
async def submit_contact_inquiry(
    inquiry: ContactInquiryRequest,
    background_tasks: BackgroundTasks
):
    """
    Receives contact submissions from the React frontend, validates fields,
    routes to the designated inbox, and dispatches via background task.
    """
    # Strict Target Routing
    if inquiry.mode == "FREELANCE" or inquiry.targetInbox == FREELANCE_INBOX:
        target_inbox = FREELANCE_INBOX
        default_subject = f"[FREELANCE LEAD] {inquiry.senderName} - Full-Stack Project"
    else:
        target_inbox = HR_INBOX
        default_subject = f"[HR INQUIRY] {inquiry.senderName} - Full-Stack Developer Role"

    final_subject = inquiry.subject or default_subject

    # Schedule async dispatch as a non-blocking background task
    background_tasks.add_task(dispatch_inquiry_email, inquiry, target_inbox, final_subject)

    return ContactInquiryResponse(
        status="success",
        message="Inquiry delivered to inbox successfully",
        recipient=target_inbox,
        timestamp=datetime.utcnow().isoformat()
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
