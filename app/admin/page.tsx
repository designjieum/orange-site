import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/AdminApp";
import { adminPage } from "@/lib/content";

/* 관리자: Cloudflare Access 로그인 뒤에만 열린다 (functions/_middleware.ts 가 한 번 더 확인) */
export const metadata: Metadata = {
  title: adminPage.meta.title,
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminPage() {
  return <AdminApp />;
}
