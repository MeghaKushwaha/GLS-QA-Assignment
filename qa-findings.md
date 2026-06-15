# GLS Parcel Shipping - QA Challenge Submission

## What we tested

**Flow covered:** Parcel Configuration -> Cart -> Checkout (For both Guest user and Logged-In user)
**Tools used:** Browser (live product), Claude code (AI assistant)

---

## Exploratory Findings

### Finding 1: No address format validation (HIGH)
**Steps:** Enter house number = 'abs;, postcode = '99999' (Germany) or '00000' (France) -> Add to cart -> Proceed to checkout

**Result:** Form accepts both. Item adds to cart. "Buy now" button is fully active at payment screen. No Validation fires at any stage.

**Risk:** 1. Customer pays for a label that cannot be delivered. GLS absorbs the operational cost and Customer loses money.
2. As the above inputs weren't caught at configuration, cart or checkout, there is no proper address validation before payment. This can cause an incorrect order to be placed.

---

### Finding 2: Price display inconsistency between countries
- Germany: shown as **"From €X"**
- France: shown as flat **"€X"** with no "From" text

A customer switching from Germany to France sees the different price formatting. This could cause distrust or confusion and bad UI experience.

---

### Finding 3: Size dimension limits do not update per size selection
1. Dimension constraints are partially static. Individual static limit (max. length: 200 cm, max. width: 80 cm, max. height: 60 cm.) remains unchanged across XS-L only "Longest + shortest" parameter is updated. This could mislead customer in understanding the exact size of the parcel they are ordering.
2. For XL the measurement constraints are totally different which again confuses customer.

---

### Finding 4: Recipient email is optional for "Recipient Address" delivery option
At recipient form the email is optional but at the checkout it is mandatory. The logic feels inconsistent and may create confusion for the customer.

---

### Finding 5: Inconsistent error message when switching from "Parcel Shop/Station" to "Recipient Address"
Email is optional for Recipient Address but a mandatory field for Parcel Shop/Station. If we don't enter email address in Parcel Shop/Station and switch to Recipient Address same error message is shown. Ideally the errors should disappear and the user has switched the Delivery option. This shows inconsistency in logic of the address.

---

### Finding 6: Incorrect Checkout spelling
There is a spelling error in "To check out" which shows that the site is not very professional and might look trivial to a lot of customers.

---

### Finding 7: Buy now active before payment is processed
At checkout even though the checkout options are not selected the "Buy now" button is active and clicking it would probably cause an error which is not a good customer experience.

---

### Finding 8: No sender country field at checkout
The system implicitly assumes the sender is in Germany. Edge case: what if a non-German EU resident uses this ship within the GLS network?

---

### Finding 9: Discount code requires login
Guest users cannot apply discount code. This is not bug but an improvement as a customer with a valid promo code might abandon the checkout.

---


## Risk List

| # | Risk | Severity |
|---|------|----------|
| 1 | Invalid recipient address accepted through to payment | Critical |
| 2 | No postcode, House Number format validation for any country | High |
| 3 | Size dimension limits do not update per size selection | Medium |
| 4 | "Buy now" active before payment selected | Medium |
| 5 | Price display inconsistency (From €X vs €X) | Medium |
| 6 | Guest users excluded from discount codes | Medium |
| 7 | No sender country field | Low |
| 8 | Incorrect Checkout spelling | Low |
| 9 | ParcelShop unavailable for France and other countries except for Germany | Low |

---

## Required Reflections

### Understanding the Product

**What does this product care about more than other things?**  
This flow mostly cares about placing an order with minimal friction. This site is mainly for customers that want to place 2-3 orders instead of a bulk order by any company. This reduces the efforts of actually going to store and buying product and gives a leverage of getting the product delivered at door step. Ideal for customers who do not have a shop nearby and have to travel to buy parcel.

**Who are the primary users?**  
Private individuals who have to travel to buy a parcel. This site provides the leverage of getting the parcel of the required size at their doorstep.

**What assumptions did I have to make?**  
- No backend code or API access. I can only observe what the UI surfaces
- I assumed the product is live and these are real prices
- I did not complete any payment
- Pricing is standard and complies with the country rules.

---

### Quality Risks

**What could realistically go wrong for customers or the business?**  
- Customer enters wrong address → pays → parcel undeliverable → customer blames GLS
- Checkout errors mid-payment → customer double-charged or order lost

**Which risks worried me most, and why?**  
The address validation gap is of the most risk here as I was able to place orders with incorrect address(Post code and street). Every order that we place with invalid address results in a failed delivery that costs GLS.

---

### Decisions & Trade-offs

**What did I focus on?**  
I focused on the core path the most. My main focus was on correct address and country selection. I also put focus on the payment methods available which is again of importance in case of failures. I also gave importance to the error messages being displayed and required/optional fields that could impact the overall order placement. These were important and these are the areas that help build customer trust and a robust site.

**What did I intentionally not do?**  
- Did not test mobile flow in-depth
- Did not complete a payment
- Did not write testcases for Mobile flow

**What would I do next with one more day?**  
1. Verify all 25 country prices and compare the rates
2. Explore mobile flow to understand how the mobile interaction is working.
3. Focus on address book a bit more as I feel like that can cause a lot of bugs and order loses in future.
4. Write a better code for the mobile as well and web interaction

---

### Use of Tools / AI

**How did I use AI?**  
I did all the findings, test cases, and risk judgements on my own by manual exploration of the GLS site. I used AI (Claude) to turn my rough bullet notes into structured documentation, and to generate a first draft of the Playwright automation script based on the test cases I had already written.

**What did I accept, modify, or reject?**  
- **Accepted:** I accepted the finished testcases created on the basis of my rough notes. I did this so that the assignment is easy to navigate and well formatted.
- **Modified:** The automation script needed significant changes. AI initially generated selectors that didn't match the actual DOM, and assumed certain testIds existed that I had to correct after inspecting the GLS site.
- **Rejected:** AI suggested automating the full flow with proper documentation including checkout. I rejected this as the assignment was more focused on understanding the approach rather than giving a working solution.

**Did anything AI-generated seem misleading or incorrect?** 
Yes, AI created a vague documentation which needed to be updated. The words looked too AI generated so I had to write the whole down again. 
