# POS and ecommerce integration in Kenya: keep shop and online stock consistent

Connecting a POS to an online store requires more than copying product quantities. Decide which system owns the stock record, when each sale reserves or removes units, and what happens during returns or an internet outage. Test simultaneous sales and recovery before calling the integration reliable.

## [Name the authoritative stock record](https://kendesigners.com/articles/online-store-stock-pos-sync-kenya/\#name-the-authoritative-stock-record)

Choose whether the POS, a central inventory service or the ecommerce platform is responsible for the final quantity. Two systems freely overwriting each other can lose transactions even when their screens look correct. Write down which system may create products, change prices, receive stock and approve adjustments.

For a hypothetical shop, the central record may hold 10 sellable units while tills and the website report movements. If the POS instead owns inventory, the online store needs a defined update process and a way to display unavailable or uncertain stock. The right arrangement depends on the actual systems and network conditions; no platform name resolves it automatically.

## [Match products and variants before integrating](https://kendesigners.com/articles/online-store-stock-pos-sync-kenya/\#match-products-and-variants-before-integrating)

Create one stable identifier for every sellable item or variation. A shirt in blue, size medium, should not be confused with another size just because the displayed name is similar. Define barcode, SKU, unit, pack and location relationships. Import a representative sample and compare both systems before the full catalogue.

Avoid merging records solely on product titles, which staff may edit. Decide how discontinued items, duplicate barcodes and pack conversions are handled. A carton received into the warehouse may become individual units at the till. The conversion must be recorded once through an agreed operation rather than added independently to both quantities.

## [Separate available, reserved and damaged stock](https://kendesigners.com/articles/online-store-stock-pos-sync-kenya/\#separate-available-reserved-and-damaged-stock)

Agree whether an unpaid online order reserves units, how long the reservation lasts and which event releases it. A payment timeout should not permanently lock stock. A late payment needs a review rule if the reservation has expired and the last unit has already sold elsewhere.

Returned goods may be sellable, damaged or awaiting inspection. Automatically returning every refund to sellable stock can create orders the warehouse cannot fulfil. Record stock status as well as payment status. WooCommerce documents product stock settings, but cross-channel reservations and return handling still need an implementation-specific design.

