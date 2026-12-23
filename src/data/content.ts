import type { PhotoName } from './photos'

export const commitments = [
  { title: 'Quality', text: 'Sound materials and joints chosen for the job they have to do.' },
  { title: 'Craftsmanship', text: 'Work we are comfortable having looked at closely.' },
  { title: 'Practical design', text: 'Pieces that suit the way a room is actually used.' },
  { title: 'Attention to detail', text: 'Edges, gaps, grain and hardware all considered.' },
  { title: 'Customer satisfaction', text: 'Clear communication until the work is right.' },
]

export const reasons = [
  { title: '15+ years of experience', text: 'An established, physical carpentry business with more than fifteen years in the trade.' },
  { title: 'Attention to craftsmanship', text: 'The parts you touch and the parts you never see are held to one standard.' },
  { title: 'Residential and commercial', text: 'A single wardrobe or a building lobby: the same care, planned at the right scale.' },
  { title: 'Custom solutions', text: 'Made to your dimensions, your use and your finish, not adapted from stock.' },
  { title: 'Professional project approach', text: 'Requirements, drawings and scope agreed before production begins.' },
  { title: 'Commitment to quality', text: 'We would rather correct a detail in the workshop than explain it on site.' },
]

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

export interface CommercialCapability {
  title: string
  text: string
  photo: PhotoName
}

export const commercialSectors = [
  { title: 'Commercial plazas', text: 'Lobbies, corridors and shared areas' },
  { title: 'Offices', text: 'Workstations, storage and meeting rooms' },
  { title: 'Retail spaces', text: 'Counters, shelving and display' },
  { title: 'Corporate interiors', text: 'Receptions and executive rooms' },
  { title: 'Commercial furniture', text: 'Pieces made for heavy daily use' },
  { title: 'Architectural woodwork', text: 'Panelling, ceilings and screens' },
]

export const commercialCapabilities: CommercialCapability[] = [
  {
    title: 'Office interiors',
    text: 'Storage walls, workstations, meeting rooms and glazed timber screens, planned around how the team works.',
    photo: 'office-2',
  },
  {
    title: 'Plaza interiors',
    text: 'Woodwork for lobbies, lift areas and corridors, where first impressions are made and wear is constant.',
    photo: 'lift-lobby',
  },
  {
    title: 'Retail spaces',
    text: 'Service counters, display units and shelving that keep attention on the product.',
    photo: 'retail-display',
  },
  {
    title: 'Custom commercial furniture',
    text: 'Reception desks, conference tables and seating made to the dimensions of the space.',
    photo: 'fluted-desk',
  },
  {
    title: 'Architectural wall panels',
    text: 'Slatted, fluted and flat panelling set out to align with doors, services and ceilings.',
    photo: 'plaza-slats',
  },
]

export const commercialSteps = [
  { title: 'Share the brief', text: 'Send drawings, photographs or a written scope. An early-stage idea is enough to begin.' },
  { title: 'Review the scope', text: 'We go through quantities, materials, site conditions and timing, and raise questions early.' },
  { title: 'Agree the details', text: 'Design, finishes, programme and quotation are confirmed before production.' },
  { title: 'Produce and install', text: 'Work is made in the workshop and installed in coordination with your site team.' },
]
