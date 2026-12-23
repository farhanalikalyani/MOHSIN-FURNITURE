import type { ComparisonData } from '@/components/common/Comparison'
import type { PhotoName } from './photos'

export const projectCategories = ['Residential', 'Commercial', 'Kitchen', 'Furniture', 'Interior Woodwork'] as const
export type ProjectCategory = (typeof projectCategories)[number]

export interface Project {
  slug: string
  name: string
  category: ProjectCategory
  summary: string
  description: string
  /** First photo is the cover. */
  photos: PhotoName[]
  /** Area or city, once the client agrees to it being shown. */
  location?: string
  /** What the job covered, such as "Reception, corridor and 12 doors". */
  scope?: string
  /** Service ids from services.ts. Each one links to its service page. */
  services: string[]
  /** Anything else shown beside the description: setting, year, timber, size and so on. */
  details: { label: string; value: string }[]
  /**
   * Optional slider between two pictures taken from the same position, such as
   * before and after a renovation. Both names must exist in /photos.
   */
  comparison?: ComparisonData
  /**
   * true = demonstration entry with stock photography. It is labelled on the
   * site and hidden from search engines. Set to false for genuine projects.
   */
  sample: boolean
  /** Show on the homepage. */
  featured?: boolean
}

/**
 * SAMPLE CONTENT: none of these are Mohsin Furniture projects.
 * Replace each entry with a genuine project and set sample: false.
 */
