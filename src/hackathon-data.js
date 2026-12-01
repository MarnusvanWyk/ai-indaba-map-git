// Hackathon room data. All names are SAMPLE names: replace them with real participants (with their consent) before publishing.
// Each team sits at one table of 8 chairs. Member n gets role n from HACK_ROLES.
export const HACK_ROLES = [
  { role: 'Data scientist', task: 'Training and tuning the model' },
  { role: 'Software developer', task: 'Building the app and its API' },
  { role: 'Process engineer', task: 'Checking the solution against plant reality' },
  { role: 'UX designer', task: 'Designing the screens and user flow' },
  { role: 'Business analyst', task: 'Writing the business case and pitch' },
  { role: 'Data engineer', task: 'Cleaning and joining the source data' },
  { role: 'Product owner', task: 'Prioritising features for the demo' },
  { role: 'Cloud engineer', task: 'Deploying the prototype to the cloud' },
];

export const hackTeams = [
  { id: 'catalyst', name: 'Team Catalyst', project: 'PumpSense', description: 'Predicts pump failures early from vibration and temperature readings, so maintenance can be planned before a breakdown.', color: 0x66c5ce, prototype: 'pump',
    members: ['Jacques Motaung', 'Hendrik Tshabalala', 'Kagiso Naidoo', 'Tebogo Shabalala', 'Lwazi Pretorius', 'Sipho Govender', 'Neo Pillay', 'Siyabonga Mabaso'] },
  { id: 'safesite', name: 'Team SafeSite', project: 'PPE Vision', description: 'A camera model that spots missing hard hats, gloves and safety glasses on site and alerts the safety officer.', color: 0xf2e34a, prototype: 'camera',
    members: ['Lungile Nel', 'Mandla Kruger', 'Ofentse Masilela', 'Mpho Tshabalala', 'Kamogelo Ngcobo', 'Zanele Steyn', 'Ayanda Tshabalala', 'Precious Maseko'] },
  { id: 'docwise', name: 'Team DocWise', project: 'SOP Copilot', description: 'A GenAI assistant that answers operator questions from standard operating procedures and quotes the source section.', color: 0x8b4fd8, prototype: 'docs',
    members: ['Pieter Dlamini', 'Andile Botha', 'Werner Mthembu', 'Busisiwe Steyn', 'Karabo Mokoena', 'Bheki Steyn', 'Nokuthula Mahlangu', 'Amahle Motaung'] },
  { id: 'greenloop', name: 'Team GreenLoop', project: 'Emission Forecaster', description: 'Forecasts plant emissions a day ahead and suggests lower-carbon operating settings.', color: 0x6fbf73, prototype: 'plant',
    members: ['Ntombi Phiri', 'Johan Chauke', 'Lindiwe Zulu', 'Masego Ntuli', 'Keabetswe Phiri', 'Kgomotso Ngcobo', 'Marike Motaung', 'Zodwa Makhubela'] },
  { id: 'flowstate', name: 'Team FlowState', project: 'Smart Shift Planner', description: 'Builds shift rosters that balance skills, overtime and fatigue rules automatically.', color: 0xe8892c, prototype: 'calendar',
    members: ['Musa Khumalo', 'Charl Sithole', 'Onalenna Mthembu', 'Lerato Mofokeng', 'Lebo Shabalala', 'Ruan Mofokeng', 'Annelie Phiri', 'Naledi Coetzee'] },
  { id: 'talentai', name: 'Team TalentAI', project: 'Learning Pathfinder', description: 'Recommends personal learning paths from each employee skills gaps and career goals.', color: 0xf22cc2, prototype: 'chart',
    members: ['Nandi Venter', 'Michelle Ndlovu', 'Themba Mthembu', 'Khanyisile Mahlangu', 'Thandiwe Sithole', 'Nomvula Mathebula', 'Vusi Nel', 'Sizwe Mthembu'] },
];

// Mentors walk between the tables; crew stand at the whiteboards and coffee station.
// where: 'walk:outer' | 'walk:middle' | 'walk:west' | 'walk:east' | 'whiteboard-1' | 'whiteboard-2' | 'coffee'
export const hackCrew = [
  { name: 'Palesa Nkosi', role: 'Hackathon mentor', where: 'walk:outer' },
  { name: 'Elize Chauke', role: 'Hackathon mentor', where: 'walk:outer' },
  { name: 'Yolanda Venter', role: 'AI mentor', where: 'walk:middle' },
  { name: 'Reabetswe Pillay', role: 'Cloud mentor', where: 'walk:west' },
  { name: 'Refilwe Mthembu', role: 'Data mentor', where: 'walk:east' },
  { name: 'Kabelo du Plessis', role: 'Judge', where: 'walk:middle' },
  { name: 'Thabo Mokoena', role: 'Facilitator', where: 'whiteboard-1' },
  { name: 'Dineo Mofokeng', role: 'Design coach', where: 'whiteboard-2' },
  { name: 'Tumelo Steyn', role: 'Event crew', where: 'coffee' },
];
