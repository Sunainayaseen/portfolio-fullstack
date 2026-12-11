from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import (
    BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, Table, TableStyle,
    KeepTogether, ListFlowable, ListItem,
)
from reportlab.platypus.flowables import HRFlowable
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import sys

OUT = sys.argv[1]

F = 'C:/Windows/Fonts/'
pdfmetrics.registerFont(TTFont('Cal', F + 'calibri.ttf'))
pdfmetrics.registerFont(TTFont('Cal-B', F + 'calibrib.ttf'))
pdfmetrics.registerFont(TTFont('Cal-I', F + 'calibrii.ttf'))
pdfmetrics.registerFont(TTFont('Cal-BI', F + 'calibriz.ttf'))
pdfmetrics.registerFontFamily('Cal', normal='Cal', bold='Cal-B', italic='Cal-I', boldItalic='Cal-BI')

INK = HexColor('#0A0A0A')
TEAL = HexColor('#2F4FC4')
AMBER = HexColor('#14B8A6')
MUTED = HexColor('#52525B')
RULE = HexColor('#E4E4E7')

name = ParagraphStyle('name', fontName='Cal-B', fontSize=26, leading=29, textColor=INK)
title = ParagraphStyle('title', fontName='Cal-B', fontSize=12.5, leading=16, textColor=TEAL, spaceBefore=2)
contact = ParagraphStyle('contact', fontName='Cal', fontSize=9.5, leading=13, textColor=MUTED)
h = ParagraphStyle('h', fontName='Cal-B', fontSize=11.5, leading=14, textColor=TEAL, spaceBefore=9, spaceAfter=1)
body = ParagraphStyle('body', fontName='Cal', fontSize=10, leading=13.2, textColor=INK)
bullet = ParagraphStyle('bullet', parent=body, leading=12.8)
role = ParagraphStyle('role', fontName='Cal-B', fontSize=10.6, leading=13.5, textColor=INK)
meta = ParagraphStyle('meta', fontName='Cal-I', fontSize=9.6, leading=12.5, textColor=MUTED, alignment=2)
sub = ParagraphStyle('sub', fontName='Cal-I', fontSize=9.6, leading=12.5, textColor=MUTED)
stack = ParagraphStyle('stack', parent=body, fontSize=9.5, leading=12.5, textColor=MUTED, spaceBefore=1)

W = A4[0] - 2 * 16 * mm


def link(url, text):
    return f'<link href="{url}" color="#2F4FC4"><u>{text}</u></link>'


def section(text):
    return [Paragraph(text.upper(), h), HRFlowable(width='100%', thickness=0.8, color=RULE, spaceBefore=1, spaceAfter=4)]


def bullets(items):
    return ListFlowable(
        [ListItem(Paragraph(t, bullet), leftIndent=11, value='•') for t in items],
        bulletType='bullet', start='•', bulletFontName='Cal-B', bulletFontSize=9,
        bulletColor=TEAL, leftIndent=11, bulletOffsetY=-0.5, spaceBefore=1, spaceAfter=2,
    )


def headline(left, right, left_style=role):
    t = Table([[Paragraph(left, left_style), Paragraph(right, meta)]], colWidths=[W * 0.68, W * 0.32])
    t.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'BOTTOM'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
    ]))
    return t


def skills_table(rows):
    data = [[Paragraph(f'<b>{k}</b>', body), Paragraph(v, body)] for k, v in rows]
    t = Table(data, colWidths=[W * 0.22, W * 0.78])
    t.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 4),
        ('TOPPADDING', (0, 0), (-1, -1), 1.2), ('BOTTOMPADDING', (0, 0), (-1, -1), 1.2),
    ]))
    return t