export const projects: Project[] = [
  {
    slug: 'sample-walnut-kitchen',
    name: 'Walnut Kitchen and Island',
    category: 'Kitchen',
    summary: 'A full wall of walnut cabinetry facing a stone-topped island.',
    description:
      'This entry shows how a kitchen project will be presented: the overall room first, then the view from the living space, with the materials and scope listed alongside.',
    photos: ['kitchen-walnut-1', 'kitchen-walnut-2'],
    comparison: {
      before: 'kitchen-walnut-drawing',
      after: 'kitchen-walnut-1',
      beforeLabel: 'Drawing',
      afterLabel: 'Finished room',
      note: 'Demonstration of the comparison tool. The drawing was traced from the stock photograph; neither shows our work.',
    },
    services: ['kitchen-cabinets'],
    details: [
      { label: 'Setting', value: 'Open-plan home' },
      { label: 'Woodwork shown', value: 'Tall units, wall units, island' },
      { label: 'Finish shown', value: 'Walnut with matched grain' },
    ],
    sample: true,
  },
  {
    slug: 'sample-reception-lobby',
    name: 'Reception and Slatted Lobby',
    category: 'Commercial',
    summary: 'A reception counter set against dark vertical slats.',
    description:
      'This entry shows how a commercial lobby will be presented, with the reception, wall treatment and circulation space documented together for architects and developers.',
    photos: ['reception-1', 'reception-2', 'lift-lobby'],
    comparison: {
      before: 'reception-drawing',
      after: 'reception-1',
      beforeLabel: 'Drawing',
      afterLabel: 'Finished room',
      note: 'Demonstration of the comparison tool. The drawing was traced from the stock photograph; neither shows our work.',
    },
    services: ['commercial-woodwork', 'wall-panels'],
    details: [
      { label: 'Setting', value: 'Building lobby' },
      { label: 'Woodwork shown', value: 'Slatted wall, screens, counter surround' },
      { label: 'Finish shown', value: 'Dark-stained timber' },
    ],
    sample: true,
    featured: true,
  },
  {
    slug: 'sample-curved-stair',
    name: 'Curved Stair and Cladding',
    category: 'Interior Woodwork',
    summary: 'Timber cladding that follows a stair through a full turn.',
    description:
      'This entry shows how complex interior woodwork will be presented, with wide views for the form and closer views for the joints and lighting.',
    photos: ['curve-1', 'curve-2', 'curve-3'],
    services: ['interior-woodwork', 'wall-panels'],
    details: [
      { label: 'Setting', value: 'Public interior' },
      { label: 'Woodwork shown', value: 'Curved cladding, slatted balustrade' },
      { label: 'Finish shown', value: 'Clear-finished veneer' },
    ],
    sample: true,
  },
  {
    slug: 'sample-fluted-desk',
    name: 'Fluted Walnut Desk',
    category: 'Furniture',
    summary: 'A freestanding desk with a fluted front and a solid top.',
    description:
      'This entry shows how a single furniture piece will be presented, with the whole piece in its setting and the key dimensions and materials alongside.',
    photos: ['fluted-desk'],
    services: ['custom-furniture'],
    details: [
      { label: 'Setting', value: 'Private office' },
      { label: 'Woodwork shown', value: 'Freestanding desk' },
      { label: 'Finish shown', value: 'Dark walnut' },
    ],
    sample: true,
  },
  {
    slug: 'sample-media-wall',
    name: 'Panelled Media Wall',
    category: 'Residential',
    summary: 'Panelling, shelving and a media unit resolved as one wall.',
    description:
      'This entry shows how a residential feature wall will be presented, including lighting, shelving and the way the panels meet the ceiling and floor.',
    photos: ['media-wall', 'panelled-lounge'],
    services: ['tv-units', 'wall-panels'],
    details: [
      { label: 'Setting', value: 'Living room' },
      { label: 'Woodwork shown', value: 'Wall panels, shelving, media unit' },
      { label: 'Finish shown', value: 'Walnut with metal inlay' },
    ],
    sample: true,
    featured: true,
  },
  {
    slug: 'sample-timber-workplace',
    name: 'Timber-Lined Workplace',
    category: 'Commercial',
    summary: 'Storage, screens and panelling through a small office.',
    description:
      'This entry shows how an office fit-out will be presented, moving from the main room to the screens, storage and individual workstations.',
    photos: ['office-1', 'office-2', 'office-3', 'office-4'],
    services: ['commercial-woodwork', 'interior-woodwork'],
    details: [
      { label: 'Setting', value: 'Office' },
      { label: 'Woodwork shown', value: 'Curved storage, framed screens, ceilings' },
      { label: 'Finish shown', value: 'Light oak tone' },
    ],
    sample: true,
    featured: true,
  },
  {
    slug: 'sample-timber-chair',
    name: 'Angular Timber Chair',
    category: 'Furniture',
    summary: 'A chair defined by its joints and its silhouette.',
    description: 'This entry shows how a small piece will be presented: one strong photograph and a short description.',
    photos: ['timber-chair'],
    services: ['custom-furniture'],
    details: [
      { label: 'Setting', value: 'Dining' },
      { label: 'Woodwork shown', value: 'Solid timber chair' },
      { label: 'Finish shown', value: 'Natural oil tone' },
    ],
    sample: true,
  },
  {
    slug: 'sample-dark-kitchen',
    name: 'Dark Timber Kitchen',
    category: 'Kitchen',
    summary: 'Tall dark units balanced by pale stone and white wall cabinets.',
    description:
      'This entry shows how a compact kitchen will be presented, with the full elevation, the working side and the junction between timber and stone.',
    photos: ['kitchen-dark-1', 'kitchen-dark-2', 'kitchen-dark-3'],
    services: ['kitchen-cabinets'],
    details: [
      { label: 'Setting', value: 'Apartment' },
      { label: 'Woodwork shown', value: 'Tall units, base units, island' },
      { label: 'Finish shown', value: 'Dark-stained veneer' },
    ],
    sample: true,
  },
  {
    slug: 'sample-panelled-door',
    name: 'Panelled Timber Door',
    category: 'Interior Woodwork',
    summary: 'Raised panels, fluted detail and period hardware.',
    description:
      'This entry shows how a door will be presented, with close photography of the panels, mouldings and handle.',
    photos: ['door-panel-detail', 'door-handle-detail'],
    services: ['wooden-doors'],
    details: [
      { label: 'Setting', value: 'Entrance' },
      { label: 'Woodwork shown', value: 'Panelled door, mouldings' },
      { label: 'Finish shown', value: 'Polished dark timber' },
    ],
    sample: true,
  },
  {
    slug: 'sample-walk-in-wardrobe',
    name: 'Lit Walk-In Wardrobe',
    category: 'Residential',
    summary: 'Open hanging and shelving with lighting built into the joinery.',
    description:
      'This entry shows how fitted storage will be presented, with the full layout first and a comparison with a closed, full-height design.',
    photos: ['wardrobe-walk-in', 'wardrobe-bedroom'],
    services: ['wardrobes'],
    details: [
      { label: 'Setting', value: 'Bedroom suite' },
      { label: 'Woodwork shown', value: 'Shelving, drawers, hanging space' },
      { label: 'Finish shown', value: 'Natural timber with dark metal' },
    ],
    sample: true,
    featured: true,
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug)
