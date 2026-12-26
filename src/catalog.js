export const groups = [
  {
    "key": "axle",
    "id": "E01",
    "roles": [
      "shaft",
      "end"
    ],
    "label": "主轴",
    "color": "#9daebc",
    "count": "1 根",
    "note": "沿侧视方向展开，观察主轴穿过轮毂内孔的关系。"
  },
  {
    "key": "hub",
    "id": "E01",
    "roles": [
      "hub",
      "collar"
    ],
    "label": "轮毂与轴环",
    "color": "#485361",
    "count": "1 组",
    "note": "深色轮毂两端的轴环随轮毂一起后移，露出主轴。"
  },
  {
    "key": "plates",
    "id": "E02",
    "roles": [
      "plate",
      "trim",
      "studs"
    ],
    "label": "前后轮板",
    "color": "#598775",
    "count": "2 片",
    "note": "两片轮板沿轴线分开。透过观察窗可辨认模盒中线和两边的隔板。"
  },
  {
    "key": "dividers",
    "id": "E02",
    "roles": [
      "divider"
    ],
    "label": "工位隔板",
    "color": "#2b646b",
    "count": "8 块",
    "note": "隔板均分相邻工位的 45° 夹角，与两侧的模盒中线各相差 22.5°。"
  },
  {
    "key": "pockets",
    "id": "E42",
    "roles": [
      "pocket",
      "caps"
    ],
    "label": "模盒",
    "color": "#b8c7d0",
    "count": "8 组",
    "note": "两侧壁和底座形成开口朝外的凹槽。选一个工位单独查看，旋转到背面观察支脚。"
  },
  {
    "key": "tool",
    "id": "E03",
    "roles": [
      "finger"
    ],
    "label": "护烟爪",
    "color": "#CA6B38",
    "count": "8 件",
    "note": "指条横跨模盒开口，停歇时向外摆开。转位时闭合。"
  },
  {
    "key": "fixture",
    "id": "E03",
    "roles": [
      "pin"
    ],
    "label": "护爪销轴",
    "color": "#596a79",
    "count": "8 根",
    "note": "每根销轴偏置在模盒开口的一边，随轮转动。"
  },
  {
    "key": "load",
    "id": "E43",
    "roles": [
      "sample"
    ],
    "label": "烟组",
    "color": "#f8e3b2",
    "count": "8 组",
    "note": "每组圆柱按三排排列。开合时留意护爪与圆柱端面的间距。"
  }
];

const phases = ["接组", "护持", "转送", "护持", "释放", "回程", "返回", "待接"];
const loaded = new Set([1, 2, 3, 4, 5, 6, 7, 8]);
export function stationInfo(n) {
  const angle = (180 - 45 * (n - 1) + 360) % 360;
  const rest = loaded.has(n) ? '示例中，这个模盒内放有物料。' : '示例中，这个模盒为空。';
  return {
    label:String(n).padStart(2,'0') + ' · ' + phases[n-1],
    angle, note:rest + '工位编号表示固定方向。模盒随轮顺时针转过 45° 后到达下一工位。',
  };
}