def decorate(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(INK)
    canvas.rect(0, A4[1] - 5, A4[0] * 0.72, 5, stroke=0, fill=1)
    canvas.setFillColor(AMBER)
    canvas.rect(A4[0] * 0.72, A4[1] - 5, A4[0] * 0.28, 5, stroke=0, fill=1)
    canvas.setFont('Cal', 8.5)
    canvas.setFillColor(MUTED)
    canvas.drawRightString(A4[0] - 16 * mm, 10 * mm, f'Sunaina Yaseen  ·  AI/ML Engineer & Full-Stack Developer  ·  Page {doc.page}')
    canvas.restoreState()


s = []
s.append(Paragraph('Sunaina Yaseen', name))
s.append(Paragraph('AI/ML Engineer  |  Associate Software Engineer  |  Full-Stack Developer', title))
s.append(Spacer(1, 3))
s.append(Paragraph(
    'Lahore, Pakistan  ·  +92 320 1436593  ·  ' + link('mailto:sunaina.yaseen561@gmail.com', 'sunaina.yaseen561@gmail.com'), contact))
s.append(Paragraph(
    'LinkedIn: ' + link('https://www.linkedin.com/in/sunaina-yaseen-160695277/', 'linkedin.com/in/sunaina-yaseen-160695277')
    + '  ·  GitHub: ' + link('https://github.com/Sunainayaseen', 'github.com/Sunainayaseen')
    + '  ·  Portfolio: ' + link('https://sunaina-yaseen.vercel.app', 'sunaina-yaseen.vercel.app'), contact))

s += section('Professional Summary')
s.append(Paragraph(
    'Associate Software Engineer and Computer Science graduate focused on building intelligent software through '
    '<b>AI/ML engineering</b> and <b>full-stack development</b>. I work across the development lifecycle: requirements and '
    'system design, <b>Python backends and REST APIs</b>, responsive <b>React / Next.js</b> front ends, <b>AI model integration</b> '
    '(YOLOv8 computer vision, LLMs) and deployment. Interested in Computer Vision, Deep Learning, Large Language Models, '
    'Retrieval-Augmented Generation, AI automation and scalable software architecture.', body))

s += section('Technical Skills')
s.append(skills_table([
    ('Programming', 'Python, JavaScript, TypeScript, SQL'),
    ('Backend', 'FastAPI, Flask, REST APIs, JWT authentication &amp; role-based access'),
    ('Frontend', 'React.js, Next.js, Vite, Tailwind CSS, HTML5, CSS3'),
    ('AI &amp; ML', 'Machine Learning fundamentals, Deep Learning, Computer Vision, YOLOv8, NLP, Large Language Models, '
                 'Retrieval-Augmented Generation, LangChain, LangGraph'),
    ('Databases', 'MySQL, PostgreSQL; vector databases: Qdrant, Pinecone, Weaviate, ChromaDB'),
    ('Tools', 'Git, GitHub, Docker, Postman, VS Code'),
]))

s += section('Professional Experience')
s.append(headline('AI &amp; Machine Learning Intern  —  9D Technologies, Lahore', 'Oct 13 – Nov 16, 2026'))
s.append(bullets([
    'Moved from the initial onboarding track into <b>Android application development</b> alongside the engineering team.',
    '<b>Debugged</b> application issues by tracing behaviour through the app and the APIs it integrates with.',
    'Used <b>AI-assisted development workflows</b> to explore unfamiliar code, investigate bugs and prototype changes faster.',
    'Collaborated with engineers on day-to-day feature work and fixes in a professional delivery process.',
]))
s.append(Spacer(1, 3))
s.append(headline('Full-Stack Web Developer &amp; AI Intern  —  Black Wolf', 'Remote · May – Jul 2026'))
s.append(bullets([
    'Developed <b>Python backend services and RESTful APIs</b> and integrated them with the applications that consume them.',
    'Processed and transformed data with <b>SQL and Python</b> for application features and reporting.',
    'Implemented <b>backend validation</b> and debugged API and data issues across the stack.',
    'Built <b>automated workflows</b> connecting application components and external services.',
]))
s.append(Spacer(1, 3))
s.append(headline('Web Developer  —  remotebirdy.com', 'Remote · Project-based'))
s.append(bullets([
    'Developed full-stack features, integrated APIs and wrote technical documentation.',
]))

s += section('Projects')
s.append(KeepTogether([
    headline('GenSpark Builds — AI-Powered PC Customization &amp; E-commerce Platform', 'Final Year Project'),
    Paragraph('Live: ' + link('https://genspark-frontend.vercel.app', 'genspark-frontend.vercel.app')
              + '  ·  Code: ' + link('https://github.com/Sunainayaseen/GenSpark', 'github.com/Sunainayaseen/GenSpark'), sub),
    bullets([
        '<b>Trained a custom YOLOv8 detector</b> (mouse, keyboard, monitor, RAM) and served it behind a Flask API for image-based component recognition.',
        '<b>Built a deterministic hardware-scoring engine</b> (socket matching, PSU tiering, bottleneck ratios) to rank compatible builds, plus an OpenAI-powered build assistant.',
        '<b>Delivered a Flask REST API (30+ routes)</b> over MySQL with JWT auth and role-based access for customers, vendors and admins.',
        'Implemented the product catalog, vendor dashboard, cart, order processing and tracking, and <b>Stripe + cash-on-delivery</b> payments.',
    ]),
    Paragraph('<b>Stack:</b> Python, Flask, React, Vite, MySQL, YOLOv8, OpenAI API, Stripe', stack),
]))
s.append(Spacer(1, 4))
s.append(KeepTogether([
    headline('Elite Escape Tourism — Full-Stack Travel &amp; Visa Platform', 'Live in production'),
    Paragraph('Live: ' + link('https://eliteescapetourism.com', 'eliteescapetourism.com')
              + '  ·  Code: ' + link('https://github.com/Sunainayaseen/elite-escape', 'github.com/Sunainayaseen/elite-escape'), sub),
    bullets([
        'Built a Next.js public site and admin dashboard on a <b>FastAPI + SQLAlchemy + PostgreSQL</b> API for packages, visa destinations, blog and a unified enquiry inbox.',
        'Hardened the admin (HttpOnly sessions, CSRF tokens, rate limiting); pages revalidate from the API with bundled-content fallbacks.',
        '<b>Dockerised production</b> on a VPS behind Caddy with automatic HTTPS; Alembic migrations and a pytest suite.',
    ]),
    Paragraph('<b>Stack:</b> Next.js, React, TypeScript, Tailwind CSS, FastAPI, PostgreSQL, Docker', stack),
]))
s.append(Spacer(1, 4))
s.append(KeepTogether([
    headline('HydroLife Pure Water — Commercial Web Application', 'Live in production'),
    Paragraph('Live: ' + link('https://www.hydrolifepurewater.com.pk', 'hydrolifepurewater.com.pk'), sub),
    bullets([
        'Developed and deployed a responsive React + Vite site with the product catalog, certification and distributor pages, and WhatsApp-based ordering.',
    ]),
]))
s.append(Spacer(1, 4))
s.append(KeepTogether([
    headline('AI Engineering Projects (in progress)', 'Source not yet public'),
    bullets([
        '<b>Autonomous Text-to-SQL &amp; BI Platform</b>: natural-language to validated read-only SQL with LangGraph orchestration, Pinecone schema retrieval and self-correction (Python, PostgreSQL, React).',
        '<b>Enterprise Hybrid-RAG Knowledge Engine</b>: dense + BM25 hybrid retrieval with re-ranking and source-grounded answers (FastAPI, LangChain, Qdrant, Docker).',
        '<b>Stateful AI Support &amp; Workflow Automation</b>: RAG support backend with REST tool calling, ticket creation, Redis semantic caching and guardrails (Flask, Weaviate, Redis).',
    ]),
]))

s += section('Education')
s.append(headline('BS Computer Science  —  University of Education, Lahore', '2022 – 2026'))
s.append(Paragraph('Specialization: Full-Stack Web Development and Artificial Intelligence', sub))

s += section('Certifications &amp; Training')
s.append(bullets([
    'Full-Stack Web Development: One-Year Certification Program (React &amp; Node.js) — Ideoversity, Lahore',
    'Building AI Agents &amp; LLM Applications — Udemy (Python, LangChain)',
    'Prompt Engineering &amp; Generative AI — Online specialization',
    'Full Stack Software Development &amp; Blockchain Technology Seminar — ZAI Systems (SMC-Pvt) Ltd, Lahore',
]))

doc = BaseDocTemplate(
    OUT, pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=14 * mm, bottomMargin=16 * mm,
    title='Sunaina Yaseen — AI/ML Engineer & Full-Stack Developer CV', author='Sunaina Yaseen',
    subject='AI/ML Engineer | Associate Software Engineer | Full-Stack Developer',
    keywords='AI/ML Engineer, Full-Stack Developer, Python, FastAPI, Flask, React, Next.js, YOLOv8, Computer Vision, LLM, RAG',
)
frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id='f', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
doc.addPageTemplates([PageTemplate(id='p', frames=[frame], onPage=decorate)])
doc.build(s)
print('pages ok')
