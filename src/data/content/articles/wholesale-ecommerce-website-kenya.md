# Wholesale ecommerce in Kenya: packs, bulk prices and repeat ordering

A wholesale website needs to represent how your sales team actually accepts orders: the selling unit, pack size, customer price, minimum quantity and delivery terms. A retail cart with larger quantities is not automatically a useful B2B ordering portal. Write these rules down and test a realistic repeat order before committing to the build.

## [Start with your actual selling unit](https://kendesigners.com/articles/wholesale-ecommerce-website-kenya/\#start-with-your-actual-selling-unit)

List whether each product sells as a pair, piece, carton, bale or mixed pack. State the number of units in a pack and how variations such as size or colour are selected. A retailer must be able to understand the payable total without multiplying figures mentally or asking your team to clarify every item.

Consider an illustrative shoe carton containing 12 pairs. If the catalogue displays a per-pair price, the cart must still calculate and explain the carton total. A price of KES 800 per pair would make that example carton KES 9,600 before any separately stated charges. These numbers illustrate arithmetic, not an actual supplier or Ken Designers price. Decide whether mixed sizes consume one pack or create separate stock items.

## [Separate minimums from quantity increments](https://kendesigners.com/articles/wholesale-ecommerce-website-kenya/\#separate-minimums-from-quantity-increments)

A minimum order value, minimum units and pack increment solve different problems. A store might require at least two cartons, but also allow only complete cartons. An order can meet the money threshold while still containing an invalid quantity. Give the developer examples of valid and invalid baskets, including returns and repeat orders.

Document whether the rule applies per product, category, buyer group or whole basket. Choose how the customer sees the explanation before checkout. Avoid a generic payment failure when the actual problem is an invalid pack size. A useful message tells the buyer which requirement is unmet and how to adjust the order.

## [Choose public pricing or buyer accounts deliberately](https://kendesigners.com/articles/wholesale-ecommerce-website-kenya/\#choose-public-pricing-or-buyer-accounts-deliberately)

Public wholesale prices can reduce repetitive questions; approved accounts can support negotiated price lists and restricted catalogues. Approval adds work: someone must review requests, assign prices and maintain access when staff change. Decide whether new customers can enquire before approval, and who is responsible for responding.

WooCommerce's wholesale extension documentation describes role-based pricing and minimum quantities for that particular product. It does not mean every WooCommerce installation includes those rules. Ask the developer whether the proposal uses an extension, custom logic or a separate portal, and how its licence, support and future migration are handled. Test the price shown to a guest, approved retailer and staff user.

