import { handleInput, clearInput, getOrder } from '../src/Order.js';

describe("Dar Medina order flow", function () {

  beforeEach(function () {
    clearInput();
  });

  // ── Welcome ──────────────────────────────────────────────────────────────

  it("welcome message contains Dar Medina", function () {
    const result = handleInput("hi");
    expect(result.join(' ')).toContain('Dar Medina');
  });

  // ── Item selection ────────────────────────────────────────────────────────

  it("'tagine' after welcome leads to size question", function () {
    handleInput("hi");
    const result = handleInput("tagine");
    expect(result.join(' ').toLowerCase()).toMatch(/small|large/);
  });

  it("'couscous' after welcome leads to size question", function () {
    handleInput("hi");
    const result = handleInput("couscous");
    expect(result.join(' ').toLowerCase()).toMatch(/small|large/);
  });

  it("'recommend' leads to a suggestion", function () {
    handleInput("hi");
    const result = handleInput("recommend");
    expect(result.join(' ').toLowerCase()).toMatch(/tagine|couscous|kefta/);
  });

  it("'something light' leads to couscous suggestion", function () {
    handleInput("hi");
    const result = handleInput("something light");
    expect(result.join(' ').toLowerCase()).toContain('couscous');
  });

  // ── Size selection ────────────────────────────────────────────────────────

  it("'small' after item selection leads to protein question", function () {
    handleInput("hi");
    handleInput("tagine");
    const result = handleInput("small");
    expect(result.join(' ').toLowerCase()).toMatch(/lamb|chicken|veggie|protein/);
  });

  it("'large' after item selection leads to protein question", function () {
    handleInput("hi");
    handleInput("tagine");
    const result = handleInput("large");
    expect(result.join(' ').toLowerCase()).toMatch(/lamb|chicken|veggie|protein/);
  });

  // ── Protein selection → drink upsell ──────────────────────────────────────

  it("'lamb' leads to drink upsell question", function () {
    handleInput("hi");
    handleInput("tagine");
    handleInput("small");
    const result = handleInput("lamb");
    expect(result.join(' ').toLowerCase()).toMatch(/tea|lassi|water|drink/);
  });

  it("'chicken' leads to drink upsell question", function () {
    handleInput("hi");
    handleInput("couscous");
    handleInput("small");
    const result = handleInput("chicken");
    expect(result.join(' ').toLowerCase()).toMatch(/tea|lassi|water|drink/);
  });

  it("'veggie' leads to drink upsell question", function () {
    handleInput("hi");
    handleInput("couscous");
    handleInput("large");
    const result = handleInput("veggie");
    expect(result.join(' ').toLowerCase()).toMatch(/tea|lassi|water|drink/);
  });

  // ── Upsell → add-more ────────────────────────────────────────────────────

  it("'mint tea' during upsell leads to add-more question", function () {
    handleInput("hi");
    handleInput("tagine");
    handleInput("small");
    handleInput("lamb");
    const result = handleInput("mint tea");
    expect(result.join(' ').toLowerCase()).toMatch(/another|more|yes|no/);
  });

  it("'no' during upsell leads to add-more question", function () {
    handleInput("hi");
    handleInput("tagine");
    handleInput("small");
    handleInput("lamb");
    const result = handleInput("no");
    expect(result.join(' ').toLowerCase()).toMatch(/another|more|yes|no/);
  });

  // ── Add-more decisions ────────────────────────────────────────────────────

  it("'yes' during add-more goes back to item selection", function () {
    handleInput("hi");
    handleInput("tagine");
    handleInput("small");
    handleInput("lamb");
    handleInput("no");           // upsell → addingMore
    const result = handleInput("yes");  // addingMore → choosingItem
    expect(result.join(' ').toLowerCase()).toMatch(/tagine|couscous|kefta|what|else|another/);
  });

  it("'no' during add-more shows summary with $ and Total", function () {
    handleInput("hi");
    handleInput("tagine");
    handleInput("small");
    handleInput("lamb");
    handleInput("no");           // upsell → addingMore
    const result = handleInput("no");   // addingMore → done
    const text = result.join(' ');
    expect(text).toContain('$');
    expect(text).toContain('Total');
  });

  // ── getOrder ─────────────────────────────────────────────────────────────

  it("getOrder returns a non-empty array after completing an order", function () {
    handleInput("hi");
    handleInput("tagine");
    handleInput("small");
    handleInput("lamb");
    handleInput("no");  // upsell (no drink)
    handleInput("no");  // add-more → done
    const order = getOrder();
    expect(order.length).toBeGreaterThan(0);
  });

});
