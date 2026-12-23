import type { PhotoName } from './photos'

export interface ProcessStage {
  title: string
  summary: string
  detail: string
  yourPart: string
  outcome: string
}

export const processStages: ProcessStage[] = [
  {
    title: 'Consultation',
    summary: 'We listen, look at the space and understand what the work has to do.',
    detail:
      'Every project starts with a conversation about the space, how it is used, the look you want and the budget and timing you have in mind. Photographs, sketches, inspiration images and architectural drawings all help.',
    yourPart: 'Share your requirements, rough measurements and any references.',
    outcome: 'A shared understanding of the scope.',
  },
  {
    title: 'Planning and Design',
    summary: 'Measurements, layout, materials and finish are settled on paper.',
    detail:
      'Dimensions are checked and the design is developed. This is where proportions, storage, hardware, timber and finish are decided, and where changes are easiest to make.',
    yourPart: 'Review the design and confirm materials and finish.',
    outcome: 'An agreed design and quotation.',
  },
  {
    title: 'Craftsmanship and Production',
    summary: 'Timber is selected, cut, joined and finished in the workshop.',
    detail:
      'The approved design moves into production. Components are cut, assembled and finished, with fit and surface checked along the way so that problems are caught at the bench.',
    yourPart: 'Stay available for any final decisions.',
    outcome: 'Finished work, ready to leave the workshop.',
  },
  {
    title: 'Delivery and Installation',
    summary: 'The work is delivered, fitted, adjusted and checked with you.',
    detail:
      'Pieces are delivered and installed. Doors are aligned, drawers adjusted and junctions with walls and floors completed. We then go through the finished work together.',
    yourPart: 'Provide access and walk through the result with us.',
    outcome: 'Woodwork in place and ready to use.',
  },
]

export interface CommercialArea {
  title: string
  items: string
  photo: PhotoName
}

/** Listed by part of the building, the way a contractor reads a scope. */
export const commercialAreas: CommercialArea[] = [
  { title: 'Receptions and lobbies', items: 'Reception counters, feature walls, slatted screens, concealed lighting details', photo: 'reception-2' },
  { title: 'Plaza common areas', items: 'Lift surrounds, corridor panelling, ceilings, doors and frames', photo: 'lift-lobby' },
  { title: 'Offices', items: 'Storage walls, workstations, meeting rooms, timber-framed glazed partitions', photo: 'office-2' },
  { title: 'Retail', items: 'Service counters, wall shelving, display units, fitting rooms', photo: 'shelf-wall' },
  { title: 'Architectural wall panels', items: 'Slatted, fluted and flat panelling, curved walls, column cladding', photo: 'plaza-slats' },
  { title: 'Commercial furniture', items: 'Executive desks, conference tables, benches and seating', photo: 'fluted-desk' },
]

export const tenderPack = {
  withDrawings: [
    'Plans, elevations and joinery details',
    'Finish schedule or material references',
    'Quantities or a bill of quantities',
    'Fire, access or building requirements',
    'Programme dates and site access hours',
  ],
  withoutDrawings: [
    'What the space is and who uses it',
    'Rough dimensions or a marked-up photo',
    'Images of interiors you like',
    'The opening or handover date you need',
  ],
}

export const commercialSteps = [
  { title: 'Scope review', text: 'We read the drawings or brief, list what is included, and send back questions.', receive: 'A list of queries and assumptions' },
  { title: 'Quotation', text: 'Materials, finishes and quantities are priced against the agreed scope.', receive: 'A written quotation' },
  { title: 'Drawings and samples', text: 'Details and finishes are confirmed with you or your architect before production.', receive: 'Details and finishes to approve' },
  { title: 'Production and installation', text: 'Work is made in the workshop, then installed in sequence with the other trades.', receive: 'Installed work, checked together' },
]
