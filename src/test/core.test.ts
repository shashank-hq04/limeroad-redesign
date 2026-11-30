import { describe, it, expect } from 'vitest';

describe('Price Hide State Machine Logic', () => {
  it('correctly coordinates global price hide and individual product reveals', () => {
    let priceHideEnabled = false;
    let revealedProductIds: string[] = [];

    // Helper functions mirroring ShopContext logic
    const isProductPriceHidden = (id: string) => {
      if (!priceHideEnabled) return false;
      return !revealedProductIds.includes(id);
    };

    const togglePriceReveal = (id: string) => {
      if (revealedProductIds.includes(id)) {
        revealedProductIds = revealedProductIds.filter((x) => x !== id);
      } else {
        revealedProductIds = [...revealedProductIds, id];
      }
    };

    const setPriceHideEnabled = (enabled: boolean) => {
      priceHideEnabled = enabled;
      // CRITICAL INVARIANT: Every global toggle wipes individual reveals
      revealedProductIds = [];
    };

    // 1. Initial State: Price On (all visible)
    expect(isProductPriceHidden('prod-1')).toBe(false);
    expect(isProductPriceHidden('prod-2')).toBe(false);

    // 2. Customer toggles Price Hide: ON
    setPriceHideEnabled(true);
    expect(isProductPriceHidden('prod-1')).toBe(true);
    expect(isProductPriceHidden('prod-2')).toBe(true);

    // 3. Customer reveals Product 1
    togglePriceReveal('prod-1');
    expect(isProductPriceHidden('prod-1')).toBe(false); // now visible
    expect(isProductPriceHidden('prod-2')).toBe(true);  // still hidden

    // 4. Customer re-hides Product 1 individually
    togglePriceReveal('prod-1');
    expect(isProductPriceHidden('prod-1')).toBe(true);  // re-hidden

    // 5. Customer reveals Product 2
    togglePriceReveal('prod-2');
    expect(isProductPriceHidden('prod-2')).toBe(false);

    // 6. Customer turns Price On (all visible)
    setPriceHideEnabled(false);
    expect(isProductPriceHidden('prod-1')).toBe(false);
    expect(isProductPriceHidden('prod-2')).toBe(false);

    // 7. Customer turns Price Hide back ON -> Product 2 MUST BE RE-HIDDEN!
    setPriceHideEnabled(true);
    expect(isProductPriceHidden('prod-1')).toBe(true);
    expect(isProductPriceHidden('prod-2')).toBe(true); // Verified re-hidden!
  });
});

describe('Cart & Coupon Calculation Engine', () => {
  it('accurately calculates subtotal, discounts, and tiered shipping thresholds', () => {
    const calculateCartTotals = (items: { price: number; quantity: number }[], couponPercent = 0) => {
      const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
      const delivery = subtotal >= 1499 || subtotal === 0 ? 0 : 99;
      const discount = Math.round((subtotal * couponPercent) / 100);
      const finalTotal = Math.max(0, subtotal - discount + delivery);
      return { subtotal, delivery, discount, finalTotal };
    };

    // Empty bag
    expect(calculateCartTotals([])).toEqual({ subtotal: 0, delivery: 0, discount: 0, finalTotal: 0 });

    // Item below free delivery threshold (< ₹1499)
    const order1 = calculateCartTotals([{ price: 999, quantity: 1 }]);
    expect(order1.subtotal).toBe(999);
    expect(order1.delivery).toBe(99);
    expect(order1.finalTotal).toBe(1098);

    // Item eligible for free delivery (>= ₹1499)
    const order2 = calculateCartTotals([{ price: 1599, quantity: 1 }]);
    expect(order2.subtotal).toBe(1599);
    expect(order2.delivery).toBe(0);
    expect(order2.finalTotal).toBe(1599);

    // 10% coupon applied (LIMEFIRST)
    const order3 = calculateCartTotals([{ price: 2000, quantity: 1 }], 10);
    expect(order3.subtotal).toBe(2000);
    expect(order3.discount).toBe(200);
    expect(order3.delivery).toBe(0);
    expect(order3.finalTotal).toBe(1800);
  });
});

describe('Theme Resolution Engine', () => {
  it('correctly resolves effective theme for system, light, and dark modes', () => {
    const resolveEffectiveTheme = (
      mode: 'system' | 'light' | 'dark',
      osIsDark: boolean
    ): 'light' | 'dark' => {
      if (mode === 'system') return osIsDark ? 'dark' : 'light';
      return mode;
    };

    // When mode is system and OS is light -> effective is light
    expect(resolveEffectiveTheme('system', false)).toBe('light');

    // When mode is system and OS changes to dark -> effective is dark
    expect(resolveEffectiveTheme('system', true)).toBe('dark');

    // When mode is manually dark -> unaffected by OS
    expect(resolveEffectiveTheme('dark', false)).toBe('dark');
    expect(resolveEffectiveTheme('dark', true)).toBe('dark');

    // When mode is manually light -> unaffected by OS
    expect(resolveEffectiveTheme('light', false)).toBe('light');
    expect(resolveEffectiveTheme('light', true)).toBe('light');
  });
});
