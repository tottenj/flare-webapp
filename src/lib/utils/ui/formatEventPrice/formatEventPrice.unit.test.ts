import Money from '@/lib/domain/money/Money';
import formatEventPrice from '@/lib/utils/ui/formatEventPrice/formatEventPrice';

const currency = 'CAD';

describe('formatEventPrice', () => {
  it('Returns FREE label', () => {
    expect(formatEventPrice({ priceType: 'FREE', currency })).toBe('Free');
  });

  it('Returns PWYC Label', () => {
    expect(formatEventPrice({ priceType: 'PWYC', currency })).toBe('Pay What You Can');
  });

  it('Returns formatted min price on FIXED', () => {
    expect(formatEventPrice({ priceType: 'FIXED', minPrice: 1500, currency })).toBe('$15.00');
  });

  it('Retruns formatted RANGE price', () => {
    expect(formatEventPrice({ priceType: 'RANGE', minPrice: 1000, maxPrice: 2000, currency })).toBe(
      '$10.00 - $20.00'
    );
  });

  it("Uses the event's currency", () => {
    expect(formatEventPrice({ priceType: 'FIXED', minPrice: 1500, currency: 'USD' })).toBe(
      'US$15.00'
    );
    expect(
      formatEventPrice({ priceType: 'RANGE', minPrice: 1000, maxPrice: 2000, currency: 'USD' })
    ).toBe('US$10.00 - US$20.00');
  });

  it('Drops empty cents and the currency prefix when compact', () => {
    const compact = { currency: 'USD', isCompact: true };
    expect(
      formatEventPrice({ priceType: 'RANGE', minPrice: 2000, maxPrice: 3500, ...compact })
    ).toBe('$20 – $35');
    expect(formatEventPrice({ priceType: 'FIXED', minPrice: 1250, ...compact })).toBe('$12.50');
  });

  it('Returns TBD on default', () => {
    //@ts-expect-error
    expect(formatEventPrice({ priceType: 'Tester', currency })).toBe('Price TBD');
  });

  it('Returns TBD if no min price on FIXED', () => {
    expect(formatEventPrice({ priceType: 'FIXED', currency })).toBe('Price TBD');
  });

  it('Returns TBD if min or max price is null on RANGE', () => {
    expect(formatEventPrice({ priceType: 'RANGE', minPrice: 1000, currency })).toBe('Price TBD');
    expect(formatEventPrice({ priceType: 'RANGE', maxPrice: 1000, currency })).toBe('Price TBD');
  });

  it('Returns TBD if Money throws', () => {
    jest.spyOn(Money, 'fromCents').mockImplementation(() => {
      throw new Error('Money failure');
    });
    expect(formatEventPrice({ priceType: 'FIXED', minPrice: 1000, currency })).toBe('Price TBD');
  });
});
