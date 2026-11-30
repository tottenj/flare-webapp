import { describe, expect, it } from '@jest/globals';
import Phone from './Phone';
import { PhoneError } from '@/lib/errors/phoneError/PhoneError';

describe('Phone.parse', () => {
  it('reads numbers without a country code as Canadian by default', () => {
    const phone = Phone.parse('(416) 555-0123');
    expect(phone.e164).toBe('+14165550123');
    expect(phone.country).toBe('CA');
  });

  it('uses the country code when one is given', () => {
    expect(Phone.parse('+44 20 7946 0958').e164).toBe('+442079460958');
  });

  it('can read numbers as another default country', () => {
    expect(Phone.parse('020 7946 0958', 'GB').e164).toBe('+442079460958');
  });

  it.each(['', '555-0100', '123-456-7890', 'not a phone'])('throws PhoneError for %j', (value) => {
    expect(() => Phone.parse(value)).toThrow(PhoneError);
    expect(() => Phone.parse(value)).toThrow('Enter a valid phone number');
  });
});

describe('Phone.tryParse', () => {
  it('returns null instead of throwing', () => {
    expect(Phone.tryParse('555-0100')).toBeNull();
    expect(Phone.tryParse('416-555-0123')?.e164).toBe('+14165550123');
  });
});

describe('Phone.fromE164', () => {
  it('rebuilds a stored number', () => {
    expect(Phone.fromE164('+14165550123').e164).toBe('+14165550123');
  });

  it('rejects values that are not in E.164 form', () => {
    expect(() => Phone.fromE164('416-555-0123')).toThrow(PhoneError);
  });
});

describe('Phone formatting', () => {
  const canadian = Phone.parse('416-555-0123');
  const british = Phone.parse('+44 20 7946 0958');

  it('formats numbers from the viewer’s country nationally', () => {
    expect(canadian.format()).toBe('(416) 555-0123');
  });

  it('formats other numbers internationally', () => {
    expect(british.format()).toBe('+44 20 7946 0958');
    expect(canadian.format('GB')).toBe('+1 416 555 0123');
  });

  it('builds a tel: link', () => {
    expect(canadian.toUri()).toBe('tel:+14165550123');
  });

  it('compares by number, not by how it was typed', () => {
    expect(Phone.parse('416.555.0123').equals(Phone.parse('+1 (416) 555-0123'))).toBe(true);
  });
});
