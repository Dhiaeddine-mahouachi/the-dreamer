/**
 * Places in the work, region level only (CLAUDE.md rule 4; AUDIT-100-STEPS steps 9, 59, 79).
 * Each name comes from a film's own on-screen label, a film title, or a sourced event (source/CONTENT_SOURCES.md).
 * lat/lon are the town or cape itself, rounded to 0.1°, and are used only to draw the region map. They are never
 * printed, and no wildlife habitat is located here.
 */
export interface Place { id: string; name: string; area: string; lat: number; lon: number; source: string }

export const places: Place[] = [
  { id: 'cap-negro', name: 'Cap Negro', area: 'North coast', lat: 37.1, lon: 9.0, source: 'On-screen label in the film Tunisia' },
  { id: 'cap-blanc', name: 'Cap Blanc', area: 'North coast, near Bizerte', lat: 37.3, lon: 9.9, source: 'On-screen label in the film Tunisia' },
  { id: 'bizerte', name: 'Bizerte', area: 'North coast', lat: 37.3, lon: 9.9, source: 'Film title, Bizerte' },
  { id: 'houaria', name: 'Houaria', area: 'Cap Bon peninsula', lat: 37.1, lon: 11.0, source: 'On-screen label in the film Tunisia' },
  { id: 'dar-el-janna', name: 'Dar el Janna', area: 'Coast', lat: 0, lon: 0, source: 'On-screen label in the film Tunisia' },
  { id: 'el-kef', name: 'El Kef', area: 'North-west', lat: 36.2, lon: 8.7, source: 'Film title, El Kef' },
  { id: 'zaghouan', name: 'Zaghouan', area: 'North-east', lat: 36.4, lon: 10.1, source: 'CinémaJet 2026, Zaghouan' },
];
// TODO(client): the area of Dar el Janna (not drawn on the map until confirmed), and any other places he wants listed.

export const placeById = Object.fromEntries(places.map((p) => [p.id, p])) as Record<string, Place>;
export const mappable = places.filter((p) => p.lat !== 0);
