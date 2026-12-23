import type { PhotoName } from './photos'

export const serviceGroups = [
  { id: 'fitted', title: 'Fitted for the home', text: 'Joinery measured to one room and made for it.' },
  { id: 'furniture', title: 'Furniture', text: 'Single pieces, made new or brought back.' },
  { id: 'architectural', title: 'Architectural woodwork', text: 'The timber that belongs to the building.' },
] as const

export interface Service {
  id: string
  title: string
  group: (typeof serviceGroups)[number]['id']
  summary: string
  description: string
  /** What an enquiry for this service typically covers. */
  scope: string[]
  /** Choices that shape the design and the price, explained for the customer. */
  decisions: { title: string; text: string }[]
  /** What helps the business reply with something useful. */
  send: string[]
  photo: PhotoName
  detailPhoto: PhotoName
  meta: { title: string; description: string }
}

/**
 * PROVISIONAL: confirm this list with the business owner.
 * Add, remove or reorder entries freely. Pages, forms, the footer and the
 * sitemap follow. Each entry gets its own page at /services/<id>.
 */
export const services: Service[] = [
  {
    id: 'kitchen-cabinets',
    title: 'Kitchen Cabinets',
    group: 'fitted',
    summary: 'Cabinetry planned around how you cook, store and move.',
    description:
      'Base units, tall units, wall cabinets and islands planned as one piece of joinery. Layout comes first, so doors clear each other, drawers open fully and appliances sit where they should.',
    scope: ['Base, wall and tall units', 'Islands and breakfast counters', 'Replacement doors and fronts'],
    decisions: [
      { title: 'Layout before looks', text: 'Where the sink, hob and fridge sit decides how the kitchen works. Door style can wait until that is settled.' },
      { title: 'Drawers or cupboards', text: 'Drawers cost more than doors and shelves, but everything in them can be seen and reached. Most kitchens need a mix.' },
      { title: 'Material for wet and hot areas', text: 'Units near the sink and hob need moisture-resistant board and well-sealed edges, whatever the fronts are made of.' },
      { title: 'Worktop and appliance sizes', text: 'Final cabinet sizes depend on them, so choose these before production starts.' },
    ],
    send: ['Room length, width and ceiling height', 'Position of windows, doors, water and gas', 'Photos of the room as it is now', 'A list of appliances you plan to use'],
    photo: 'kitchen-walnut-1',
    detailPhoto: 'kitchen-dark-2',
    meta: {
      title: 'Custom Kitchen Cabinets | Mohsin Furniture',
      description: 'Kitchen cabinets, islands and tall units made to measure. What to decide first, what affects the price, and what to send for a quotation.',
    },
  },
  {
    id: 'wardrobes',
    title: 'Wardrobes',
    group: 'fitted',
    summary: 'Fitted storage that uses the full height and width of the wall.',
    description:
      'Built-in and walk-in wardrobes fitted to the wall, including awkward corners and uneven ceilings. The inside is planned with the same care as the doors: hanging, shelves, drawers and lighting.',
    scope: ['Built-in wardrobes', 'Walk-in wardrobes', 'Internal fittings and drawers'],
    decisions: [
      { title: 'Hinged or sliding doors', text: 'Hinged doors show the whole interior at once but need floor space to open. Sliding doors suit tighter rooms.' },
      { title: 'What goes inside', text: 'Long clothes, folded clothes, shoes and bedding all need different spaces. Count them before dividing the wardrobe.' },
      { title: 'Full height or not', text: 'Going up to the ceiling removes the dust shelf and adds storage for things used once or twice a year.' },
      { title: 'Lighting', text: 'Wiring has to be planned before the carcass is fitted, even if the lights are added later.' },
    ],
    send: ['Wall width and ceiling height', 'Position of switches, sockets and air conditioning', 'Photos of the wall and the space in front of it', 'Hinged, sliding or walk-in, if you know'],
    photo: 'wardrobe-bedroom',
    detailPhoto: 'wardrobe-walk-in',
    meta: {
      title: 'Built-in and Walk-in Wardrobes | Mohsin Furniture',
      description: 'Fitted and walk-in wardrobes made to the full height and width of your wall. Compare door types and interiors, then request a quotation.',
    },
  },
  {
    id: 'tv-units',
    title: 'TV Units',
    group: 'fitted',
    summary: 'Media walls with the cables, shelving and lighting resolved.',
    description:
      'Media units and full feature walls designed around your screen, equipment and seating distance. Cable routes, ventilation and lighting are settled at the drawing stage, not on site.',
    scope: ['Floating media units', 'Full media walls', 'Integrated shelving and lighting'],
    decisions: [
      { title: 'Screen size and height', text: 'The middle of the screen should sit close to eye level from the sofa. The unit is designed around that line.' },
      { title: 'Where the cables go', text: 'A hidden cable route needs either a false panel or a channel in the wall. Both are easier before the room is painted.' },
      { title: 'Air around equipment', text: 'Closed cabinets need ventilation gaps, or receivers and consoles overheat.' },
    ],
    send: ['Wall width and ceiling height', 'TV size, or the size you plan to buy', 'Position of power and cable points', 'Equipment that has to fit inside'],
    photo: 'media-wall',
    detailPhoto: 'panelled-lounge',
    meta: {
      title: 'TV Units and Media Walls | Mohsin Furniture',
      description: 'Custom TV units and media walls with hidden cables, shelving and lighting planned from the start. Send your wall size for a quotation.',
    },
  },
  {
    id: 'custom-furniture',
    title: 'Custom Furniture',
    group: 'furniture',
    summary: 'Pieces drawn and built around your room, not picked from a catalogue.',
    description:
      'Tables, beds, desks, seating and storage made to your dimensions. Bring a sketch, a photo or only a rough idea, and we work out proportion, timber and finish with you before anything is cut.',
    scope: ['Tables and desks', 'Beds and seating', 'Storage and sideboards'],
    decisions: [
      { title: 'Solid timber or veneer', text: 'Solid timber can be sanded and refinished for decades. Veneer on a stable board stays flatter across large surfaces.' },
      { title: 'Size in the room', text: 'Allow space to walk around the piece and to pull out a chair, then check it fits through the door.' },
      { title: 'Finish', text: 'Oil is easy to repair and shows the grain. Lacquer resists marks better but is harder to patch.' },
    ],
    send: ['Approximate length, width and height', 'A sketch or a photo of something similar', 'Photos of the room it will stand in', 'Preferred timber or colour, if you have one'],
    photo: 'fluted-desk',
    detailPhoto: 'timber-chair',
    meta: {
      title: 'Custom Made Furniture | Mohsin Furniture',
      description: 'Tables, beds, desks and storage built to your dimensions. How to choose timber, size and finish, and what to send for a quotation.',
    },
  },
  {
    id: 'furniture-repair',
    title: 'Furniture Repair and Renovation',
    group: 'furniture',
    summary: 'Good furniture brought back into use.',
    description:
      'Loose joints, damaged surfaces, tired finishes and broken hardware. Send photographs of the piece and we can discuss whether repair, refinishing or a rebuild makes sense.',
    scope: ['Structural repairs', 'Refinishing and polishing', 'Hardware replacement'],
    decisions: [
      { title: 'Repair or replace', text: 'A solid timber piece with a loose joint is usually worth saving. Swollen board rarely is.' },
      { title: 'Restore or change', text: 'You can keep the original colour and marks of age, or take the piece back to bare timber and start again.' },
      { title: 'Matching parts', text: 'Old handles and mouldings may need to be made or substituted. Decide early whether an exact match matters.' },
    ],
    send: ['Photos of the whole piece', 'Close photos of the damage', 'Approximate size and age', 'What you would like it to look like afterwards'],
    photo: 'chest-detail',
    detailPhoto: 'workshop-bench',
    meta: {
      title: 'Furniture Repair and Refinishing | Mohsin Furniture',
      description: 'Repair, polishing and renovation for wooden furniture. How to tell whether a piece is worth saving, and which photos to send for advice.',
    },
  },
  {
    id: 'wooden-doors',
    title: 'Wooden Doors',
    group: 'architectural',
    summary: 'Entrance and internal doors, with frames made to match.',
    description:
      'Panelled, flush and slatted doors made together with their frames and architraves, so the opening reads as one considered detail and the door closes the way it should.',
    scope: ['Entrance doors', 'Internal doors', 'Frames and architraves'],
    decisions: [
      { title: 'Inside or outside', text: 'An entrance door faces sun, rain and temperature changes. It needs different timber, construction and finish from a bedroom door.' },
      { title: 'New frame or existing', text: 'A new door in an old frame is only as good as the frame. If it is out of square, replace both.' },
      { title: 'Solid or engineered', text: 'Engineered cores stay straighter on wide or tall doors. Solid timber suits traditional panelled designs.' },
    ],
    send: ['Height, width and wall thickness of each opening', 'Number of doors, inside and outside', 'Photos of the existing frames', 'Which way each door should open'],
    photo: 'door-panel-detail',
    detailPhoto: 'door-hallway',
    meta: {
      title: 'Wooden Doors and Frames | Mohsin Furniture',
      description: 'Entrance and internal wooden doors made with matching frames. Compare solid and engineered construction and see which sizes to send.',
    },
  },
  {
    id: 'wall-panels',
    title: 'Wall Panels',
    group: 'architectural',
    summary: 'Slatted, fluted and flat panelling that gives a room its character.',
    description:
      'Timber panelling for living rooms, bedrooms, receptions and corridors. Panels are set out from the drawing so joints line up with doors, switches and ceilings.',
    scope: ['Slatted and fluted panels', 'Flat and framed panelling', 'Feature walls'],
    decisions: [
      { title: 'Setting out', text: 'Panels look right when joints align with doors and ceilings and the end pieces match. This is decided on the drawing.' },
      { title: 'Condition of the wall', text: 'Damp has to be solved first. Uneven walls need a frame behind the panels, which takes up some depth.' },
      { title: 'Slat spacing', text: 'Narrow gaps look calm and formal. Wider gaps show more shadow, and more dust.' },
    ],
    send: ['Width and height of each wall', 'Position of switches, sockets and doors', 'Photos of the wall in daylight', 'A picture of the panel style you like'],
    photo: 'slat-wall',
    detailPhoto: 'plaza-slats',
    meta: {
      title: 'Wooden Wall Panels and Slat Walls | Mohsin Furniture',
      description: 'Slatted, fluted and flat timber wall panelling for homes and commercial interiors. What affects the look, and what to send for a quotation.',
    },
  },
  {
    id: 'interior-woodwork',
    title: 'Interior Woodwork',
    group: 'architectural',
    summary: 'Stairs, ceilings, shelving and trim that tie a building together.',
    description:
      'Staircases, ceilings, skirting, shelving and built-in joinery. The work that sits between the building and the furniture, and makes both look finished.',
    scope: ['Stairs and handrails', 'Timber ceilings', 'Built-in shelving and trim'],
    decisions: [
      { title: 'When to involve us', text: 'Before plaster and flooring if possible. Fixings and levels are simple to allow for early and expensive to add later.' },
      { title: 'One timber or several', text: 'Repeating a single timber across doors, stairs and trim makes a house feel planned.' },
      { title: 'Order of work', text: 'Joinery goes in after wet trades and before final paint. Agree the sequence with your builder.' },
    ],
    send: ['Floor plans, if you have them', 'The stage the building work is at', 'Photos of each area', 'Which rooms or elements are included'],
    photo: 'curve-1',
    detailPhoto: 'curve-2',
    meta: {
      title: 'Interior Woodwork and Joinery | Mohsin Furniture',
      description: 'Staircases, timber ceilings, shelving and trim for complete interiors. When to involve a carpenter and what to send for a quotation.',
    },
  },
  {
    id: 'commercial-woodwork',
    title: 'Commercial Woodwork',
    group: 'architectural',
    summary: 'Receptions, offices, shops and shared areas.',
    description:
      'Woodwork for plazas, offices and retail interiors, coordinated with your architect, contractor or fit-out team from drawings through to installation.',
    scope: ['Reception and service counters', 'Office and retail joinery', 'Panelling for shared areas'],
    decisions: [
      { title: 'Wear', text: 'A reception counter is touched, leaned on and knocked all day. Edges, corners and surfaces are chosen for that first.' },
      { title: 'Services in the joinery', text: 'Power, data and lighting often run through counters and walls. The routes belong on the drawing.' },
      { title: 'Building requirements', text: 'Fire performance and access rules differ by building. Tell us what your architect or authority has specified.' },
    ],
    send: ['Drawings or a marked-up plan', 'Finish schedule or reference images', 'Quantities, if known', 'Site address, access hours and target dates'],
    photo: 'reception-1',
    detailPhoto: 'office-1',
    meta: {
      title: 'Commercial Woodwork for Offices and Retail | Mohsin Furniture',
      description: 'Reception counters, office joinery, retail fittings and panelling for shared areas. See what to send for a commercial quotation.',
    },
  },
]

export const findService = (id: string | undefined) => services.find((s) => s.id === id)

export interface HomeService {
  title: string
  summary: string
  photo: PhotoName
  serviceId: string
}

const pick = (id: string): HomeService => {
  const service = findService(id)
  if (!service) throw new Error(`Unknown service "${id}" in homeServices`)
  return { title: service.title, summary: service.summary, photo: service.photo, serviceId: service.id }
}

/** The homepage shows eight entries: TV units and wall panels are combined. */
export const homeServices: HomeService[] = [
  { ...pick('interior-woodwork'), photo: 'curve-2' },
  { ...pick('kitchen-cabinets'), photo: 'kitchen-dark-1' },
  pick('wardrobes'),
  pick('custom-furniture'),
  { ...pick('tv-units'), title: 'TV Units and Wall Panels', summary: 'Media walls and panelling, designed as one surface.', photo: 'living-panelling' },
  { ...pick('wooden-doors'), photo: 'door-hallway' },
  { ...pick('commercial-woodwork'), photo: 'plaza-slats' },
  pick('furniture-repair'),
]
