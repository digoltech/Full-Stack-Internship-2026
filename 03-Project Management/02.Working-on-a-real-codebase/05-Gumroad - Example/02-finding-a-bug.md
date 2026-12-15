# 05 · Gumroad — Part 2: Finding a Real Bug

> **Course:** Working on a real codebase · **05 Gumroad:** [Part 1: Understanding](01-understanding-the-codebase.md) · **Part 2** · [Part 3: Fixing it end to end](03-fixing-the-issue-end-to-end.md)
>
> **What this is:** how I found and confirmed a real checkout bug in Gumroad (commit `cb7b7a24`): **a buyer who types `.99` as their price gets an error instead of paying 99 cents.**

---

## Contents

1. [How I looked for bugs this time](#1-how-i-looked-for-bugs-this-time)
2. [Step 1: Think like a real user](#2-step-1-think-like-a-real-user)
3. [Step 2: Try the inputs quickly](#3-step-2-try-the-inputs-quickly)
4. [Step 3: Find out why](#4-step-3-find-out-why)
5. [Step 4: Follow the bad value to the screen](#5-step-4-follow-the-bad-value-to-the-screen)
6. [Step 5: Check the existing tests](#6-step-5-check-the-existing-tests)
7. [Step 6: Reproduce it with the real component](#7-step-6-reproduce-it-with-the-real-component)
8. [Step 7: Write the bug report](#8-step-7-write-the-bug-report)
9. [What this bug teaches](#9-what-this-bug-teaches)

---

## 1. How I looked for bugs this time

In Cal.com I found a bug by **reading** code. Here I used a different technique: **testing a feature with realistic, slightly unusual input**, the way a real user would. Both are everyday skills.

As in Cal.com, my environment couldn't open GitHub's issue pages, so I didn't start from their issue list. On a real job, start there.

---

## 2. Step 1: Think like a real user

While tracing checkout in [Part 1](01-understanding-the-codebase.md#72-the-price-field), I saw that the **"Name a fair price"** field converts typed text into cents. So I listed what real buyers around the world actually type into a price box:

| A buyer types | Meaning | Who types it like that |
|---|---|---|
| `12.50` | 12 dollars 50 | US, UK, India |
| `12,50` | 12 euros 50 | Germany, France, Brazil |
| `7,900` | 7,900 won | Korea (no cents) |
| `$12.50` | With a symbol | People who copy prices |
| `.99` | 99 cents | Common in the US: skipping the leading zero |
| `,50` | 50 cents | The European version of the same thing |
| `5.` | Halfway through typing `5.50` | Everyone, for a moment |

The first rows are the normal cases; the code clearly handles them (there are tests). **The last three are the edge cases**, and edge cases are where bugs live.

---

## 3. Step 2: Try the inputs quickly

The parser is a private function inside `app/javascript/utils/price.ts`, so I copied it into a quick Node script (throwaway, not committed) and fed it the list:

```bash
node -e '/* parseLocaleAwareCurrencyString copied from price.ts */
for (const s of [".99", "0.99", "$.99", ",50", "0,50", "5.", "12.5", "1,5"])
  console.log(JSON.stringify(s), "->", JSON.stringify(parse(s)))'
```

```text
".99"  -> null      ❌
"0.99" -> "0.99"    ✅
"$.99" -> null      ❌
",50"  -> null      ❌
"0,50" -> "0.50"    ✅
"5."   -> "5."      ✅
"12.5" -> "12.5"    ✅
"1,5"  -> "1.5"     ✅
```

`0.99` works, `.99` doesn't. **Same amount, one character less, completely different result.** That's a bug.

---

## 4. Step 3: Find out why

Here's the start of the function, with the line numbers that matter:

```ts
// app/javascript/utils/price.ts
const parseLocaleAwareCurrencyString = (currencyString: string): string | null => {
  if (!currencyString) return null;

  let parsedCurrency = currencyString.replace(/[^0-9.,]/gu, "");     // ".99"
  const negativePrefix = /\s*-/u.exec(currencyString) ? "-" : "",
    lastPeriodIndex = parsedCurrency.lastIndexOf("."),                // 0
    lastCommaIndex = parsedCurrency.lastIndexOf(","),                 // -1
    …

  // US style?
  if ((lastPeriodIndex >= parsedCurrency.length - 3 && lastPeriodIndex > 0) || …) { … }
  //                                                   ^^^^^^^^^^^^^^^^^^^ 0 > 0 is false

  // Euro style?
  if ((lastCommaIndex >= parsedCurrency.length - 3 && lastCommaIndex > 0) || …) { … }
  //                                                 ^^^^^^^^^^^^^^^^^^ -1 > 0 is false

  return lastCommaIndex === -1 && lastPeriodIndex === -1 ? negativePrefix + parsedCurrency : null;
  //                                 ^^^^^^^^^^^^^^^^^^^^^ 0 === -1 is false → null
};
```

I traced `.99` through it like a debugger would, writing the value of each variable as a comment ([module 02](../02-debugging-step-by-step.md#7-breakpoints-in-vs-code-and-chrome) shows how to do this with real breakpoints):

1. After cleaning: `".99"`. The period is at **index 0**.
2. Both style checks require the separator index to be **greater than 0**. Index 0 fails both.
3. The final line returns the number only if there's **no** separator at all. There is one, so it returns **`null`**.

**Root cause:** the code assumes there's always at least one digit before the decimal separator. `.99` and `,50` break that assumption.

---

## 5. Step 4: Follow the bad value to the screen

What does `null` actually do to a buyer? I followed it upward:

```mermaid
flowchart TD
    A["Buyer types .99 in<br/>'Name a fair price'"] --> B["PriceInput.handleChange<br/>parseCurrencyUnitStringToCents('usd', '.99')"]
    B --> C["price.ts parseLocaleAwareCurrencyString<br/>returns null 🐛"]
    C --> D["PriceInput calls onChange(null)<br/>field still shows '.99'"]
    D --> E["ConfigurationSelector<br/>price.value = null"]
    E --> F["Buyer leaves the field → checkPrice()<br/>(null ?? 0) < 99 minimum"]
    F --> G["❌ Field turns red:<br/>price treated as $0"]
```

The relevant lines in `ConfigurationSelector.tsx`:

```ts
onChange={(newPriceCents) => update({ price: { value: newPriceCents, error: false } })}
onBlur={() => (discountPending ? setCheckPriceWhenQuoted(true) : checkPrice())}

const checkPrice = () =>
  update(({ price }) => ({
    price: { ...price, error: (price.value ?? 0) < (pwywMinimumPriceCents ?? discountedPriceCents) },
  }));
```

And `config/currencies.json` sets the USD minimum to `"min_price": 99`.

**Impact:** a buyer who types `.99` (which is exactly the US minimum) sees their price field show an error, even though 99 cents is allowed. The screen shows `.99`, but the app thinks it's empty. Some buyers will retype it; some will give up. **On a payments platform, a confused buyer at checkout is lost money.**

> **Honest note:** I confirmed the chain by reading the code and with the component test below, not by clicking through the live site, because I couldn't run the Rails app (see [Part 1](01-understanding-the-codebase.md#6-step-5-install-and-run-what-you-can)).

---

## 6. Step 5: Check the existing tests

```bash
grep -n '"\.\|",' app/javascript/utils/price.test.ts | head
```

`price.test.ts` tests `"1.23"`, `"$1.50"`, `"500"` and `"abc"`, but **nothing without a leading digit**. `PriceInput.test.tsx` has a neat helper that **types one key at a time**, like a real keyboard, with tests for `7,900`, `7,90`, `12,345.67` and negative numbers. Again, no `.99`.

That helper was perfect for a realistic reproduction.

---

## 7. Step 6: Reproduce it with the real component

Copying a function into a script is quick, but it's a copy. A test against the **real** component is proof. I added two tests next to the existing typing tests, in the same style:

```tsx
// app/javascript/components/PriceInput.test.tsx
it("reads an amount typed without a leading zero", () => {
  const { input, onChange, type } = renderAmount("usd");
  type(".99");

  expect(input.value).toBe("0.99");
  expect(onChange).toHaveBeenLastCalledWith(99);
});

it("reads a comma decimal typed without a leading zero", () => {
  const { input, onChange, type } = renderAmount("eur");
  type(",50");

  expect(input.value).toBe(",50");
  expect(onChange).toHaveBeenLastCalledWith(50);
});
```

```bash
npx vitest run app/javascript/components/PriceInput.test.tsx
```

```text
× reads an amount typed without a leading zero
× reads a comma decimal typed without a leading zero

AssertionError: expected '.99' to be '0.99'
Expected: "0.99"
Received: ".99"

AssertionError: expected last "vi.fn()" call to have been called with [ 50 ]
(it was last called with null)

Tests  2 failed | 19 passed (21)
```

✅ **Bug reproduced in the real component.**

### A surprise worth knowing

My first draft also tested `$.99`, and **that test passed**. Typed one key at a time, `$` alone is read as an empty amount and turned into `0`, so the field becomes `0`, then `0.`, `0.9`, `0.99`. Pasting `$.99` in one go still fails at the parser level (I kept that case in the `price.ts` tests in Part 3). **Lesson:** typing key by key and pasting can behave differently. Test the way users actually behave, and don't assume.

---

## 8. Step 7: Write the bug report

Gumroad's `CONTRIBUTING.md` says bug reports go to **support@gumroad.com** by email, not GitHub issues. Here's the report I'd send (I didn't send it, because this was a training exercise):

```text
Subject: Price typed without a leading zero (".99") is treated as empty at checkout

What happens
On a pay-what-you-want product, typing ".99" in "Name a fair price" leaves the
amount empty. On blur, the field shows the price-too-low error, although
$0.99 is the USD minimum. The same happens with ",50" for euro prices.

Steps to reproduce
1. Open any pay-what-you-want product priced in USD.
2. Type .99 in "Name a fair price".
3. Click outside the field: it turns red.
Typing 0.99 works.

Cause
parseLocaleAwareCurrencyString (app/javascript/utils/price.ts) only accepts a
separator at index > 0, so ".99" returns null and PriceInput reports null cents.

Found on commit cb7b7a24. Reproduced with a PriceInput component test.
```

---

## 9. What this bug teaches

- **Test with real-world input:** different countries, different habits, half-typed values.
- **Same value, different spelling** (`0.99` vs `.99`) is a classic source of bugs.
- **Look for hidden assumptions:** "there's always a digit before the separator" was never written down, but the code depended on it.
- **Follow the bad value to the user:** `null` in a helper became "your price is too low" on screen. That's what makes a bug worth fixing.
- **Prove it with the real code**, not only a copy.

---

**Previous:** [← Part 1: Understanding](01-understanding-the-codebase.md) · **Next:** [Part 3: Fixing it end to end →](03-fixing-the-issue-end-to-end.md)
