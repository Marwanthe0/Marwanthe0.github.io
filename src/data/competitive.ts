import type { CompetitivePlatform, IupcContest } from "@/types";

export const competitivePlatforms: CompetitivePlatform[] = [
  {
    id: "cf-primary",
    platform: "Codeforces",
    handle: "TheHackerBd",
    maxRating: "1497",
    note: "Specialist",
    solved: "1,000+",
    url: "https://codeforces.com/profile/TheHackerBd",
  },
  {
    id: "cf-secondary",
    platform: "Codeforces",
    handle: "Marwanthe0",
    maxRating: "1442",
    note: "Specialist",
    solved: "800+",
    url: "https://codeforces.com/profile/Marwanthe0",
  },
  {
    id: "leetcode",
    platform: "LeetCode",
    handle: "marwanthe0",
    maxRating: "1739",
    note: "Top 11.52%",
    solved: "200+",
    url: "https://leetcode.com/u/marwanthe0",
  },
  {
    id: "codechef",
    platform: "CodeChef",
    handle: "marwanthe0",
    maxRating: "1683",
    note: "3★",
    solved: "350+",
    url: "https://www.codechef.com/users/marwanthe0",
  },
  {
    id: "vjudge",
    platform: "VJudge",
    handle: "Marwanthe0",
    maxRating: "-",
    solved: "650+",
    url: "https://vjudge.net/user/Marwanthe0",
  },
  {
    id: "gfg",
    platform: "GeeksforGeeks",
    handle: "marwanthe0",
    maxRating: "-",
    solved: "220+",
    url: "https://www.geeksforgeeks.org/profile/marwanthe0",
  },
  {
    id: "cses",
    platform: "CSES",
    handle: "Marwanthe0",
    maxRating: "-",
    solved: "100+",
    url: "https://cses.fi/user/278406",
  },
];

export const iupcContests: IupcContest[] = [
  {
    id: "pstu-2026",
    contest: "PSTU IUPC (South Zone)",
    year: 2026,
    rank: "16th / 41",
    team: "JUST BitWarriors",
  },
  {
    id: "iut-2026",
    contest: "IUT IUPC",
    year: 2026,
    rank: "61st / 112",
    team: "JUST BitWarriors",
  },
  {
    id: "duet-2026",
    contest: "DUET IUPC",
    year: 2026,
    rank: "94th / 137",
    team: "JUST BitWarriors",
  },
];