[Need a hand with this?Ecommerce website development in KenyaSee how we do it →](https://kendesigners.com/services/ecommerce-website-development-kenya/)

## [Give suppliers a repeat-order demonstration](https://kendesigners.com/articles/wholesale-ecommerce-website-kenya/\#give-suppliers-a-repeat-order-demonstration)

Use these checks to compare proposals against your real workflow. Mark each requirement as included, optional or excluded, and record the person responsible.

| Scenario | Expected behaviour |
| --- | --- |
| One unit entered for a full carton | Explain the selling unit and prevent an invalid purchase |
| Approved buyer logs in | Show the assigned catalogue and price without exposing another buyer's terms |
| Pack temporarily unavailable | Explain stock or lead-time status before accepting the order |
| Buyer reorders last month's basket | Use current availability/prices and ask for confirmation |
| Order placed through WhatsApp | Carry item, variation, pack quantity and source into the enquiry |
| Payment pending | Keep payment status separate from dispatch approval |

Wholesale website acceptance checks

## [Plan the order handover and stock promise](https://kendesigners.com/articles/wholesale-ecommerce-website-kenya/\#plan-the-order-handover-and-stock-promise)

An enquiry-based catalogue may be a sensible first phase when stock and delivery need manual confirmation. A transactional store suits orders the business can price, accept and fulfil consistently. Do not label a WhatsApp basket as a paid order or imply an M-Pesa integration is live before it is configured and tested.

Define when stock is reserved, when the reservation expires and whether your team can replace an unavailable variation. If stock is shared with a shop, use the [POS and ecommerce integration guide](https://kendesigners.com/articles/online-store-stock-pos-sync-kenya/) to scope the update rules. Delivery quotations and credit arrangements should follow approved business terms rather than being invented by a developer.

## [Prepare catalogue data and measure useful results](https://kendesigners.com/articles/wholesale-ecommerce-website-kenya/\#prepare-catalogue-data-and-measure-useful-results)

Build a clean spreadsheet with stable product codes, selling units, pack quantities, prices, variation rules and images. Agree who maintains each field after launch. A large catalogue of inconsistent rows can cost more to clean than the storefront itself. Start with a representative category and validate it before importing everything.

Our [Jinsoko portfolio page](https://kendesigners.com/work/jinsoko/) provides relevant wholesale context, not a claim that every project needs identical features. Use the [ecommerce cost guide](https://kendesigners.com/articles/ecommerce-website-cost-kenya/) and send the [ecommerce team](https://kendesigners.com/services/ecommerce-website-development-kenya/) a sample catalogue and five common order scenarios. Judge the result by correctly specified orders, response effort and suitable repeat buyers, not catalogue visits alone.

## Questions people ask

Do wholesale customers need accounts?+

Only if approval, private prices, order history or negotiated terms justify them. Public ordering or quotation can be a simpler first phase.

Can an order go to WhatsApp instead of online payment?+

Yes. Clearly describe it as an order request or enquiry, carry complete item details, and confirm stock, price and payment separately.

Is a minimum order quantity the same as a minimum order value?+

No. Quantity counts units or packs; value measures the basket amount. Both may apply and need independent validation.

## Put this guide to work

Download a practical template, fill in your requirements and bring it to your project conversation.

- [Buyer decision and acceptance worksheet ↓](https://kendesigners.com/resources/wholesale-ecommerce-website-kenya-worksheet.txt)
  Record your requirements, compare supplier answers and test the finished workflow. No signup required.


 [Discuss my project](https://wa.me/254758958928?text=Hi%20Ken%20Designers%2C%20I%27m%20interested%20in%20a%20project%20quotation%20after%20reading%20%22Wholesale%20ecommerce%20in%20Kenya%3A%20packs%2C%20bulk%20prices%20and%20repeat%20ordering%22.%20My%20business%3A%20%5Btype%20and%20location%5D.%20Goal%3A%20%5Bwhat%20should%20improve%5D.%20Current%20website%20or%20tools%3A%20%5Bdetails%5D.%20Required%20features%3A%20%5Blist%5D.%20Budget%20range%3A%20%5BKES%5D.%20Target%20date%3A%20%5Bdate%5D.%20I%27m%20reaching%20out%20from%20this%20page%3A%20https%3A%2F%2Fkendesigners.com%2Farticles%2Fwholesale-ecommerce-website-kenya%2F)

## Sources and research notes

Sources checked 13 October 2026. Recommendations and labelled scenarios are editorial guidance. Provider prices and capabilities can change; confirm them before purchasing.

- [WooCommerce: wholesale extension documentation](https://woocommerce.com/document/wholesale/wholesale-for-woocommerce/)
  This particular extension documents wholesale roles/prices and minimum quantities; these are not assumed core capabilities or a blanket recommendation.

- [WooCommerce: product and inventory settings](https://woocommerce.com/document/configuring-woocommerce-settings/products/)
  Stock settings, notifications and backorder choices; a separate POS integration must be specified and tested.

- [Safaricom: Daraja developer portal](https://developer.safaricom.co.ke/)
  Official M-Pesa API entry point; account eligibility, production access and applicable terms need direct confirmation.


Share [WhatsApp](https://wa.me/?text=Wholesale%20ecommerce%20in%20Kenya%3A%20packs%2C%20bulk%20prices%20and%20repeat%20ordering%20https%3A%2F%2Fkendesigners.com%2Farticles%2Fwholesale-ecommerce-website-kenya%2F) [LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fkendesigners.com%2Farticles%2Fwholesale-ecommerce-website-kenya%2F) [X](https://twitter.com/intent/tweet?url=https%3A%2F%2Fkendesigners.com%2Farticles%2Fwholesale-ecommerce-website-kenya%2F&text=Wholesale%20ecommerce%20in%20Kenya%3A%20packs%2C%20bulk%20prices%20and%20repeat%20ordering) [Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fkendesigners.com%2Farticles%2Fwholesale-ecommerce-website-kenya%2F)

![Ken Designers](https://kendesigners.com/media/logo-k.webp)

About this guide

[Ken Designers editorial team](https://kendesigners.com/about/)

AI-assisted research and original buyer checklists from the studio. Official documentation is linked above; examples are illustrative and do not describe verified client outcomes.

[Ask Ken on WhatsApp](https://wa.me/254758958928?text=Hi%20Ken%20Designers%2C%20I%27m%20interested%20in%20help%20after%20reading%20%22Wholesale%20ecommerce%20in%20Kenya%3A%20packs%2C%20bulk%20prices%20and%20repeat%20ordering%22.%20I%27m%20reaching%20out%20from%20this%20page%3A%20https%3A%2F%2Fkendesigners.com%2Farticles%2Fwholesale-ecommerce-website-kenya%2F)
