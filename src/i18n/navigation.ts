import { createNavigation } from "next-intl/navigation";

import { routing } from "./routing";

/**
 * Link / usePathname / useRouter / redirect ที่รู้จัก locale
 * ใช้แทน next/link และ next/navigation ในทุกที่ — href เขียนแบบไม่มี locale (เช่น "/")
 */
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
