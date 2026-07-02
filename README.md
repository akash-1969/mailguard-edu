# MailGuard EDU

MailGuard EDU is a lightweight Chrome extension that helps VIT-AP students identify unofficial or external emails directly inside Gmail before interacting with them.

University inboxes are often flooded with internship promotions, training programs, third-party workshops, and external communications that closely resemble official university announcements. MailGuard EDU adds an additional trust layer inside Gmail by highlighting emails that do not originate from trusted university domains.

---

## Demo

### Gmail Inbox Integration

MailGuard EDU scans Gmail in real time and automatically flags emails coming from external domains.

It highlights suspicious senders directly inside the inbox and provides one-click reporting for further investigation.

![Gmail Integration](screenshots/gmail-demo.png)

---

### Chrome Extension Integration

The extension runs locally inside Gmail and integrates seamlessly with Chrome's extension ecosystem.

![Extension Menu](screenshots/extension-menu.png)

---

## Features

### External Sender Detection

MailGuard extracts sender domains directly from Gmail and compares them against a configurable trusted domain list.

Example trusted domains:

- `vitap.ac.in`
- `gmail.com`
- `google.com`

Any sender outside the trusted list is flagged as an external sender.

---

### Visual Risk Indicators

Flagged emails receive:

- Red warning indicators
- Inbox row highlighting
- Warning tooltips
- Immediate visual feedback before opening the email

This allows students to quickly differentiate between official university communications and external emails.

---

### One-Click CDC Reporting

MailGuard injects a `Report` button beside flagged emails.

Clicking the button automatically opens a pre-filled Gmail compose window addressed to:

```text
patqueries.ap@vitap.ac.in
```

including:

- Sender email
- Sender domain
- Investigation request template

---

### Real-Time Gmail Monitoring

Gmail dynamically updates inbox content without refreshing the page.

MailGuard uses:

- MutationObserver API
- DOM scanning
- Debounced rescanning

to continuously monitor new incoming emails as they appear.

---

## Technical Stack

- JavaScript
- Chrome Extension Manifest V3
- Gmail DOM Parsing
- MutationObserver API

---

## Workflow

```text
Incoming Email
      ↓
Extract Sender Email
      ↓
Extract Sender Domain
      ↓
Trusted Domain?
 ┌──────────────┐
 │     Yes      │
 │ Ignore Email │
 └──────────────┘
      ↓ No
Flag Email
      ↓
Add Warning Badge
      ↓
Inject Report Button
```

---

## Project Structure

```text
mailguard-edu/
│
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
│
├── screenshots/
│   ├── gmail-demo.png
│   └── extension-menu.png
│
├── banner.css
├── config.js
├── content.js
├── manifest.json
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/akash-1969/mailguard-edu.git
```

Open:

```text
chrome://extensions
```

- Enable Developer Mode
- Click **Load unpacked**
- Select the `mailguard-edu` folder

Open Gmail and MailGuard EDU will begin monitoring automatically.

---

## Motivation

University inboxes receive dozens of internship advertisements, training promotions, certification programs, and external communications every week.

MailGuard EDU was built around a simple question:

> Is this email actually from my university?

By surfacing that information directly where students read their emails, MailGuard helps students make trust decisions faster without leaving Gmail.

---

## Future Improvements

- Domain reputation scoring
- Community trusted sender database
- Risk levels (Low, Medium, High)
- Institution-specific trusted lists
- CDC dashboard integration
- AI-powered sender explanations
- Analytics for campus-wide spam trends

---

## License

MIT License
