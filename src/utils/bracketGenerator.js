import ANNEX_C from './annex_c_data.js';

const MATCHUPS = [
  { id: 73, label: 'Runner-up A vs Runner-up B', home: { type: 'runnerUp', group: 'A' }, away: { type: 'runnerUp', group: 'B' } },
  { id: 76, label: 'Winner C vs Runner-up F', home: { type: 'winner', group: 'C' }, away: { type: 'runnerUp', group: 'F' } },
  { id: 74, label: 'Winner E vs 3rd (A/B/C/D/F)', home: { type: 'winner', group: 'E' }, away: { type: 'third', eligible: ['A', 'B', 'C', 'D', 'F'] } },
  { id: 75, label: 'Winner F vs Runner-up C', home: { type: 'winner', group: 'F' }, away: { type: 'runnerUp', group: 'C' } },
  { id: 78, label: 'Runner-up E vs Runner-up I', home: { type: 'runnerUp', group: 'E' }, away: { type: 'runnerUp', group: 'I' } },
  { id: 77, label: 'Winner I vs 3rd (C/D/F/G/H)', home: { type: 'winner', group: 'I' }, away: { type: 'third', eligible: ['C', 'D', 'F', 'G', 'H'] } },
  { id: 79, label: 'Winner A vs 3rd (C/E/F/H/I)', home: { type: 'winner', group: 'A' }, away: { type: 'third', eligible: ['C', 'E', 'F', 'H', 'I'] } },
  { id: 80, label: 'Winner L vs 3rd (E/H/I/J/K)', home: { type: 'winner', group: 'L' }, away: { type: 'third', eligible: ['E', 'H', 'I', 'J', 'K'] } },
  { id: 82, label: 'Winner G vs 3rd (A/E/H/I/J)', home: { type: 'winner', group: 'G' }, away: { type: 'third', eligible: ['A', 'E', 'H', 'I', 'J'] } },
  { id: 81, label: 'Winner D vs 3rd (B/E/F/I/J)', home: { type: 'winner', group: 'D' }, away: { type: 'third', eligible: ['B', 'E', 'F', 'I', 'J'] } },
  { id: 84, label: 'Winner H vs Runner-up J', home: { type: 'winner', group: 'H' }, away: { type: 'runnerUp', group: 'J' } },
  { id: 83, label: 'Runner-up K vs Runner-up L', home: { type: 'runnerUp', group: 'K' }, away: { type: 'runnerUp', group: 'L' } },
  { id: 85, label: 'Winner B vs 3rd (E/F/G/I/J)', home: { type: 'winner', group: 'B' }, away: { type: 'third', eligible: ['E', 'F', 'G', 'I', 'J'] } },
  { id: 88, label: 'Runner-up D vs Runner-up G', home: { type: 'runnerUp', group: 'D' }, away: { type: 'runnerUp', group: 'G' } },
  { id: 86, label: 'Winner J vs Runner-up H', home: { type: 'winner', group: 'J' }, away: { type: 'runnerUp', group: 'H' } },
  { id: 87, label: 'Winner K vs 3rd (D/E/I/J/L)', home: { type: 'winner', group: 'K' }, away: { type: 'third', eligible: ['D', 'E', 'I', 'J', 'L'] } },
];

const SLOT_TO_MATCH = {
  '1A': 79,
  '1B': 85,
  '1D': 81,
  '1E': 74,
  '1G': 82,
  '1I': 77,
  '1K': 87,
  '1L': 80,
};

const SLOT_ORDER = ['1A', '1B', '1D', '1E', '1G', '1I', '1K', '1L'];

export function getGroupData(groups) {
  const result = {};
  for (const g of groups) {
    result[g.group] = {
      first: g.teams[0],
      second: g.teams[1],
      third: g.teams[2],
      fourth: g.teams[3],
    };
  }
  return result;
}

export function getThirdPlaceRanking(groups, thirdRanking) {
  const thirdPlaceTeams = groups.map((g) => ({
    group: g.group,
    team: g.teams[2],
  }));

  const ranked = thirdRanking
    .map((groupName) => thirdPlaceTeams.find((t) => t.group === groupName))
    .filter(Boolean);

  return ranked.map((t, idx) => ({ ...t, rank: idx + 1, advancing: idx < 8 }));
}

function findAnnexCCombo(advancingGroups) {
  const sorted = [...advancingGroups].sort();
  return ANNEX_C.find((c) => {
    const comboGroups = [...c.groups].sort();
    return (
      comboGroups.length === sorted.length &&
      comboGroups.every((g, i) => g === sorted[i])
    );
  });
}

export function generateRoundOf32(groups, thirdRanking) {
  const groupData = getGroupData(groups);
  const thirdPlaced = getThirdPlaceRanking(groups, thirdRanking);
  const advancingThird = thirdPlaced.filter((t) => t.advancing);
  const advancingGroups = advancingThird.map((t) => t.group);
  const combo = findAnnexCCombo(advancingGroups);

  const thirdBySlot = {};
  if (combo) {
    for (const slot of SLOT_ORDER) {
      const assign = combo.assignments[slot];
      if (assign) {
        const group = assign.replace('3', '');
        const teamInfo = advancingThird.find((t) => t.group === group);
        if (teamInfo) {
          thirdBySlot[slot] = teamInfo;
        }
      }
    }
  }

  const matches = MATCHUPS.map((match) => {
    const getTeam = (slot) => {
      if (slot.type === 'winner')
        return groupData[slot.group]?.first || { name: 'TBD', flag: '' };
      if (slot.type === 'runnerUp')
        return groupData[slot.group]?.second || { name: 'TBD', flag: '' };
      if (slot.type === 'third') {
        const slotName = Object.entries(SLOT_TO_MATCH).find(
          ([, mid]) => mid === match.id
        )?.[0];
        if (slotName && thirdBySlot[slotName]) {
          const ti = thirdBySlot[slotName];
          return { ...ti.team, group: ti.group };
        }
        return { name: 'No 3rd place eligible', flag: '' };
      }
      return { name: 'TBD', flag: '' };
    };

    return {
      id: match.id,
      label: match.label,
      homeTeam: getTeam(match.home),
      awayTeam: getTeam(match.away),
      hasThird: match.away.type === 'third',
    };
  });

  return matches;
}

export { MATCHUPS };
