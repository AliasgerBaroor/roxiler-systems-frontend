const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

export function validateName(name: string) {
  if (name.length < 20 || name.length > 60) return 'Name must be between 20 and 60 characters';
}

export function validateEmail(email: string) {
  if (!emailRegex.test(email)) return 'Enter a valid email';
}

export function validateAddress(address: string) {
  if (!address) return 'Address is required';
  if (typeof address === 'string' && address.length > 0 && address.length <= 400) return 'Address can be at most 400 characters';
}

export function validatePassword(password: string) {
  if (!passwordRegex.test(password)) {
    return 'Password must be 8-16 characters with one uppercase letter and one special character';
  }
}

// returns an object like { name: '...', email: '...' } with only the failing fields
export function validateFields(
  values: Record<string, string>,
  rules: Record<string, (value: string) => string | undefined>
) {
  const errors: Record<string, string> = {};
  Object.keys(rules).forEach((field) => {
    const message = rules[field](values[field] || '');
    if (message) errors[field] = message;
  });
  return errors;
}
