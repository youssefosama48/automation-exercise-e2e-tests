export function generateUniqueEmail(): string {
  const uniqueId = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  return `shopper_${uniqueId}@example.com`;
} 