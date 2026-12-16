# Ecommerce delivery in Kenya: quote fees, manage pickup and handle returns

An online store should explain where it delivers, what the customer pays and when the order is confirmed before collecting payment. Delivery design also includes pickup, address clarification, failed attempts and returns. Start with the areas your team can serve reliably and test edge cases rather than promising identical service across Kenya.

## [Map service areas using real fulfilment capability](https://kendesigners.com/articles/ecommerce-delivery-returns-kenya/\#map-service-areas-using-real-fulfilment-capability)

Ask the fulfilment team to list routinely served locations, excluded areas, pickup points and items needing special handling. County alone may be too broad to determine an actual delivery cost. A Nairobi county address can still have different route, timing or access requirements. Choose the level of detail your business can maintain without confusing shoppers.

For an illustrative store, central Nairobi could have an approved local-delivery option while another town needs a courier quotation. The precise fee and promise must come from the business or courier agreement. Do not publish invented nationwide rates to make checkout appear complete. If a fee needs confirmation, state that clearly before the buyer commits to payment.

## [Choose the matching and fallback rules](https://kendesigners.com/articles/ecommerce-delivery-returns-kenya/\#choose-the-matching-and-fallback-rules)

In WooCommerce, customers match a configured shipping zone and see its available methods. Zone order matters when areas overlap. This is a platform mechanism, not a complete Kenyan logistics policy. Your developer still needs the intended matching rules, fallback behaviour and how unusual addresses are clarified.

Test supported and unsupported addresses, pickup and special product combinations. An undefined destination should not silently receive free shipping. Avoid requiring a postal code when your actual delivery team uses a different address workflow unless the service needs it. Ask for a usable location description, contact number and landmark where operationally appropriate, collecting only what fulfilment requires.

## [State delivery assumptions before payment](https://kendesigners.com/articles/ecommerce-delivery-returns-kenya/\#state-delivery-assumptions-before-payment)

Describe whether an estimate starts after payment, stock confirmation or dispatch. Explain weekends, preorder items, remote routes and bulky goods where relevant. If some items ship separately, decide whether the customer sees one charge or multiple charges and what happens when only part of the basket is available.

A checkout total should make product price, delivery and any other applicable approved charges understandable. Be explicit about pickup location and hours. If pickup stock differs from dispatch stock, do not offer collection simply because a product exists in the main warehouse. Link the rules to actual inventory and staff responsibilities.

