export function foodVendorId(name: string) {
  return 'vendor-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
}
