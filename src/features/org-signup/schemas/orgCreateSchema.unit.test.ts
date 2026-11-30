import { describe, expect, it } from '@jest/globals';
import { orgContactSchema } from './orgCreateSchema';

const parsePhone = (phone: string) => orgContactSchema.shape.phone.safeParse(phone);

describe('orgContactSchema.phone', () => {
  it.each([
    ['416-555-0123', '+14165550123'],
    ['(416) 555-0123', '+14165550123'],
    ['416.555.0123', '+14165550123'],
    ['+1 416 555 0123', '+14165550123'],
    ['+44 20 7946 0958', '+442079460958'],
  ])('accepts %s and normalizes it to %s', (phone, expected) => {
    expect(parsePhone(phone).data).toBe(expected);
  });

  it.each([
    ['too few digits', '555-0100'],
    ['too many digits', '+1 416 555 0123 12345'],
    ['letters', '416-555-CALL'],
    ['an area code that does not exist', '123-456-7890'],
  ])('rejects %s', (_label, phone) => {
    const result = parsePhone(phone);
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe('Enter a valid phone number');
  });

  it('requires a value', () => {
    const result = parsePhone('   ');
    expect(result.error?.issues).toHaveLength(1);
    expect(result.error?.issues[0]?.message).toBe('Phone number is required');
  });
});
