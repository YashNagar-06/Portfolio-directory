export const ASSETS = {
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAQCpS4K2G2_D9Uc5PAYLbcZwocuMmq9cgh4_3bmKsOzLFEC9GA3SsXG78miJqcbZuQxVuPNpBmVRw7v-ASG8XlhrAnKB-8k34jv30EktANkBqkIQmVKauIwlSGip31n3AGXUZy9ysnCDBQJYnDaaoIPsFn0qLocafV_9OCGXuWPc5G7uO2saT9EQVC_BCkl937KtkwPzy0xdMi9Ii592UflbBjavgB6oZzcPsIjnVMI1XAo1bp9gayRV8',
  campusUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAdaUHUIz7Wa4jv4kfSmQegRMUaDTP3hyerf-ZRDEm_HQfHwn8LuRiJ_0Y2_lWR7PBx4jztPARNxOxGKr9dy_WNP7iuC4MR5HIW9cOOL1vEGzDmmAwQwc6Logi30-KXOnMDrmXTVMKp_SYrAcjmb5ZhoYgeeh1mFqyfEYz5j9yCMvlFIEff58FuIoEeG4HhvKnsLdNgIn0vMVnAgm7En8O6t3aQM2RlG03n082WWulhzdUaPuFoGq3MV2A',
} as const;

export type StudentGroup = 'boys' | 'girls';
export type AvatarTone = 'cyan' | 'emerald' | 'amber' | 'neutral';

export interface Student {
  id: number;
  enrollment: string;
  name: string;
  portfolio: string;
  group: StudentGroup;
}

