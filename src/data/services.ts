import type { PhotoName } from './photos'

export interface Service {
  id: string
  title: string
  summary: string
  description: string
  /** What an enquiry for this service typically covers. */
  scope: string[]
  photo: PhotoName
  detailPhoto?: PhotoName
}

/**
 * PROVISIONAL: confirm this list with the business owner.
 * Add, remove or reorder entries freely. Pages, forms and the footer follow.
 */
export const services: Service[] = [
  {
    id: 'custom-furniture',
    title: 'Custom Furniture',
    summary: 'Pieces drawn and built around your room, not picked from a catalogue.',
    description:
      'Tables, beds, desks, seating and storage made to your dimensions. Bring a sketch, a photo or only a rough idea, and we work out proportion, timber and finish with you before anything is cut.',
    scope: ['Tables and desks', 'Beds and seating', 'Storage and sideboards'],
    photo: 'fluted-desk',
    detailPhoto: 'timber-chair',
  },
  {
    id: 'kitchen-cabinets',
    title: 'Kitchen Cabinets',
    summary: 'Cabinetry planned around how you cook, store and move.',
    description:
      'Base units, tall units, wall cabinets and islands planned as one piece of joinery. Layout comes first, so doors clear each other, drawers open fully and appliances sit where they should.',
    scope: ['Base, wall and tall units', 'Islands and breakfast counters', 'Replacement doors and fronts'],
    photo: 'kitchen-dark-1',
    detailPhoto: 'kitchen-dark-2',
  },
  {
    id: 'wardrobes',
    title: 'Wardrobes',
    summary: 'Fitted storage that uses the full height and width of the wall.',
    description:
      'Built-in and walk-in wardrobes fitted to the wall, including awkward corners and uneven ceilings. The inside is planned with the same care as the doors: hanging, shelves, drawers and lighting.',
    scope: ['Built-in wardrobes', 'Walk-in wardrobes', 'Internal fittings and drawers'],
    photo: 'wardrobe-bedroom',
    detailPhoto: 'wardrobe-walk-in',
  },
  {
    id: 'wooden-doors',
    title: 'Wooden Doors',
    summary: 'Entrance and internal doors, with frames made to match.',
    description:
      'Panelled, flush and slatted doors made together with their frames and architraves, so the opening reads as one considered detail and the door closes the way it should.',
    scope: ['Entrance doors', 'Internal doors', 'Frames and architraves'],
    photo: 'door-hallway',
    detailPhoto: 'door-panel-detail',
  },
  {
    id: 'tv-units',
    title: 'TV Units',
    summary: 'Media walls with the cables, shelving and lighting resolved.',
    description:
      'Media units and full feature walls designed around your screen, equipment and seating distance. Cable routes, ventilation and lighting are settled at the drawing stage, not on site.',
    scope: ['Floating media units', 'Full media walls', 'Integrated shelving and lighting'],
    photo: 'media-wall',
  },
  {
    id: 'wall-panels',
    title: 'Wall Panels',
    summary: 'Slatted, fluted and flat panelling that gives a room its character.',
    description:
      'Timber panelling for living rooms, bedrooms, receptions and corridors. Panels are set out from the drawing so joints line up with doors, switches and ceilings.',
    scope: ['Slatted and fluted panels', 'Flat and framed panelling', 'Feature walls'],
    photo: 'slat-wall',
    detailPhoto: 'living-panelling',
  },
  {
    id: 'interior-woodwork',
    title: 'Interior Woodwork',
    summary: 'The joinery that ties a building together.',
    description:
      'Staircases, ceilings, skirting, shelving and built-in joinery. The work that sits between the building and the furniture, and makes both look finished.',
    scope: ['Stairs and handrails', 'Timber ceilings', 'Built-in shelving and trim'],
    photo: 'panelled-lounge',
    detailPhoto: 'curve-2',
  },
  {
    id: 'commercial-woodwork',
    title: 'Commercial Woodwork',
    summary: 'Receptions, offices, shops and shared areas.',
    description:
      'Woodwork for plazas, offices and retail interiors, coordinated with your architect, contractor or fit-out team from drawings through to installation.',
    scope: ['Reception and service counters', 'Office and retail joinery', 'Panelling for shared areas'],
    photo: 'plaza-slats',
    detailPhoto: 'office-1',
  },
  {
    id: 'furniture-repair',
    title: 'Furniture Repair and Renovation',
    summary: 'Good furniture brought back into use.',
    description:
      'Loose joints, damaged surfaces, tired finishes and broken hardware. Send photographs of the piece and we can discuss whether repair, refinishing or a rebuild makes sense.',
    scope: ['Structural repairs', 'Refinishing and polishing', 'Hardware replacement'],
    photo: 'chest-detail',
    detailPhoto: 'workshop-bench',
  },
]

export interface HomeService {
  title: string
  summary: string
  photo: PhotoName
  serviceId: string
}

const pick = (id: string): HomeService => {
  const service = services.find((s) => s.id === id)
  if (!service) throw new Error(`Unknown service "${id}" in homeServices`)
  return { title: service.title, summary: service.summary, photo: service.photo, serviceId: service.id }
}

/** The homepage shows eight entries: TV units and wall panels are combined. */
export const homeServices: HomeService[] = [
  pick('custom-furniture'),
  pick('kitchen-cabinets'),
  pick('wardrobes'),
  pick('wooden-doors'),
  { ...pick('tv-units'), title: 'TV Units and Wall Panels', summary: 'Media walls and panelling, designed as one surface.' },
  pick('interior-woodwork'),
  pick('commercial-woodwork'),
  pick('furniture-repair'),
]
