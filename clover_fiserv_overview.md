# Clover and Fiserv Technical Overview for AetherTable

This document provides a technical breakdown of the Clover and Fiserv ecosystem, specifically tailored for the development of the AetherTable application.

## 1. What are they?

The relationship between Fiserv and Clover is best understood as a backend-to-frontend stack for payment processing and merchant management.

*   **Fiserv:** The global engine for payment processing. It handles the heavy lifting of financial transactions, including clearing, settlement, risk management, and regulatory compliance. It is the "plumbing" that moves money between banks.
*   **Clover:** A subsidiary of Fiserv that provides the merchant-facing ecosystem. This includes physical Point of Sale (POS) hardware (Station, Mini, Flex) and a robust software platform. For developers, Clover is the primary interface for interacting with Fiserv's processing power through modern APIs and SDKs.

## 2. What they CAN do

Clover and Fiserv offer a wide range of tools for building integrated commerce experiences:

*   **REST APIs:** Extensive endpoints for managing every aspect of a merchant's business, including `merchants`, `orders`, `payments`, `inventory`, and `customers`.
*   **Webhooks:** Real-time event notifications. AetherTable can subscribe to events like `payment.created`, `order.updated`, or `inventory.item.updated` to keep its local state in sync with the POS.
*   **OAuth 2.0:** A standard authorization flow that allows AetherTable to securely request permission from a merchant to access their Clover data.
*   **Android SDKs:** If AetherTable ever needs to run directly on Clover hardware, these SDKs provide deep integration with the device's printer, barcode scanner, and secure payment module.
*   **Clover PaymentJS:** A client-side JavaScript library that tokenizes sensitive card data, ensuring AetherTable remains PCI-compliant by never handling raw credit card numbers.
*   **Ecommerce API:** A specialized API for processing "card-not-present" transactions for web and mobile applications.
*   **REST Pay Display:** An API that allows a remote application (like a web-based AetherTable interface) to trigger and control the payment flow on a physical Clover device.

## 3. What they CANNOT do

Understanding the limitations is critical for setting user expectations in AetherTable:

*   **Instant Settlement:** By default, funds are not available immediately. Settlement typically takes 1 to 3 business days, depending on the merchant's bank and batching schedule.
*   **Native Crypto Support:** There is no built-in functionality for accepting or settling transactions in cryptocurrency. Any crypto integration would need to be handled by a third-party gateway and reconciled manually or via custom API logic.
*   **Low-Fee Instant Payouts:** While Clover offers "Rapid Deposit," it comes with significant additional fees (often around 1% of the transfer amount), making it expensive for high-volume use.
*   **Direct Database Access:** Developers are restricted to the provided APIs. There is no way to run direct SQL queries against Clover's production databases.

## 4. How they accomplish tasks

The technical architecture relies on standard web patterns:

*   **Authorization (OAuth):** AetherTable initiates the flow by redirecting the merchant to Clover's auth server. After the merchant logs in and grants permission, Clover redirects back to AetherTable with an authorization code, which is then exchanged for a long-lived `access_token`.
*   **Event Driven (Webhooks):** When a transaction occurs on a Clover device, the Clover backend places a message on an internal bus. Their webhook service then sends an HTTP POST request with a JSON payload to AetherTable's registered endpoint.
*   **Cloud-to-Device (REST Pay):** To trigger a payment on a physical device from the cloud, Clover uses a persistent WebSocket connection (or similar long-polling mechanism) between the Clover server and the physical hardware to push the payment request.

## 5. Relevant Technical Details for AetherTable

AetherTable will likely utilize the following specific components:

*   **Ecommerce API:** For handling table-side payments via a customer's own mobile device (QR code flow).
*   **Merchant API (Inventory & Orders):** To pull the restaurant's menu, categories, and modifiers into the AetherTable interface and to push new orders back to the kitchen.
*   **Webhooks:** Specifically for `payment.created` and `order.updated` to ensure the table's digital state reflects the actual payment status.
*   **REST Pay Display:** If AetherTable is used by servers on a tablet to trigger payments on a Clover Mini or Flex at the table.

## 6. Documentation & Resources

*   **Clover Developer Docs:** [https://docs.clover.com/](https://docs.clover.com/) - The primary source for API references and integration guides.
*   **Fiserv Developer Portal:** [https://developer.fiserv.com/](https://developer.fiserv.com/) - For deeper integration into the Fiserv processing engine.
*   **Clover Sandbox:** [https://sandbox.dev.clover.com/](https://sandbox.dev.clover.com/) - Where developers create test merchant accounts and API tokens.
*   **Clover Community:** [https://community.clover.com/](https://community.clover.com/) - A forum for troubleshooting and developer support.
