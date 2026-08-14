import { useEffect } from "react";

const EXACT_LABELS: Record<string, string> = {
  "Open Reel Video": "Rosong Reel",
  OpenReel: "Rosong Reel",
  "From idea to export.": "从素材到成片。",
  "In your browser.": "浏览器内专业剪辑。",
  "Pick a format and start creating. You can change this anytime.": "选择画幅开始，后续可随时调整。",
  Vertical: "竖屏",
  Horizontal: "横屏",
  Square: "方形",
  "TikTok, Reels, Shorts": "抖音、视频号、小红书短视频",
  "YouTube, Vimeo, Web": "B 站、YouTube、官网视频",
  "Instagram, Facebook": "朋友圈、信息流、电商封面",
  "Start creating": "开始创作",
  "Browse templates": "浏览模板",
  "Recent projects": "最近项目",
  "Recent Projects": "最近项目",
  "Open editor": "进入剪辑器",
  "Skip on startup": "启动时跳过欢迎页",
  "Press": "按",
  "to skip": "跳过",
  Back: "返回",
  Templates: "模板",
  "Project Templates": "项目模板",
  Media: "媒体",
  Stock: "素材库",
  Text: "文本",
  Graphics: "图形",
  Effects: "特效",
  Transitions: "转场",
  "AI Generate": "AI 生成",
  Recipes: "配方",
  "Import Media": "导入素材",
  Import: "导入",
  "Search media": "搜索素材",
  "Add to Timeline": "添加到时间线",
  Delete: "删除",
  "Create with KieAI": "用 KieAI 生成",
  Inspector: "检查器",
  "No selection": "未选择内容",
  "Select a clip to view its properties": "选择一个片段后查看属性",
  Transform: "变换",
  Crop: "裁剪",
  Color: "颜色",
  Style: "样式",
  Audio: "音频",
  Speed: "速度",
  Animate: "动画",
  "AI QUICK ACTIONS": "AI 快捷操作",
  "Remove background": "移除背景",
  "Enhance speech": "增强人声",
  "Auto-color": "自动调色",
  Opacity: "不透明度",
  Intensity: "强度",
  Position: "位置",
  Scale: "缩放",
  Rotation: "旋转",
  "Color Grading": "色彩校正",
  "Video Effects": "视频特效",
  "Background Removal": "背景移除",
  "Chroma Key (Green Screen)": "色度键（绿幕）",
  "Motion Tracking": "运动跟踪",
  "Text Properties": "文字属性",
  "Shape Properties": "形状属性",
  "SVG Properties": "SVG 属性",
  Keyframes: "关键帧",
  "Beat Sync": "节拍同步",
  Masking: "蒙版",
  "Nested Sequences": "嵌套序列",
  "Adjustment Layers": "调整图层",
  "Text Animation": "文字动画",
  "Text Behind Subject": "主体后文字",
  "Source handoff": "素材交接",
  "Media Library": "媒体库",
  Tools: "工具",
  Preview: "预览",
  Timeline: "时间线",
  "Video Track": "视频轨道",
  "Audio Track": "音频轨道",
  "Image Track": "图片轨道",
  "Text Track": "文本轨道",
  "Graphics Track": "图形轨道",
  "Export Video": "导出视频",
  Presets: "预设",
  Custom: "自定义",
  "For Your Video": "适合当前视频",
  "MP4 Standard": "标准 MP4",
  "1080p High Quality": "1080p 高质量",
  "1080p 60fps": "1080p 60 帧",
  "Audio Only (WAV)": "仅音频 WAV",
  Export: "导出",
  "Custom export...": "自定义导出...",
  "Custom export…": "自定义导出...",
  "Full settings with AI upscaling": "完整参数与 AI 超分设置",
  "Best match": "推荐",
  "Action history": "操作历史",
  "Keyframe editor": "关键帧编辑器",
  "Audio mixer": "音频混音器",
  "Project JSON / Comments": "项目 JSON / 备注",
  "Settings & API keys": "设置与 API 密钥",
  "Screen recorder": "屏幕录制",
  "Editor tour": "编辑器导览",
  "Animation & effects tour": "动画与特效导览",
  "Help & shortcuts (press ?)": "帮助与快捷键（按 ?）",
  "Project JSON": "项目 JSON",
  "Search tools, effects, or ask AI... (⌘K)": "搜索工具、特效或询问 AI... (⌘K)",
  "Search tools, effects, or ask AI… (⌘K)": "搜索工具、特效或询问 AI... (⌘K)",
  "Undo (⌘Z)": "撤销 (⌘Z)",
  "Redo (⇧⌘Z)": "重做 (⇧⌘Z)",
  "Saved!": "已保存",
  Saved: "已保存",
  "Complete!": "完成",
  Complete: "完成",
  "Loading editor...": "正在加载剪辑器...",
  "Initializing editor...": "正在初始化剪辑器...",
  "Click to select": "点击选择",
  "Click to Apply": "点击应用",
  "Filter Applied": "已应用滤镜",
  "Effects Cleared": "已清除特效",
  "Filter Presets": "滤镜预设",
  "One-click color grades": "一键套用调色",
  "Remove All Effects": "移除全部特效",
  "Multi-Camera Editing": "多机位剪辑",
  "Sync and switch between camera angles": "同步并切换多个机位角度",
  "Camera Groups": "机位组",
  "Create New Group": "新建机位组",
  "Sync Audio": "同步音频",
  "Select 2+ video clips to create a multi-camera group": "选择 2 个以上视频片段来创建多机位组",
  "Import video clips to use multi-camera editing": "导入视频片段后可使用多机位剪辑",
  "Switch angles during playback to create cuts": "播放时切换机位即可生成切点",
  Scenes: "场景",
  "Customize Template": "自定义模板",
  "Use Template": "使用模板",
  "Applying...": "正在应用...",
  "Desktop Only": "仅支持桌面端",
  "Learn More": "了解更多",
  "AI Ready": "AI 已就绪",
  "Export MP4": "导出 MP4",
  "Apply Recommended Cleanup": "应用推荐清理",
  "Auto-Color": "自动调色",
  "Favorite Models": "收藏模型",
  Favorites: "收藏",
  "Enhanced — edit below then Generate": "已增强：请在下方编辑后生成",
  "Applying effect": "正在应用特效",
  "Loading templates...": "正在加载模板...",
  "Search templates...": "搜索模板...",
  "No templates found": "未找到模板",
  "Skip Tour": "跳过导览",
  Next: "下一步",
  "Get Started": "开始使用",
  "Subtitle Selected - Edit in Inspector": "已选中字幕，请在检查器编辑",
  "No tracks yet": "暂无轨道",
  "Add track": "添加轨道",
  "Track Layers": "轨道层级",
  "Move up": "上移",
  "Move down": "下移",
  "Large tracks": "大轨道",
  "Compact tracks": "紧凑轨道",
  "Zoom out": "缩小时间线",
  "Zoom in": "放大时间线",
  "Restore layout": "恢复布局",
  "Maximize timeline (more room)": "最大化时间线",
  "Preview Zoom": "预览缩放",
  "Exit Full Screen": "退出全屏",
  "Full Screen": "全屏",
  "Restore Size": "恢复大小",
  "Maximize Preview": "最大化预览",
  Mute: "静音",
  Unmute: "取消静音",
  Pause: "暂停",
  Play: "播放",
  "Skip back 5s": "后退 5 秒",
  "Skip forward 5s": "前进 5 秒",
  "Cancel": "取消",
  "Start Export": "开始导出",
  "Get accurate estimate": "获取精确估算",
  "Testing...": "测试中...",
  "Hardware accelerated": "硬件加速",
};

