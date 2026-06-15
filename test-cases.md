# GLS Parcel Shipping — Test Cases

---

### TC-01 — Ship a parcel within Germany
**Priority:** Critical  
**Steps:**
1. Go to parcel configuration page
2. Select destination
3. Fill recipient address
4. Select delivery option Recipient Address
5. Click "Add to shopping cart"
6. Fill sender details at checkout
7. Observe cart total

**Expected:** Parcel added to cart with correct price and address. 
**Observed:** Cart total is correct but "Buy now" is active before payment method is selected 
￼

---

### TC-02 — Postcode format validation (Germany)
**Priority:** Critical  
**Steps:**
1. Select destination: Germany
2. Fill recipient address
3. Enter postcode '00000'
4. Click "Add to shopping cart"

**Expected:** Error showing invalid German postcode  
**Observed:** Accepteda and I was able to add item to cart 
￼

---

### TC-03 — House number format validation
**Priority:** High  
**Steps:**
1. Fill recipient form
2. Enter house number 'abc'
3. Click "Add to shopping cart"

**Expected:** Error invalid house number 
**Observed:** I was able to add item added to cart 
￼

---

### TC-04 — Price updates on country change
**Priority:** High  
**Steps:**
1. Select destination Germany
2. Change destination to France
3. Change back to Germany

**Expected:** Price updates correctly each time 
**Observed:** Price was updated correctly but format changes from "From €X" (Germany) to "€X" (France) 
￼

---

### TC-05 — ParcelShop option unavailable for countries other than Germany
**Priority:** Medium  
**Steps:**
1. Select destination Germany
2. Change destination to France

**Expected:** ParcelShop option is visible  
**Observed:** no ParcelShop option available 
￼

---

### TC-06 — Required field validation on empty submit
**Priority:** High  
**Steps:**
1. Leave all recipient fields empty
2. Click "Add to shopping cart"

**Expected:** All required fields should be highlighted with error messages  
**Observed:** Works
￼

---

### TC-07 — Email format validation
**Priority:** Medium  
**Steps:**
1. Fill all required fields with valid data
2. Enter incorrect
3. Click "Add to shopping cart"

**Expected:** Email format error is visible  
**Observed:** Works
￼

---

### TC-08 — Size dimension disclaimer update on size change
**Priority:** Medium  
**Steps:**
1. Select size XS 
2. Select size M and note dimensions
3. Select size XL and note dimensions again

**Expected:** Dimension disclaimer is updated for each size  
**Observed:** there is some inconsistency is the disclaimer behaviour as some part of it is static and some dynamic which may confuse user.
￼

---

### TC-09 — "Buy now" should be disabled till payment method is selected
**Priority:** Medium  
**Steps:**
1. Proceed to checkout
2. Observe "Buy now" button before selecting a payment method
3. Select PayPal or Card
4. Observe "Buy now" button

**Expected:** "Buy now" should be disabled until a payment method is selected  
**Observed:** "Buy now" is active before any payment method is selected 
￼

---
