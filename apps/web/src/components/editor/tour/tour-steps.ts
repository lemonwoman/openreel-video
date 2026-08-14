export interface TourStep {
  id: string;
  target: string | null;
  title: string;
  description: string;
  tips?: string[];
  position: "center" | "top" | "bottom" | "left" | "right";
}

export const TOUR_STEPS: TourStep[] = [
  {
    id: "welcome",
    target: null,
    title: "欢迎使用 Rosong Reel",
    description: "快速了解专业剪辑工作区",
    position: "center",
  },
  {
    id: "assets",
    target: "[data-tour='assets']",
    title: "素材面板",
    description: "这里是创作素材入口，可以导入媒体、生成 AI 内容、添加图形、贴纸和自定义 SVG。",
    tips: [
      "拖拽导入视频、音频和图片",
      "在 AI 生成页签创建图片和背景",
      "添加形状或导入自定义 SVG",
      "使用贴纸、背景和叠加元素",
    ],
    position: "right",
  },
  {
    id: "timeline",
    target: "[data-tour='timeline']",
    title: "时间线",
    description: "在这里编排和剪辑片段。拖拽可移动片段，拖动边缘可裁剪时长。",
    tips: ["按 S 分割片段", "按空格播放或暂停", "滚动缩放时间线"],
    position: "top",
  },
  {
    id: "preview",
    target: "[data-tour='preview']",
    title: "预览",
    description: "剪辑时可以实时查看画面效果。",
    tips: [
      "方向键可逐帧查看",
      "点击进度条可快速定位",
      "支持全屏预览",
    ],
    position: "left",
  },
  {
    id: "inspector",
    target: "[data-tour='inspector']",
    title: "检查器",
    description:
      "选中片段后可查看属性，并添加特效、调整颜色或设置动画。",
    tips: [
      "变换、特效和调色集中在这里",
      "常用属性可设置关键帧",
      "包含 AI 辅助工具",
    ],
    position: "left",
  },
  {
    id: "complete",
    target: null,
    title: "准备就绪",
    description: "可以开始剪辑了。需要快捷键时可按 ? 查看。",
    position: "center",
  },
];

export const ONBOARDING_KEY = "openreel-onboarding-complete";
