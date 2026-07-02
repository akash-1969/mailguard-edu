/*console.log("MailGuard content script loaded");

// const TRUSTED_DOMAINS = [
//     "vitap.ac.in",
//     "gmail.com",
//     "google.com"
// ];

function scanInbox() {
  const rows = document.querySelectorAll("tr.zA");

  rows.forEach((row) => {
    // Skip already processed rows
    if (row.dataset.mailguardProcessed) {
      return;
    }

    const senderSpan = row.querySelector("span[email]");

    if (!senderSpan) return;

    const email = senderSpan.getAttribute("email");

    if (!email) return;

    const domain = email.split("@")[1]?.toLowerCase();

    if (!domain) return;

    // Mark as processed
    row.dataset.mailguardProcessed = "true";

    // Official VIT mail
    if (TRUSTED_DOMAINS.includes(domain)) {
      return;
    }

    console.log(`Flagged: ${email}`);

    // Academic domains (.edu/.ac.in)

    row.style.borderLeft = "6px solid #ff4d4f"; // red

    // Optional subtle highlight
    row.style.backgroundColor = "rgba(255,77,79,0.03)";

    // Hover tooltip
    row.title = `
Sender: ${email}
Domain: ${domain}

This sender is not an official VIT-AP domain.
Official emails use @vitap.ac.in
        `;
  });
}

setTimeout(scanInbox, 2000);

let scanTimeout = null;

const observer = new MutationObserver(() => {
  clearTimeout(scanTimeout);

  scanTimeout = setTimeout(() => {
    scanInbox();
  }, 500);
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});

*/


// console.log("MailGuard content script loaded");

// // ================== CONFIG ==================


// // ===========================================

// function scanInbox() {
//     const rows = document.querySelectorAll("tr.zA");

//     rows.forEach((row) => {
//         if (row.dataset.mailguardProcessed) return;

//         const senderSpan = row.querySelector("span[email]");
//         if (!senderSpan) return;

//         const email = senderSpan.getAttribute("email");
//         if (!email) return;

//         const domain = email.split("@")[1]?.toLowerCase().trim();
//         if (!domain) return;

//         // Mark as processed
//         row.dataset.mailguardProcessed = "true";

//         // Skip trusted domains
//         if (TRUSTED_DOMAINS.includes(domain)) {
//             return;
//         }

//         console.log(`MailGuard Flagged: ${email}`);

//         // Visual flags
//         row.style.borderLeft = "6px solid #ff4d4f";
//         row.style.backgroundColor = "rgba(255, 77, 79, 0.04)";
//         row.style.transition = "background-color 0.2s";

//         // Create warning badge
//         const badge = document.createElement("span");
//         badge.className = "mailguard-badge";
//         badge.textContent = `⚠ ${domain}`;
//         badge.style.cssText = `
//             background: #ff4d4f;
//             color: white;
//             border-radius: 12px;
//             padding: 3px 9px;
//             margin-left: 10px;
//             font-size: 11px;
//             font-weight: 700;
//             display: inline-block;
//             vertical-align: middle;
//             cursor: help;
//             box-shadow: 0 1px 4px rgba(255, 77, 79, 0.4);
//         `;

//         // Tooltip
//         badge.title = `Suspicious Sender\n\nEmail: ${email}\nDomain: ${domain}\n\nNot in trusted list.\nOfficial VIT-AP uses @vitap.ac.in`;

//         // Append badge near sender name
//         const senderCell = row.querySelector("td.yX.xY") || senderSpan.parentElement;
//         if (senderCell) {
//             senderCell.style.display = "flex";
//             senderCell.style.alignItems = "center";
//             senderCell.appendChild(badge);
//         }
//     });
// }

// // Initial scan
// setTimeout(scanInbox, 1500);

// // Observer for Gmail's dynamic content
// let scanTimeout = null;

// const observer = new MutationObserver(() => {
//     clearTimeout(scanTimeout);
//     scanTimeout = setTimeout(scanInbox, 600);
// });

// observer.observe(document.body, {
//     childList: true,
//     subtree: true
// });

console.log("MailGuard content script loaded");


const CDC_EMAIL = "patqueries.ap@vitap.ac.in";
// ===========================================

function createReportButton(email, domain) {
    const btn = document.createElement("span");
    btn.textContent = "Report";
    btn.style.cssText = `
        background: #ff9800;
        color: white;
        border-radius: 10px;
        padding: 3px 8px;
        margin-left: 6px;
        font-size: 10.5px;
        font-weight: 600;
        cursor: pointer;
        display: inline-block;
        vertical-align: middle;
    `;

    btn.title = "Report this sender to CDC";

    btn.addEventListener("click", (e) => {
        e.stopImmediatePropagation();
        const subject = `Suspicious Email - ${domain}`;
        const body = `Sender: ${email}%0ADomain: ${domain}%0A%0APlease investigate.`;
        const mailto = `https://mail.google.com/mail/u/0/?view=cm&fs=1&to=${CDC_EMAIL}&su=${subject}&body=${body}`;
        window.open(mailto, "_blank");
    });

    return btn;
}

function scanInbox() {
    const rows = document.querySelectorAll("tr.zA");

    rows.forEach((row) => {
        if (row.dataset.mailguardProcessed) return;

        const senderSpan = row.querySelector("span[email]");
        if (!senderSpan) return;

        const email = senderSpan.getAttribute("email");
        if (!email) return;

        const domain = email.split("@")[1]?.toLowerCase().trim();
        if (!domain) return;

        row.dataset.mailguardProcessed = "true";

        if (TRUSTED_DOMAINS.includes(domain)) return;

        console.log(`MailGuard Flagged: ${email}`);

        // Visual flag
        row.style.borderLeft = "6px solid #ff4d4f";
        row.style.backgroundColor = "rgba(255, 77, 79, 0.04)";

        // Compact symbolic badge
        const badge = document.createElement("span");
        badge.textContent = "⚠";
        badge.style.cssText = `
            background: #ff4d4f;
            color: white;
            border-radius: 50%;
            width: 18px;
            height: 18px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 13px;
            font-weight: bold;
            margin-left: 8px;
            cursor: help;
        `;

        badge.title = `⚠ External Sender\nDomain: ${domain}\nEmail: ${email}\n\nNot official VIT-AP domain.`;

        // Report button (compact)
        const reportBtn = createReportButton(email, domain);

        // Append without breaking original sender name
        const senderCell = row.querySelector("td.yX.xY") || senderSpan.parentElement;
        if (senderCell) {
            senderCell.style.display = "flex";
            senderCell.style.alignItems = "center";
            senderCell.appendChild(badge);
            senderCell.appendChild(reportBtn);
        }
    });
}

// Run
setTimeout(scanInbox, 1500);

let scanTimeout = null;
const observer = new MutationObserver(() => {
    clearTimeout(scanTimeout);
    scanTimeout = setTimeout(scanInbox, 600);
});

observer.observe(document.body, { childList: true, subtree: true });