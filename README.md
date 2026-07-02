# MailGuard EDU

MailGuard EDU is a lightweight Chrome Extension that helps VIT-AP students identify unofficial or external emails directly inside Gmail before interacting with them.

University inboxes are often flooded with internship promotions, training programs, third-party workshops, and external communications that appear similar to official university announcements. MailGuard EDU adds an additional trust layer inside Gmail to help students distinguish between official VIT communications and external senders.

---

## Features

### External Sender Detection
MailGuard scans Gmail inbox rows in real time and extracts sender domains directly from the DOM.

Official VIT domains are automatically trusted:

- `vitap.ac.in`
- additional trusted domains can be configured inside `config.js`

All other senders are marked as external.

---

### Visual Risk Indicators

Suspicious senders receive:

- Red warning indicator
- Highlighted email row
- Sender warning tooltip
- Domain visibility directly in the inbox

This allows students to identify potentially misleading emails without opening them.

---

### One Click CDC Reporting

MailGuard adds a `Report` button beside flagged emails.

Clicking the button automatically opens a pre-filled Gmail compose window addressed to:

```
patqueries.ap@vitap.ac.in
```

including:

- sender email
- sender domain
- investigation request template

---

### Real Time Gmail Monitoring

Gmail dynamically updates the inbox without page reloads.

MailGuard uses:

- `MutationObserver`
- DOM scanning
- debounce logic

to continuously monitor new incoming emails as they appear.

---

## Technical Implementation

### Stack

- JavaScript
- Chrome Extension Manifest V3
- Gmail DOM Parsing
- MutationObserver API

---

### Core Workflow

```text
New Gmail Email
        ↓
Extract Sender Email
        ↓
Extract Domain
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
Add Report Button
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

Open Chrome:

```text
chrome://extensions
```

- Enable Developer Mode
- Click `Load unpacked`
- Select the `mailguard-edu` folder

Open Gmail and MailGuard EDU will start scanning automatically.

---

## Example

Before:

```text
Google Software Internship 2027
IBM Training Program
Exclusive Internship Opportunity
```

After:

```text
⚠ External Sender
[Report]
```

Students can immediately distinguish between official university communication and third-party outreach.

---

## Future Improvements

- Domain reputation scoring
- Community trusted sender database
- AI-powered sender explanations
- Risk levels (Low, Medium, High)
- CDC dashboard integration
- Institution-specific trusted lists
- Analytics for spam trends across campuses

---

## Motivation

The average university inbox receives dozens of internship advertisements, training promotions, and external opportunities every week.

MailGuard EDU was built to answer a simple question:

> Is this email actually from my university?

By surfacing that information directly where students read their emails, MailGuard reduces confusion and helps students make faster trust decisions.

---

## License

MIT License
