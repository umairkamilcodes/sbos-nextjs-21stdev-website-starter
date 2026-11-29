export const PUBLIC_EMPLOYEE_FIELDS = [
  'document_id',
  'name',
  'bio',
  'job_title',
  'image_url',
  'expertise',
  'languages',
  'calendar_link',
  'timezone',
  'location',
  'display_order',
  'role',
] as const;

export function stripSensitiveFields<T extends Record<string, unknown>>(
  employee: T
): Partial<T> {
  return PUBLIC_EMPLOYEE_FIELDS.reduce((acc, field) => {
    if (field in employee) {
      acc[field] = employee[field];
    }
    return acc;
  }, {} as Record<string, unknown>) as Partial<T>;
}