[Need a hand with this?Ecommerce website development in KenyaSee how we do it →](https://kendesigners.com/services/ecommerce-website-development-kenya/)

## [Test checkout and fulfilment together](https://kendesigners.com/articles/ecommerce-delivery-returns-kenya/\#test-checkout-and-fulfilment-together)

Use these checks to compare proposals against your real workflow. Mark each requirement as included, optional or excluded, and record the person responsible.

| Test | Question to resolve |
| --- | --- |
| Supported local address | Does the correct method and approved fee appear? |
| Unsupported destination | Is the limitation explained before payment? |
| Pickup selection | Are location, hours and collection confirmation clear? |
| Mixed basket | Do bulky, preorder or restricted items change the promise? |
| Failed delivery attempt | Who contacts the buyer and approves another attempt? |
| Returned damaged parcel | Who records evidence, updates stock and decides the next action? |

Delivery and return acceptance scenarios

## [Keep dispatch and payment records separate](https://kendesigners.com/articles/ecommerce-delivery-returns-kenya/\#keep-dispatch-and-payment-records-separate)

An order can be paid and still waiting for stock or packing. A dispatched parcel is not necessarily delivered. Use distinct states and a staff checklist so customer messages reflect the actual event. If tracking is manual, identify the person entering reference numbers and explain what the customer can see.

Handle payment confirmation through the agreed gateway and server workflow, rather than assuming a screenshot is final proof. See our [M-Pesa explanation](https://kendesigners.com/articles/how-mpesa-stk-push-works/) for the basic distinction. Limit order detail access to authorised staff and customers. Do not send private addresses or payment information into public tracking pages.

## [Turn the returns policy into an operating process](https://kendesigners.com/articles/ecommerce-delivery-returns-kenya/\#turn-the-returns-policy-into-an-operating-process)

Write customer-facing terms with the responsible business team and obtain suitable legal review where required. This guide covers implementation questions, not Kenyan consumer-law advice. Specify how a customer requests help, what evidence staff need, who approves a return and how updates are communicated. A policy copied from another store might not match your products or obligations.

Returned stock may need inspection before becoming sellable. Record the reason, item condition, stock outcome and any separately approved refund or replacement. Give developers those steps and test them with a labelled scenario. Bring your current courier arrangements and basket examples to our [ecommerce team](https://kendesigners.com/services/ecommerce-website-development-kenya/), using the [store cost guide](https://kendesigners.com/articles/ecommerce-website-cost-kenya/) to identify delivery work in the quote.

## Questions people ask

Should all Kenyan counties have one delivery fee?+

Only if your actual fulfilment arrangement supports it. Use approved service areas, methods and rates; a county label alone may not capture the cost.

Can customers collect from the shop?+

Yes, if pickup availability, location, hours, stock and collection confirmation are configured and tested.

Does a delivery policy replace legal review?+

No. The business should verify its terms and obligations appropriately. Website implementation must reflect the approved policy.

## Put this guide to work

Download a practical template, fill in your requirements and bring it to your project conversation.

- [Buyer decision and acceptance worksheet ↓](https://kendesigners.com/resources/ecommerce-delivery-returns-kenya-worksheet.txt)
  Record your requirements, compare supplier answers and test the finished workflow. No signup required.


 [Discuss my project](https://wa.me/254758958928?text=Hi%20Ken%20Designers%2C%20I%27m%20interested%20in%20a%20project%20quotation%20after%20reading%20%22Ecommerce%20delivery%20in%20Kenya%3A%20quote%20fees%2C%20manage%20pickup%20and%20handle%20returns%22.%20My%20business%3A%20%5Btype%20and%20location%5D.%20Goal%3A%20%5Bwhat%20should%20improve%5D.%20Current%20website%20or%20tools%3A%20%5Bdetails%5D.%20Required%20features%3A%20%5Blist%5D.%20Budget%20range%3A%20%5BKES%5D.%20Target%20date%3A%20%5Bdate%5D.%20I%27m%20reaching%20out%20from%20this%20page%3A%20https%3A%2F%2Fkendesigners.com%2Farticles%2Fecommerce-delivery-returns-kenya%2F)

## Sources and research notes

Sources checked 13 October 2026. Recommendations and labelled scenarios are editorial guidance. Provider prices and capabilities can change; confirm them before purchasing.

- [WooCommerce: shipping zones](https://woocommerce.com/document/setting-up-shipping-zones/)
  Addresses match a configured shipping zone; zone ordering affects available methods.

- [WooCommerce: product and inventory settings](https://woocommerce.com/document/configuring-woocommerce-settings/products/)
  Stock settings, notifications and backorder choices; a separate POS integration must be specified and tested.

- [Safaricom: Daraja developer portal](https://developer.safaricom.co.ke/)
  Official M-Pesa API entry point; account eligibility, production access and applicable terms need direct confirmation.


Share [WhatsApp](https://wa.me/?text=Ecommerce%20delivery%20in%20Kenya%3A%20quote%20fees%2C%20manage%20pickup%20and%20handle%20returns%20https%3A%2F%2Fkendesigners.com%2Farticles%2Fecommerce-delivery-returns-kenya%2F) [LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fkendesigners.com%2Farticles%2Fecommerce-delivery-returns-kenya%2F) [X](https://twitter.com/intent/tweet?url=https%3A%2F%2Fkendesigners.com%2Farticles%2Fecommerce-delivery-returns-kenya%2F&text=Ecommerce%20delivery%20in%20Kenya%3A%20quote%20fees%2C%20manage%20pickup%20and%20handle%20returns) [Facebook](https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fkendesigners.com%2Farticles%2Fecommerce-delivery-returns-kenya%2F)

![Ken Designers](https://kendesigners.com/media/logo-k.webp)

About this guide

[Ken Designers editorial team](https://kendesigners.com/about/)

AI-assisted research and original buyer checklists from the studio. Official documentation is linked above; examples are illustrative and do not describe verified client outcomes.

[Ask Ken on WhatsApp](https://wa.me/254758958928?text=Hi%20Ken%20Designers%2C%20I%27m%20interested%20in%20help%20after%20reading%20%22Ecommerce%20delivery%20in%20Kenya%3A%20quote%20fees%2C%20manage%20pickup%20and%20handle%20returns%22.%20I%27m%20reaching%20out%20from%20this%20page%3A%20https%3A%2F%2Fkendesigners.com%2Farticles%2Fecommerce-delivery-returns-kenya%2F)
