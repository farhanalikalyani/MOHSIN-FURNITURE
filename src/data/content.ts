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

export const commercialSteps = [
  { title: 'Scope review', text: 'We read the drawings or brief, list what is included, and send back questions.', receive: 'A list of queries and assumptions' },
  { title: 'Quotation', text: 'Materials, finishes and quantities are priced against the agreed scope.', receive: 'A written quotation' },
  { title: 'Drawings and samples', text: 'Details and finishes are confirmed with you or your architect before production.', receive: 'Details and finishes to approve' },
  { title: 'Production and installation', text: 'Work is made in the workshop, then installed in sequence with the other trades.', receive: 'Installed work, checked together' },
]

export interface Material {
  title: string
  text: string
  photo: PhotoName
}

export const materials: Material[] = [
  { title: 'Solid timber', text: 'For anything held, leaned on or refinished later: tables, chairs, frames and handrails. It moves with the seasons, so the joints have to allow for it.', photo: 'timber-chair' },
  { title: 'Veneer on stable board', text: 'For wide doors, panelling and curves, where solid timber would cup or crack. The grain can run unbroken across a whole wall.', photo: 'curve-3' },
  { title: 'Hardware', text: 'Hinges, runners and handles take the daily wear. They are chosen for the weight of the door or drawer, then for looks.', photo: 'door-handle-detail' },
  { title: 'Finish', text: 'Oil can be repaired in place and shows the grain. Lacquer resists marks and suits kitchens and counters.', photo: 'door-panel-detail' },
]

export interface CommercialRole {
  id: string
  title: string
  /** Used on the enquiry button: "Start an enquiry as ...". */
  as: string
  matters: string
  send: string[]
}

/** Who commercial enquiries come from, what usually matters to them and what helps us reply. */
export const commercialRoles: CommercialRole[] = [
  {
    id: 'plaza-owner', title: 'Plaza owners', as: 'a plaza owner',
    matters: 'Lobbies, corridors and lift surrounds are what every tenant and visitor sees. They work best planned as one scheme, with materials that repeat from floor to floor and can be repaired.',
    send: ['Floor plans or photos of the shared areas', 'Which floors and entrances are included', 'When each area can be closed for work', 'Your opening or handover date'],
  },
  {
    id: 'construction-company', title: 'Construction companies', as: 'a construction company',
    matters: 'Joinery arrives late in the programme and depends on finished walls, floors and services. The earlier the woodwork is measured and scheduled, the fewer surprises at the end.',
    send: ['Drawings and bill of quantities', 'The current programme', 'Site access, storage and lifting limits', 'Who signs off samples and drawings'],
  },
  {
    id: 'architect', title: 'Architects', as: 'an architect',
    matters: 'A drawn detail has to survive real material sizes, tolerances and fixings. Questions about joints, edges and setting out belong before production, while they are still cheap to answer.',
    send: ['Plans, elevations and joinery details', 'Finish schedule or material references', 'Fire, access or building requirements', 'The project stage and expected dates'],
  },
  {
    id: 'interior-designer', title: 'Interior designers', as: 'an interior designer',
    matters: 'Colour, grain and proportion carry the scheme. Agreeing them on a physical sample avoids relying on a screen or a small swatch.',
    send: ['Reference images or a mood board', 'Furniture layout and key dimensions', 'Timber, colour and finish preferences', 'The date you need samples by'],
  },
  {
    id: 'contractor', title: 'Contractors', as: 'a contractor',
    matters: 'The gaps between trades cause the trouble: who fixes the backing, who cuts for the sockets, who makes good. A clear scope line settles it before work starts.',
    send: ['The woodwork package and its boundaries', 'Measured openings, or when they will be ready', 'Trades working alongside', 'Delivery access and working hours'],
  },
  {
    id: 'property-developer', title: 'Property developers', as: 'a property developer',
    matters: 'Doors, wardrobes and kitchens repeat across every unit, so one small decision is multiplied many times. Approving a sample unit first settles quality and cost before the full run.',
    send: ['Unit types and how many of each', 'Floor plans and door schedule', 'The finish level you are aiming for', 'Phasing and handover dates'],
  },
  {
    id: 'office', title: 'Office owners', as: 'an office owner',
    matters: 'Every day of disruption has a cost. How teams use the space, where cables run and when it can be closed shape both the design and the order of work.',
    send: ['Rough dimensions and photos of the space', 'How many people work there', 'Power, data and storage needs', 'Your target moving date'],
  },
  {
    id: 'retail', title: 'Retail businesses', as: 'a retail business',
    matters: 'Counters and displays are handled all day and have to keep the product in view. Durable edges and parts that can be replaced matter as much as the first impression.',
    send: ['Shop plan or rough dimensions', 'What you sell and how it is displayed', 'Brand colours or guidelines', 'Your opening date'],
  },
]
export const findRole = (id: string | null) => commercialRoles.find((role) => role.id === id)
