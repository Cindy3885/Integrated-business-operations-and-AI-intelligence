# Northline Industrial Services | Integrated Business Operations & AI Intelligence

## 🚀 Project Overview

An integrated business operations and AI intelligence ecosystem designed for **Northline Industrial Services (Pty) Ltd**, a fictional industrial maintenance, repairs, servicing and parts supply business based in Johannesburg, South Africa.

The project demonstrates how connected business applications, automation platforms and AI can work together to support the complete business lifecycle, from marketing and customer acquisition through operational delivery and financial management to management reporting.

## 🌐 Northline Business Operations Website

**https://cindy3885.github.io/Integrated-business-operations-and-AI-intelligence/**

The repository includes a fully developed Northline Industrial Services website, built as a Business Operations Control Centre.

The website presents the integrated business ecosystem, its connected platforms, business lifecycle, implemented workflows and AI-powered management intelligence.

### Website Features

- Modern, responsive business dashboard.
- Northline Industrial Services branding.
- Overview of the connected business ecosystem.
- Business lifecycle and operational workflow presentation.
- Technology integration overview.
- Implemented and tested workflow information.
- Business intelligence and management reporting presentation.
- Enquiry form with marketing attribution tracking.
- Cloudflare Worker integration for enquiry handling.

### Website Files

| File | Purpose |
|---|---|
| `index.html` | Main website structure and content |
| `style.css` | Website styling, layout and responsive design |
| `script.js` | Interactive functionality, mobile navigation, tracking and enquiry submission |

### Hosting & Integration

The website is hosted using **GitHub Pages**.

The enquiry form connects to a deployed **Cloudflare Worker**:

The Worker handles website enquiry submissions and the tested Slack reporting integration.

The website acts as the presentation and entry point for the wider Northline business operations and AI intelligence ecosystem.

## 🧩 Technology Stack

- **HubSpot:** Marketing, campaigns, lead generation and contact management.
- **TradeFlow:** Customer and supplier management, service requests, jobs, quotations, invoices and operational workflows.
- **FinFlow:** Financial records, bookkeeping, customer invoices, payments, expenses and supplier bills.
- **Make.com:** Workflow automation and integrations.
- **GroqCloud:** AI-powered business intelligence and management analysis.
- **Slack:** Internal notifications, operational updates and AI-generated management reports.
- **Cloudflare Workers:** Website enquiry relay.
- **GitHub Pages:** Website hosting.
- **HTML, CSS and JavaScript:** Website development.

## 🔄 Business Lifecycle

### 1. Marketing & Customer Acquisition

HubSpot supports marketing campaigns, lead generation and contact management.

New contacts can trigger automated notifications to the Northline Slack channel through Make.com.

### 2. Customer & Supplier Management

TradeFlow provides the operational business management layer.

It manages customer and supplier records, service requests, jobs, quotations, invoices and related operational information.

### 3. Operations & Service Delivery

TradeFlow supports the coordination and management of operational work, including scheduled jobs, service delivery and associated business activities.

### 4. Financial Management

FinFlow handles the financial management side of the business.

It receives relevant financial records from TradeFlow, allowing customer invoices, supplier expenses and other financial information to be managed within the financial system.

### 5. Business Intelligence & Management Insights

GroqCloud provides the AI intelligence layer.

Business information is processed through an OpenAI-compatible chat completions interface, using the `openai/gpt-oss-20b` model.

The AI analyses available business information and produces management reports highlighting financial performance, cash-flow considerations, operational progress and potential business risks.

Reports are delivered to Slack.

## ✅ Implemented & Tested Workflows

### TradeFlow ↔ FinFlow Integration

The integration between the two applications was tested successfully.

Records created in TradeFlow were transferred into FinFlow, including:

- Customer: Apex Packaging Solutions (Pty) Ltd.
- Supplier: Gauteng Industrial Supplies (Pty) Ltd.
- Job: JOB-0001, Emergency Conveyor Belt Inspection.
- Customer invoice: R2,500, unpaid, due 14 January 2027.
- Supplier expense: R2,000, paid.

FinFlow successfully displayed the transferred customer invoice and supplier expense.

### HubSpot → Make.com → Slack

A Make.com scenario was configured to monitor HubSpot contacts and send notifications to Slack.