export const STUDENTS: Student[] = [
  { id: 1,  enrollment: '0827CY241001', name: 'AASTHA RATHORE',          portfolio: '',                                                        group: 'girls' },
  { id: 2,  enrollment: '0827CY241002', name: 'ABEER JOSHI',             portfolio: 'https://abeer-portfolio-mu.vercel.app/',                  group: 'boys' },
  { id: 3,  enrollment: '0827CY241003', name: 'ABHIJEET SINGH',          portfolio: 'https://abhijeet.ai.studio',                              group: 'boys' },
  { id: 4,  enrollment: '0827CY241004', name: 'ADITI CHOUDHARY',         portfolio: 'https://portfolio-red-seven-yw6cpnfe9i.vercel.app',       group: 'girls' },
  { id: 5,  enrollment: '0827CY241005', name: 'ADITYA JAUNJAL',          portfolio: 'https://lively-resume-374c76.netlify.app/',               group: 'boys' },
  { id: 6,  enrollment: '0827CY241006', name: 'AMAY NAMDEV',             portfolio: 'https://portfolio-weld-rho-53.vercel.app/',               group: 'boys' },
  { id: 7,  enrollment: '0827CY241007', name: 'AMISHA SALVI',            portfolio: '',                                                        group: 'girls' },
  { id: 8,  enrollment: '0827CY241008', name: 'AMIT GANGWAL',            portfolio: '',                                                        group: 'boys' },
  { id: 9,  enrollment: '0827CY241009', name: 'ANANYA SHARMA',           portfolio: 'https://portfolio-ananya-ochre.vercel.app/',              group: 'girls' },
  { id: 10, enrollment: '0827CY241010', name: 'ANIKET PATEL',            portfolio: '',                                                        group: 'boys' },
  { id: 11, enrollment: '0827CY241011', name: 'ANISHA BAIRAGI',          portfolio: 'https://portfolio-v1-orcin-nine.vercel.app/',             group: 'girls' },
  { id: 12, enrollment: '0827CY241012', name: 'ANKUSH BAMOTRIYA',        portfolio: '',                                                        group: 'boys' },
  { id: 13, enrollment: '0827CY241013', name: 'ANUSHKA SETHIYA',         portfolio: 'https://anushka-portfolio-navy-ten.vercel.app/',          group: 'girls' },
  { id: 14, enrollment: '0827CY241014', name: 'APOORV JAIN',             portfolio: 'https://apoorv-jain.vercel.app/',                         group: 'boys' },
  { id: 15, enrollment: '0827CY241015', name: 'ASHMIT YADAV',            portfolio: '',                                                        group: 'boys' },
  { id: 16, enrollment: '0827CY241016', name: 'ASHWIN PATEL',            portfolio: '',                                                        group: 'boys' },
  { id: 17, enrollment: '0827CY241017', name: 'AYUSH SETHI',             portfolio: 'https://ayush-portfolio06.netlify.app/',                  group: 'boys' },
  { id: 18, enrollment: '0827CY241018', name: 'AYUSHI BAIRAGI',          portfolio: 'https://ayushi-bairagi-portfolio-1.vercel.app',           group: 'girls' },
  { id: 19, enrollment: '0827CY241019', name: 'BHUMIKA AMIN',            portfolio: 'https://my-portfolio-eta-indol-19.vercel.app/',           group: 'girls' },
  { id: 20, enrollment: '0827CY241020', name: 'CHAITANYA PARKER',        portfolio: 'https://portfolio-college-chi.vercel.app/',               group: 'boys' },
  { id: 21, enrollment: '0827CY241021', name: 'CHIRAG KAMARIYA',         portfolio: 'https://chiragportfolioready-1.vercel.app/',              group: 'boys' },
  { id: 22, enrollment: '0827CY241022', name: 'CHIRAYU PATIDAR',         portfolio: '',                                                        group: 'boys' },
  { id: 23, enrollment: '0827CY241023', name: 'DARSH MUNDRA',            portfolio: 'https://darshportfolio-eight.vercel.app/',                group: 'boys' },
  { id: 24, enrollment: '0827CY241024', name: 'DIKSHARTH HARDIYA',       portfolio: '',                                                        group: 'boys' },
  { id: 25, enrollment: '0827CY241025', name: 'FARAJ AHMED ANSARI',      portfolio: '',                                                        group: 'boys' },
  { id: 26, enrollment: '0827CY241026', name: 'HARSH BATHRI',            portfolio: 'https://harsh-portfolio-three-delta.vercel.app/',         group: 'boys' },
  { id: 27, enrollment: '0827CY241027', name: 'HARSH PALIWAL',           portfolio: '',                                                        group: 'boys' },
  { id: 28, enrollment: '0827CY241028', name: 'HEMANT KUMAR PATIL',      portfolio: 'https://hemantkumarpatil.netlify.app/',                   group: 'boys' },
  { id: 29, enrollment: '0827CY241029', name: 'JANHAVI SINGH',           portfolio: 'https://janviportfolio-theta.vercel.app/',                group: 'girls' },
  { id: 30, enrollment: '0827CY241030', name: 'JATIN PAL',               portfolio: 'https://portfolio-jatinpal.vercel.app/',                  group: 'boys' },
  { id: 31, enrollment: '0827CY241031', name: 'JAYSHREE CHOUHAN',        portfolio: 'https://portfoliojayshree.netlify.app/',                  group: 'girls' },
  { id: 32, enrollment: '0827CY241032', name: 'JIVAN PARMAR',            portfolio: 'https://jivanparmar-portfolio.netlify.app',               group: 'boys' },
  { id: 33, enrollment: '0827CY241033', name: 'KALIM NAGORI',            portfolio: '',                                                        group: 'boys' },
  { id: 34, enrollment: '0827CY241034', name: 'KAVYA SHARMA',            portfolio: 'https://myportfolio229.netlify.app/',                     group: 'girls' },
  { id: 35, enrollment: '0827CY241035', name: 'KHUSHI CHOUHAN',          portfolio: 'https://khushiportfolio-omega.vercel.app/',               group: 'girls' },
  { id: 36, enrollment: '0827CY241036', name: 'LAKSHYA BHATODRA',        portfolio: 'https://lakshyabhatodraportfolio.vercel.app',             group: 'boys' },
  { id: 37, enrollment: '0827CY241037', name: 'MAHI RATHORE',            portfolio: 'https://mahi-rathore-portfolio.ai.studio',                group: 'girls' },
  { id: 38, enrollment: '0827CY241038', name: 'MAHIKA DADHEECH',         portfolio: 'https://m-folio-gh6n.vercel.app/',                        group: 'girls' },
  { id: 39, enrollment: '0827CY241039', name: 'MOHIT GUPTA',             portfolio: '',                                                        group: 'boys' },
  { id: 40, enrollment: '0827CY241040', name: 'MOHIT SOLANKI',           portfolio: 'https://mohit4995.github.io/Mohit-Portfolio/',            group: 'boys' },
  { id: 41, enrollment: '0827CY241041', name: 'NAITIK SINGH NARWARIA',   portfolio: '',                                                        group: 'boys' },
  { id: 42, enrollment: '0827CY241042', name: 'NAKSHATRA GOYAL',         portfolio: '',                                                        group: 'boys' },
  { id: 43, enrollment: '0827CY241043', name: 'NARAYANI SHARMA',         portfolio: '',                                                        group: 'girls' },
  { id: 44, enrollment: '0827CY241044', name: 'NEERAJ DAYMA',            portfolio: '',                                                        group: 'boys' },
  { id: 45, enrollment: '0827CY241045', name: 'NIKHIL CHOUDHARY',        portfolio: 'https://portfolio-nikhil-nine.vercel.app/',               group: 'boys' },
  { id: 46, enrollment: '0827CY241046', name: 'NITIN PATIDAR',           portfolio: 'https://portfolioo-git-main-clusterr.vercel.app/',        group: 'boys' },
  { id: 47, enrollment: '0827CY241047', name: 'NITIN SINGH RAGHUWANSHI', portfolio: 'https://my-portfolio-nitinn.vercel.app/',                 group: 'boys' },
  { id: 48, enrollment: '0827CY241048', name: 'PRANAY GOYAL',            portfolio: 'https://sprightly-gingersnap-ba48d3.netlify.app/',        group: 'boys' },
  { id: 49, enrollment: '0827CY241049', name: 'PRAYANSH DIXIT',          portfolio: 'https://myportfolio-rouge-kappa-sgzu8uxb02.vercel.app/',  group: 'boys' },
  { id: 50, enrollment: '0827CY241050', name: 'PRIYANSH SONI',           portfolio: 'https://priyanshsoni.netlify.app/',                       group: 'boys' },
  { id: 51, enrollment: '0827CY241051', name: 'RAGHAV AGRAWAL',          portfolio: 'https://portfolio-raghav-nine.vercel.app/',               group: 'boys' },
  { id: 52, enrollment: '0827CY241052', name: 'RAJ AICH',                portfolio: 'https://mysite-jade-seven.vercel.app/',                   group: 'boys' },
  { id: 53, enrollment: '0827CY241053', name: 'RAJ PADIYAR',             portfolio: 'https://raj-padiyar-portfolio.netlify.app/',              group: 'boys' },
  { id: 54, enrollment: '0827CY241054', name: 'RAJDEEP SINGH KELWA',     portfolio: 'https://portfolio-nu-lemon-35.vercel.app/',               group: 'boys' },
  { id: 55, enrollment: '0827CY241055', name: 'RAJKARAN',                portfolio: 'https://rajkaran-portfolio.vercel.app/',                  group: 'boys' },
  { id: 56, enrollment: '0827CY241056', name: 'RISHIKA JOSHI',           portfolio: 'https://portfolio-liart-kappa-50.vercel.app/',            group: 'girls' },
  { id: 57, enrollment: '0827CY241057', name: 'ROHIT PATEL',             portfolio: '',                                                        group: 'boys' },
  { id: 58, enrollment: '0827CY241058', name: 'SALONI CHOUHAN',          portfolio: 'https://saloni-chouhan.vercel.app/',                      group: 'girls' },
  { id: 59, enrollment: '0827CY241059', name: 'SAMRIDHI JHAVER',         portfolio: 'https://portfolio-6p4m4zwjo-sam149star.vercel.app/',      group: 'girls' },
  { id: 60, enrollment: '0827CY241060', name: 'SANSKRATI YADAV',         portfolio: 'https://sanskratiyadavportfolio.netlify.app/',            group: 'girls' },
  { id: 61, enrollment: '0827CY241061', name: 'SANYAM JAIN',             portfolio: 'https://portfolio-2-ruddy-ten.vercel.app/',               group: 'boys' },
  { id: 62, enrollment: '0827CY241062', name: 'SHAMBHAVI PANDIT',        portfolio: 'https://shambhavipandit.vercel.app/',                     group: 'girls' },
  { id: 63, enrollment: '0827CY241063', name: 'SHREYANSH TIWARI',        portfolio: 'https://shreyansh-tiwari.netlify.app',                    group: 'boys' },
  { id: 64, enrollment: '0827CY241064', name: 'SHUBH KHARE',             portfolio: '',                                                        group: 'boys' },
  { id: 65, enrollment: '0827CY241065', name: 'SOMYA JAISWAL',           portfolio: 'https://sentu-resume.vercel.app/',                        group: 'girls' },
  { id: 66, enrollment: '0827CY241066', name: 'SPARSH SIGGA JAT',        portfolio: 'https://updatedportfolio-wine.vercel.app/',               group: 'boys' },
  { id: 67, enrollment: '0827CY241067', name: 'TANISH JAISWAL',          portfolio: 'https://tanish-portfolio-ten.vercel.app/',                group: 'boys' },
  { id: 68, enrollment: '0827CY241068', name: 'TANISHK MALVIYA',         portfolio: 'https://tanishk-malviya-portfolio.vercel.app/',           group: 'boys' },
  { id: 69, enrollment: '0827CY241069', name: 'UNNATI RAMI',             portfolio: '',                                                        group: 'girls' },
  { id: 70, enrollment: '0827CY241070', name: 'URVASHI MISAL',           portfolio: 'https://velorah-hero-kappa.vercel.app/',                  group: 'girls' },
  { id: 71, enrollment: '0827CY241071', name: 'VAGISHA GOYAL',           portfolio: 'https://portfolio-nu-five-il1gvd8waf.vercel.app/',        group: 'girls' },
  { id: 72, enrollment: '0827CY241072', name: 'VAIDIKA RAI',             portfolio: '',                                                        group: 'girls' },
  { id: 73, enrollment: '0827CY241073', name: 'VANSHIKA CHOUDHARY',      portfolio: 'https://rad-madeleine-f1c985.netlify.app',                group: 'girls' },
  { id: 74, enrollment: '0827CY241074', name: 'VESHWIK JAIN',            portfolio: 'https://veshwik-jain-portfolio.vercel.app/',              group: 'boys' },
  { id: 75, enrollment: '0827CY241075', name: 'VISHAL JAWRIYA',          portfolio: '',                                                        group: 'boys' },
  { id: 76, enrollment: '0827CY241076', name: 'YASH LALWANI',            portfolio: '',                                                        group: 'boys' },
  { id: 77, enrollment: '0827CY241077', name: 'YASH NAGAR',              portfolio: 'https://polite-brigadeiros-9fb447.netlify.app/',          group: 'boys' },
  { id: 78, enrollment: '0827CY241078', name: 'ZAID SHAIKH',             portfolio: 'https://zaidshaikh-portfolio.netlify.app/',               group: 'boys' },
  { id: 79, enrollment: '0827CY253D01', name: 'HRADAYANSH SINGH SENGAR', portfolio: 'https://hradayansh-singh-sengar.vercel.app/',             group: 'boys' },
  { id: 80, enrollment: '0827CY253D02', name: 'JAYDEEP MOURYA',          portfolio: '',                                                        group: 'boys' },
];

export function formatStudentName(rawName: string): string {
  return rawName
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function getStudentInitials(rawName: string): string {
  const parts = rawName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getAvatarTone(student: Student): AvatarTone {
  if (!student.portfolio) return 'neutral';
  if (student.enrollment.includes('253D')) return 'amber';
  return student.group === 'girls' ? 'emerald' : 'cyan';
}

export const BATCH_STATS = {
  totalStudents: STUDENTS.length,
  programYears: 4,
  batchCount: 1,
} as const;
