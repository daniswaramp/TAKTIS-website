export function buildWhatsAppUrl(number: string, message: string): string {
  let digits = number.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
