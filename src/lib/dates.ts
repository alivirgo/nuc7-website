export function schemaDate(value?: string) {
 if (!value) return undefined;
 const date = new Date(value);
 return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10);
}
