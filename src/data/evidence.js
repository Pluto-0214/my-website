export const evidenceTypes = [
  { id: 'emf5', label: 'EMF 5 级', short: 'EMF', color: '#ef4444' },
  { id: 'spirit-box', label: '通灵盒', short: '通灵盒', color: '#a855f7' },
  { id: 'writing', label: '鬼魂笔迹', short: '笔迹', color: '#3b82f6' },
  { id: 'dots', label: '点阵投影', short: '点阵', color: '#22c55e' },
  { id: 'uv', label: '紫外线', short: '紫外线', color: '#eab308' },
  { id: 'freezing', label: '刺骨寒温', short: '寒温', color: '#06b6d4' },
  { id: 'orbs', label: '灵球', short: '灵球', color: '#ec4899' }
];

export const evidenceById = Object.fromEntries(
  evidenceTypes.map((evidence) => [evidence.id, evidence])
);

export const statusLabels = {
  complete: '资料较完整',
  draft: '资料整理中',
  review: '待复核'
};