[Need a hand with this?POS systems for Kenyan businessesSee how we do it →](https://kendesigners.com/services/pos-system-kenya/)

## [Test conflicts instead of only normal sales](https://kendesigners.com/articles/online-store-stock-pos-sync-kenya/\#test-conflicts-instead-of-only-normal-sales)

Use these checks to compare proposals against your real workflow. Mark each requirement as included, optional or excluded, and record the person responsible.

| Scenario | Evidence of correct handling |
| --- | --- |
| Website and till sell the last unit | Defined winner or rejection/review rule; no unexplained negative stock |
| Same update delivered twice | Movement is applied once, with a traceable event reference |
| Till sells offline | Local record retained; reconnect reconciliation is documented |
| Order cancelled before payment | Reservation released under the agreed rule |
| Damaged return | Inspection state prevents accidental resale |
| Branch transfer | Units are not simultaneously available at both locations |

Stock integration acceptance script

## [Agree behaviour when the network fails](https://kendesigners.com/articles/online-store-stock-pos-sync-kenya/\#agree-behaviour-when-the-network-fails)

An offline till can continue recording sales locally, but the public store may not yet know those units have sold. Choose the acceptable risk: hold a stock buffer, temporarily disable uncertain items, or require staff confirmation for scarce stock. Explain the limitation to the business owner instead of promising perfect live synchronisation during disconnection.

On reconnect, the system should identify queued movements, apply each once and show any conflicts that need review. Ask for a demonstration that interrupts the connection during a sale and then reconnects. A screenshot of two matching quantities after a normal transaction does not prove recovery. Include printer, payment and receipt behaviour separately in the test.

## [Plan monitoring, ownership and support](https://kendesigners.com/articles/online-store-stock-pos-sync-kenya/\#plan-monitoring-ownership-and-support)

Give staff an exception list showing failed updates and unresolved differences. Decide who investigates and how quickly a broken connection should be noticed. Keep useful event history without unnecessarily exposing customer or payment details. Integration credentials belong in the appropriate protected server configuration, not a public page or spreadsheet shared with every cashier.

Our [Good Morning Baby Shop POS portfolio](https://kendesigners.com/work/goodmorning-baby-shop-pos/) provides relevant POS context; it is not a promise that any external till is already compatible. Use the [POS buying guide](https://kendesigners.com/articles/pos-system-buying-guide-kenya/) and send the [POS team](https://kendesigners.com/services/pos-system-kenya/) your system names, catalogue sample, branches and offline requirements. Ask for a scoped demonstration before approving a broad integration claim.

## Questions people ask

Can any POS connect to WooCommerce?+

Not automatically. Check supported APIs, data models, licences, account access and integration maintenance for the specific POS.

Can offline and online stock stay perfectly current?+

A disconnected till cannot instantly communicate its sales to the website. Define buffers, restrictions or manual confirmation and a tested recovery process.

What should I demonstrate before signing off?+

Simultaneous last-unit sales, duplicated updates, cancellations, returns, branch transfers and offline recovery, using the agreed expected outcomes.

## Put this guide to work

Download a practical template, fill in your requirements and bring it to your project conversation.

- [Buyer decision and acceptance worksheet ↓](https://kendesigners.com/resources/online-store-stock-pos-sync-kenya-worksheet.txt)
  Record your requirements, compare supplier answers and test the finished workflow. No signup required.


 [Discuss my project](https://wa.me/254758958928?text=Hi%20Ken%20Designers%2C%20I%27m%20interested%20in%20a%20project%20quotation%20after%20reading%20%22POS%20and%20ecommerce%20integration%20in%20Kenya%3A%20keep%20shop%20and%20online%20stock%20consistent%22.%20My%20business%3A%20%5Btype%20and%20location%5D.%20Goal%3A%20%5Bwhat%20should%20improve%5D.%20Current%20website%20or%20tools%3A%20%5Bdetails%5D.%20Required%20features%3A%20%5Blist%5D.%20Budget%20range%3A%20%5BKES%5D.%20Target%20date%3A%20%5Bdate%5D.%20I%27m%20reaching%20out%20from%20this%20page%3A%20https%3A%2F%2Fkendesigners.com%2Farticles%2Fonline-store-stock-pos-sync-kenya%2F)

## Sources and research notes

Sources checked 13 October 2026. Recommendations and labelled scenarios are editorial guidance. Provider prices and capabilities can change; confirm them before purchasing.

- [WooCommerce: product and inventory settings](https://woocommerce.com/document/configuring-woocommerce-settings/products/)
  Stock settings, notifications and backorder choices; a separate POS integration must be specified and tested.

- [ERPNext: data import](https://docs.frappe.io/erpnext/data-import)
  Template-based record imports and validation; importing records does not by itself validate an entire business migration.


Share [WhatsApp](https://wa.me/?text=POS%20and%20ecommerce%20integration%20in%20Kenya%3A%20keep%20shop%20and%20online%20stock%20consistent%20https%3A%2F%2Fkendesigners.com%2Farticles%2Fonline-store-stock-pos-sync-kenya%2F) [LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fkendesigners.com%2Farticles%2Fonline-store-stock-pos-sync-kenya%2F) [X](https://twitter.com/intent/tweet?url=https%3A%2F%2Fkendesigners.com%2Farticles%2Fonline-store-stock-pos-sync-kenya%2F&text=POS%20and%20ecommerce%20integration%20in%20Kenya%3A%20keep%20shop%20and%20online%20stock%20consistent) [Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fkendesigners.com%2Farticles%2Fonline-store-stock-pos-sync-kenya%2F)

![Ken Designers](https://kendesigners.com/media/logo-k.webp)

About this guide

[Ken Designers editorial team](https://kendesigners.com/about/)

AI-assisted research and original buyer checklists from the studio. Official documentation is linked above; examples are illustrative and do not describe verified client outcomes.

[Ask Ken on WhatsApp](https://wa.me/254758958928?text=Hi%20Ken%20Designers%2C%20I%27m%20interested%20in%20help%20after%20reading%20%22POS%20and%20ecommerce%20integration%20in%20Kenya%3A%20keep%20shop%20and%20online%20stock%20consistent%22.%20I%27m%20reaching%20out%20from%20this%20page%3A%20https%3A%2F%2Fkendesigners.com%2Farticles%2Fonline-store-stock-pos-sync-kenya%2F)
