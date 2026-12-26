import { parsePhoneNumberFromString, type CountryCode, type PhoneNumber } from 'libphonenumber-js';
import { PhoneError } from '@/lib/errors/phoneError/PhoneError';

// Numbers written without a +country code are read as this country.
export const DEFAULT_PHONE_COUNTRY: CountryCode = 'CA';

/**
 * A valid phone number. Store and send it as `e164` (e.g. +14165550123) and
 * format it only for display.
 */
export default class Phone {
  private constructor(private readonly number: PhoneNumber) {}

  // For user input in any common format. Throws PhoneError if invalid.
  static parse(value: string, defaultCountry: CountryCode = DEFAULT_PHONE_COUNTRY): Phone {
    const phone = Phone.tryParse(value, defaultCountry);
    if (!phone) throw new PhoneError('Enter a valid phone number');
    return phone;
  }

  // Like parse, but returns null instead of throwing (for validation).
  static tryParse(
    value: string,
    defaultCountry: CountryCode = DEFAULT_PHONE_COUNTRY
  ): Phone | null {
    if (value.trim() === '') return null;
    const number = parsePhoneNumberFromString(value, defaultCountry);
    return number?.isValid() ? new Phone(number) : null;
  }

  // For values already stored in E.164 form, such as from the database.
  static fromE164(value: string): Phone {
    if (!value.startsWith('+')) throw new PhoneError('Stored phone number is not in E.164 form');
    return Phone.parse(value);
  }

  get e164(): string {
    return this.number.number;
  }

  get country(): CountryCode | undefined {
    return this.number.country;
  }

  // (416) 555-0123 for numbers in the viewer's country, +44 20 7946 0958 otherwise.
  format(viewerCountry: CountryCode = DEFAULT_PHONE_COUNTRY): string {
    return this.number.country === viewerCountry
      ? this.number.formatNational()
      : this.number.formatInternational();
  }

  // For tel: links.
  toUri(): string {
    return this.number.getURI();
  }

  equals(other: Phone): boolean {
    return this.e164 === other.e164;
  }

  toString(): string {
    return this.e164;
  }
}
