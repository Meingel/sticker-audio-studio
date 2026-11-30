# Security and privacy

The manifest requests activeTab and scripting. The editor is exposed as a web-accessible resource for WhatsApp Web. Media is processed in browser memory and passed to the page's MAIN world on confirmation. WhatsApp receives uploaded media and may retain it in its own cache. The extension does not provide a guarantee of confidentiality against the host page or browser environment.

Known review items: validate the target tab and destination at confirmation time, review resource exhaustion from large inputs, and assess private API changes. The existing adapter checks the active chat before final send but does not bind the chat identity to the confirmation dialog. No independent security audit has been completed.

Report vulnerabilities privately to the repository owner; do not include session data, credentials or customer media.
