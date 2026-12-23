import { photoManifest } from './photo-manifest'

export type PhotoName = keyof typeof photoManifest

/**
 * Alt text for each photo in /photos. When a photo is replaced,
 * update its description here so it matches the new picture.
 */
export const photoAlt: Record<PhotoName, string> = {
  hero: 'Sweeping curved timber interior with a slatted balustrade and warm concealed lighting',
  'chest-detail': 'Solid timber chest of drawers with iron handles and carved edging',
  'curve-1': 'Curved timber stair with slatted balustrade and warm concealed lighting',
  'curve-2': 'Timber-clad walls sweeping around a lit staircase',
  'curve-3': 'Curved timber ceiling with a lit opening',
  'door-hallway': 'Hallway with a timber door and full-height slatted panelling',
  'door-handle-detail': 'Ornate metal handle on a polished timber door',
  'door-panel-detail': 'Close view of a dark timber door with raised panels and fluting',
  'fluted-desk': 'Walnut desk with a fluted front in a concrete-walled room',
  'kitchen-dark-1': 'Kitchen with dark timber tall units and a stone island',
  'kitchen-dark-2': 'Dark timber base units with stone worktops and a built-in oven',
  'kitchen-dark-3': 'Tall timber cabinetry beside a stone splashback',
  'kitchen-walnut-1': 'Walnut kitchen with a white-topped island and four stools',
  'kitchen-walnut-2': 'Walnut kitchen wall seen from an open living area',
  'kitchen-walnut-drawing': 'Line drawing of the walnut kitchen and its island',
  'lift-lobby': 'Lift lobby with timber panelling and a slatted ceiling',
  'living-panelling': 'Living room with timber panelling around a fireplace',
  'media-wall': 'Media wall with walnut panels, metal inlay and lit shelving',
  'office-1': 'Office with curved timber storage, lit shelving and panelled walls',
  'office-2': 'Meeting area divided by timber-framed glass screens',
  'office-3': 'Shared desk in an office lined with timber panelling',
  'office-4': 'Workstations beside a timber-framed glazed partition',
  'panelled-lounge': 'Lounge lined in timber across the walls and ceiling',
  'plaza-slats': 'Curved slatted timber wall around a circular seat',
  'reception-1': 'Reception desk in front of a dark slatted timber wall',
  'reception-2': 'Reception counter and slatted wall in a building lobby',
  'reception-drawing': 'Line drawing of the reception desk and slatted wall',
  'shelf-wall': 'Curved wall made of small open shelves',
  'slat-wall': 'Wall of evenly spaced vertical timber slats',
  'timber-chair': 'Angular timber chair against a dark background',
  'wardrobe-bedroom': 'Bedroom with full-height timber wardrobes',
  'wardrobe-walk-in': 'Walk-in wardrobe with timber shelves and integrated lighting',
  'workshop-bench': 'Joinery workshop with workbenches, tools and window light',
  'workshop-hands': 'Carpenter working on a board beside a set of hand planes',
}
