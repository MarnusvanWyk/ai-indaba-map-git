// Hackathon room data. All names are SAMPLE names: replace them with real participants (with their consent) before publishing.
// Each team sits at one table of 8 chairs. Member n gets role n from HACK_ROLES.
export const HACK_ROLES = [
  { role: 'Hackathon participant', task: 'Building the solution with the team' },
];

export const hackTeams = [
  { id: 'catalyst', name: 'SB-01 · Logistics Assistant', project: 'AI Logistics Performance Assistant for Dispatch and Turnaround-Time Management', description: 'SB-01 with NTT Data: an AI assistant that tracks dispatch performance and helps manage turnaround time.', color: 0x66c5ce, prototype: 'pump',
    members: ['Phello Ndaba', 'Shyline Mketshane', 'Mohamed September', 'Lebogang Maubane', 'Hans Coetzee', 'Cabangile', 'Jermaine'] },
  { id: 'safesite', name: 'SB-02 · Packaging Quality', project: 'AI-Enabled Packaging Quality Inspection', description: 'SB-02: merging quality control into the packaging process with AI inspection.', color: 0xf2e34a, prototype: 'camera',
    members: ['Niel Steenberg', 'Haydn Jones', 'Johanke Van Schalkwyk', 'Andile', 'Sfiso', 'Lerato'] },
  { id: 'docwise', name: 'SB-03 · Supply Chain DSS', project: 'Supply Chain Product and Service AI DSS', description: 'SB-03: an AI decision support system (DSS) for supply chain products and services.', color: 0x8b4fd8, prototype: 'docs',
    members: ['Tumisane Mpholo', 'Sboniso Ntuli', 'Alletta Nhlapho', 'Boitumelo Falatsi'] },
  { id: 'greenloop', name: 'SB-04 · Trade Mark Agent', project: 'AI-Enabled Trade Mark Clearance and Portfolio-Watching Agent', description: 'SB-04: an AI agent that checks trade mark clearance and watches the trade mark portfolio.', color: 0x6fbf73, prototype: 'plant',
    members: ['Ayesha Wepener', 'Basie Nene', 'Noah Mamyala', 'Kgothatso'] },
  { id: 'flowstate', name: 'SB-05 · Knowledge System', project: 'AI-Powered Industrial Knowledge System', description: 'SB-05: an AI-powered system that makes industrial knowledge easy to find and use.', color: 0xe8892c, prototype: 'calendar',
    members: ['Thandokuhle'] },
  { id: 'talentai', name: 'SB-06 · Root Cause Engine', project: 'Autonomous Root Cause Intelligence Engine', description: 'SB-06: an autonomous engine that finds the root cause of plant and process problems.', color: 0xf22cc2, prototype: 'chart',
    members: ['Vuyolwethu'] },
];

// Mentors walk between the tables; crew stand at the whiteboards and coffee station.
// where: 'walk:outer' | 'walk:middle' | 'walk:west' | 'walk:east' | 'whiteboard-1' | 'whiteboard-2' | 'coffee'
export const hackCrew = [
  { name: 'Palesa Nkosi', role: 'Hackathon mentor', where: 'walk:outer' },
  { name: 'Elize Chauke', role: 'Hackathon mentor', where: 'walk:outer' },
  { name: 'Yolanda Venter', role: 'AI mentor', where: 'walk:middle' },
  { name: 'Reabetswe Pillay', role: 'Cloud mentor', where: 'walk:west' },
  { name: 'Refilwe Mthembu', role: 'Data mentor', where: 'walk:east' },
  { name: 'Kabelo du Plessis', role: 'Hackathon mentor', where: 'walk:middle' },
  { name: 'Thabo Mokoena', role: 'Facilitator', where: 'whiteboard-1' },
  { name: 'Dineo Mofokeng', role: 'Design coach', where: 'whiteboard-2' },
  { name: 'Tumelo Steyn', role: 'Event crew', where: 'coffee' },
];

// Judges sit at the judges' table at the front (south) of the room and score the solutions.
// Replace these with the real judges' names.
export const hackJudges = [
  { name: 'Judge 1', role: 'Judge' },
  { name: 'Judge 2', role: 'Judge' },
  { name: 'Judge 3', role: 'Judge' },
];
