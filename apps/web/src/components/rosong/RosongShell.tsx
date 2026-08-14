import React from "react";
import {
  Clapperboard,
  Database,
  FolderKanban,
  Home,
  LayoutDashboard,
  LogOut,
  PenLine,
  PlusCircle,
  Settings,
  UserCircle,
} from "lucide-react";

interface RosongShellProps {
  children: React.ReactNode;
  projectId?: string;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
}

function projectHref(projectId: string | undefined, page: string): string {
  if (!projectId) return `/${page}`;
  return `/${page}?projectId=${encodeURIComponent(projectId)}`;
}

function workbenchHref(projectId: string | undefined): string {
  if (!projectId) return "/workbench.html";
  return `/workbench.html?projectId=${encodeURIComponent(projectId)}`;
}

function openReelHref(projectId: string | undefined): string {
  const query = projectId ? `?projectId=${encodeURIComponent(projectId)}` : "";
  return `/openreel/${query}`;
}

function getNavItems(projectId?: string): NavItem[] {
  return [
    { id: "home", label: "首页", href: "/", icon: Home },
    { id: "projects", label: "我的项目", href: "/projects.html", icon: FolderKanban },
    { id: "project-create", label: "新建项目", href: "/project-create.html", icon: PlusCircle },
    { id: "canvas", label: "无限画板", href: projectHref(projectId, "canvas.html"), icon: LayoutDashboard },
    { id: "script-split", label: "剧本拆分", href: projectHref(projectId, "script-split.html"), icon: PenLine },
    { id: "director", label: "导演台", href: projectHref(projectId, "director.html"), icon: Clapperboard },
    { id: "workbench", label: "工作台", href: workbenchHref(projectId), icon: Database },
    { id: "openreel", label: "\u526a\u8f91\u53f0", href: openReelHref(projectId), icon: Clapperboard },
  ];
}

export const RosongShell: React.FC<RosongShellProps> = ({ children, projectId }) => {
  const navItems = getNavItems(projectId);

  return (
    <div className="rosong-openreel-shell">
      <aside className="rosong-openreel-sidebar" aria-label="Rosong AIGC 导航">
        <a className="rosong-openreel-brand" href="/" aria-label="返回 Rosong 首页">
          <span className="rosong-openreel-brand-mark">R</span>
          <span>
            <strong>Rosong</strong>
            <small>AIGC 一站式解决方案</small>
          </span>
        </a>

        <nav className="rosong-openreel-nav" aria-label="项目流程">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.id === "openreel";
            return (
              <a
                key={item.id}
                className={`rosong-openreel-nav-link ${active ? "is-active" : ""}`}
                href={item.href}
                aria-current={active ? "page" : undefined}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="rosong-openreel-account" aria-label="当前账号">
          <div className="rosong-openreel-account-summary">
            <span className="rosong-openreel-account-avatar">A</span>
            <span>
              <strong>admin</strong>
              <small>管理员</small>
            </span>
          </div>
          <a href="/projects.html">
            <UserCircle size={14} aria-hidden="true" />
            账号中心
          </a>
          <a href="/settings-review.html">
            <Settings size={14} aria-hidden="true" />
            API 设置
          </a>
          <a href="/login.html">
            <LogOut size={14} aria-hidden="true" />
            退出
          </a>
        </div>
      </aside>

      <main className="rosong-openreel-main" id="openreelMain" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
};

export default RosongShell;
