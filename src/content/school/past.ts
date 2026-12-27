// Links to the papers the Mauritius Examinations Syndicate publishes on its own site. The papers
// are © MES: never copy them here. Addresses were read from the MES pages in December 2026.

const file = (category: number, id: number) => `https://mes.govmu.org/mes/wp-admin/admin-ajax.php?juwpfisadmin=false&action=wpfd&task=file.download&wpfd_category_id=${category}&wpfd_file_id=${id}`;
const set = (category: number, files: [string, number][]) => files.map(([name, id]) => ({ name, href: file(category, id) }));

export type PastSet = { year: string; papers: { name: string; href: string }[] };
export type PastExam = { id: string; name: string; page: string; grade: number; sets: PastSet[] };

export const PAST_EXAMS: PastExam[] = [
  {
    id: "psac", name: "PSAC, Grade 6", page: "https://mes.govmu.org/mes/?page_id=5491", grade: 6,
    sets: [
      { year: "2026", papers: set(593, [["Mathematics", 12613], ["English", 12607], ["French", 12606], ["Science", 12617], ["History and Geography", 12609]]) },
      { year: "2025", papers: set(540, [["Mathematics", 11988], ["English", 11983], ["French", 11982]]) },
      { year: "2024", papers: set(510, [["Mathematics", 11320], ["English", 11318], ["French", 11317]]) },
      { year: "2023", papers: set(487, [["Mathematics", 10456], ["English", 10450], ["French", 10453]]) },
    ],
  },
  {
    id: "psac5", name: "PSAC modular papers, Grade 5", page: "https://mes.govmu.org/mes/?page_id=12504", grade: 5,
    sets: [
      { year: "2026, specimen", papers: set(571, [["Science", 12325], ["History and Geography", 12320]]) },
      { year: "2025", papers: set(537, [["Science", 11945], ["History and Geography", 11946]]) },
    ],
  },
  {
    id: "nce", name: "NCE, Grade 9", page: "https://mes.govmu.org/mes/?page_id=7606", grade: 9,
    sets: [
      { year: "2026", papers: set(594, [["Mathematics", 12635], ["English", 12629], ["French", 12628], ["Biology", 12646], ["Chemistry", 12648], ["Physics", 12636], ["ICT", 12630], ["Business and Entrepreneurship, Paper A", 12644], ["Business and Entrepreneurship, Paper B", 12643], ["Social and Modern Studies", 12634]]) },
      { year: "2025", papers: set(538, [["Mathematics", 11964], ["English", 11957], ["French", 11960], ["Biology", 11961], ["Chemistry", 11959], ["Physics", 11968], ["ICT", 11965], ["Business and Entrepreneurship, Paper A", 11956], ["Business and Entrepreneurship, Paper B", 11958], ["Social and Modern Studies", 11969]]) },
      { year: "2023", papers: set(488, [["Mathematics", 10420], ["English", 10411], ["French", 10383], ["Biology", 10417], ["Chemistry", 10415], ["Physics", 10416], ["ICT", 10412], ["Business and Entrepreneurship, Paper A", 10405], ["Business and Entrepreneurship, Paper B", 10406], ["Social and Modern Studies", 10388]]) },
    ],
  },
];
export const CAMBRIDGE_SYLLABUSES = "https://www.cambridgeinternational.org/programmes-and-qualifications/";