const PREFIX_LABELS: Array<[string, string]> = [
  ["Auto saved:", "已自动保存："],
  ["Exporting…", "正在导出…"],
  ["Exporting...", "正在导出..."],
  ["Est. ", "预计 "],
  ["Est. time:", "预计耗时："],
  ["Max ", "最长 "],
  ["Theme: ", "主题："],
  ["Rendering with ", "正在使用 "],
  ["Advanced Options ", "高级选项 "],
  ["Create Group ", "创建机位组 "],
];

function translate(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return value;

  const exact = EXACT_LABELS[trimmed];
  if (exact) {
    const leading = value.match(/^\s*/)?.[0] ?? "";
    const trailing = value.match(/\s*$/)?.[0] ?? "";
    return `${leading}${exact}${trailing}`;
  }

  for (const [source, target] of PREFIX_LABELS) {
    if (trimmed.startsWith(source)) {
      return value.replace(source, target);
    }
  }

  return value;
}

function translateElement(element: Element): void {
  for (const attr of ["title", "aria-label", "placeholder", "data-tip"]) {
    const current = element.getAttribute(attr);
    if (!current) continue;
    const next = translate(current);
    if (next !== current) {
      element.setAttribute(attr, next);
    }
  }
}

function translateTree(root: ParentNode): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let current = walker.nextNode();

  while (current) {
    if (current.nodeType === Node.TEXT_NODE && current.textContent) {
      const next = translate(current.textContent);
      if (next !== current.textContent) {
        current.textContent = next;
      }
    } else if (current.nodeType === Node.ELEMENT_NODE) {
      translateElement(current as Element);
    }
    current = walker.nextNode();
  }
}

export function useChineseUiLabels(): void {
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;

    translateTree(root);

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === "childList") {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              translateTree(node as Element);
            } else if (node.nodeType === Node.TEXT_NODE && node.textContent) {
              node.textContent = translate(node.textContent);
            }
          });
        }
        if (mutation.type === "attributes" && mutation.target.nodeType === Node.ELEMENT_NODE) {
          translateElement(mutation.target as Element);
        }
      }
    });

    observer.observe(root, {
      attributes: true,
      attributeFilter: ["title", "aria-label", "placeholder", "data-tip"],
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);
}