Testing successfully delivered three sample contact notifications to the Northline Slack channel.

### Business Data → GroqCloud → Slack

The AI business intelligence workflow was successfully tested.

Business records from TradeFlow and FinFlow were used to generate an AI management report, which was delivered to Slack.

The report included:

- R2,500 in invoiced revenue, not yet received.
- R2,000 in paid supplier expenses.
- An estimated R500 job margin before other costs.
- A current cash-flow impact of -R2,000.
- The status of the scheduled job.
- Financial, credit and operational risk considerations.

These figures originated from demonstration records created in TradeFlow and FinFlow and transferred between the applications. They were not fabricated static figures or records from an external company's live accounts.

### Website → Cloudflare Worker → Slack

The Northline website includes an enquiry form connected to a Cloudflare Worker relay.

The relay was tested successfully and delivered a report to Slack.

The form captures enquiry details and marketing attribution information.

## 📸 Project Screenshots

The following screenshots document the implemented integrations, application connections, automation scenarios and test results.

### HubSpot

![HubSpot Contact](hubspot_contact.png)

### Make.com Automation

**HubSpot to Slack notification scenario**

![Make HubSpot Slack Scenario](make_hubspot_slack_scnario.png)

**AI business intelligence reporting scenario**

![Make AI Reporting Scenario](make_ai_reporting_scenario.png)

### Slack Notifications & AI Reports

**Lead notification**

![Slack Lead Notification](slack_lead.png)

**AI-generated management report**

![Slack AI Business Intelligence Report](slack_report.png)

### TradeFlow & FinFlow

**API connection between TradeFlow and FinFlow**

![TradeFlow FinFlow API Connection](tradeflow_finflow_api_connection.png)

**TradeFlow supplier purchase**

![TradeFlow Supplier Purchase](tradeflow_supplier_purchase.png)

**FinFlow money out**

![FinFlow Money Out](money_out_finflow.png)

**TradeFlow customer invoice**

![TradeFlow Invoice](tradeflow_invoice.png)

**FinFlow financial record**

![FinFlow Money In](finflow_money_in.png)

### Cloudflare Worker

**Cloudflare Worker integration**

![Cloudflare FinFlow Worker](cloudfare_finflow_worker.png)

## 🧠 AI Business Intelligence

The AI reporting workflow demonstrates how operational and financial information can be turned into useful management insights.

Rather than simply presenting figures, the AI report considers the wider business picture.

Examples include:

- Identifying unpaid customer invoices.
- Highlighting cash-flow pressure.
- Assessing estimated job margins.
- Identifying potential operational delays.
- Highlighting financial and credit risks.
- Presenting information in a structured management report.

The intention is to demonstrate how AI can help business owners and management make better-informed decisions using information already held within their business systems.

## 📊 Project Status

The core integrations and demonstration workflows have been implemented and tested.

| Component | Status |
|---|---|
| Northline website | Implemented |
| Website enquiry relay | Tested |
| TradeFlow | Implemented |
| FinFlow | Implemented |
| TradeFlow–FinFlow integration | Tested |
| HubSpot contact notifications | Tested |
| Make.com automation | Tested |
| GroqCloud AI reporting | Tested |
| Slack report delivery | Tested |

**Important:** The Make.com scenarios were successfully tested but are currently inactive. Successful testing demonstrates that the workflows function; it does not mean they are continuously running in production.

## 🎯 Project Objectives

This project demonstrates:

- Integration between independently developed business applications.
- Connected customer, supplier, operational and financial information.
- Automated communication between business platforms.
- AI-powered business intelligence and management reporting.
- Practical use of AI to identify risks and highlight business opportunities.
- A connected business ecosystem built around a realistic business scenario.

## ⚠️ Disclaimer

Northline Industrial Services (Pty) Ltd is a fictional demonstration business.

The customer, supplier, job and financial records used in testing are demonstration records created for this project.

AI-generated reports are intended to demonstrate business intelligence capabilities and should be reviewed before being used to make actual business or financial decisions.


**Cindy Swigelaar**

Independent software development focused on practical business applications, connected systems, automation and AI-powered solutions.

---

**Northline Industrial Services: Connected operations. Smarter decisions. Better business intelligence.**
