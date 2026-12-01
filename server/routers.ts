import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies.js";
import { systemRouter } from "./_core/systemRouter.js";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc.js";
import { createContact, listContacts } from "./db.js";
import { notifyOwner } from "./_core/notification.js";
import { erpRouter } from "./erp/router.js";
import { resolveErpRole } from "./erp/index.js";

/** 문의폼 '수출바우처 상담' 값 — client/src/lib/voucherCampaign.ts 와 같다 */
export const EXPORT_VOUCHER_SOLUTION = "export-voucher";

const VOUCHER_SERVICE_LABELS = {
  "tiktok-onboarding": "틱톡샵 온보딩",
  "tiktok-operation": "틱톡샵 운영대행",
  "creator-marketing": "현지 크리에이터 마케팅",
} as const;

const voucherInput = z
  .object({
    program: z.string().max(200).optional(),
    programUnknown: z.boolean().optional(),
    budget: z.string().max(100).optional(),
    deadline: z.string().max(100).optional(),
    countries: z.string().max(200).optional(),
    services: z
      .array(
        z.enum(["tiktok-onboarding", "tiktok-operation", "creator-marketing"])
      )
      .max(3)
      .optional(),
  })
  .optional();

type VoucherInput = z.infer<typeof voucherInput>;

/**
 * 수출바우처 상세(모두 선택)를 문의 내용 앞머리에 붙인다.
 * contacts 테이블 스키마는 그대로 두고 기존 message 칸에 남겨 경영관리 문의함에서 바로 보이게 한다.
 */
export function formatVoucherDetails(v: VoucherInput): string {
  const program = v?.programUnknown ? "확인 필요" : v?.program?.trim() || "-";
  const services = v?.services?.length
    ? v.services.map(s => VOUCHER_SERVICE_LABELS[s]).join(", ")
    : "-";
  return [
    "[수출바우처 상담]",
    `사업명/발급기관: ${program}`,
    `잔여 예산: ${v?.budget?.trim() || "-"}`,
    `사용기한: ${v?.deadline?.trim() || "-"}`,
    `희망 국가: ${v?.countries?.trim() || "-"}`,
    `희망 서비스: ${services}`,
  ].join("\n");
}

export const appRouter = router({
  system: systemRouter,
  /** 경영관리 시스템 1차 오픈 (개발 사양서 §10.1) */
  erp: erpRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1).max(100),
          company: z.string().min(1).max(200),
          // 회신 수단. 새 폼에서는 필수지만, 배포 전환기의 구형 클라이언트가
          // 이 필드 없이 보내도 접수 자체는 받는다 — 문의를 잃지 않는 게 우선.
          contact: z.string().min(1).max(200).optional(),
          solution: z.string().optional(),
          message: z.string().optional(),
          // 수출바우처 상담일 때만 오는 선택 항목들
          voucher: voucherInput,
        })
      )
      .mutation(async ({ input }) => {
        const isVoucher =
          input.solution === EXPORT_VOUCHER_SOLUTION || input.voucher != null;
        const kind = isVoucher ? "수출바우처 상담 문의" : "파트너십 문의";
        const solution = isVoucher ? EXPORT_VOUCHER_SOLUTION : input.solution;
        const message = isVoucher
          ? `${formatVoucherDetails(input.voucher)}\n\n${input.message ?? "-"}`
          : input.message;

        const summary = `이름: ${input.name}\n회사: ${input.company}\n연락처: ${input.contact ?? "-"}\n솔루션: ${solution ?? "-"}\n내용: ${message ?? "-"}`;

        // 문의는 어떤 경우에도 잃지 않는다 — DB가 없어도 로그에는 남는다.
        console.log(`[Contact] 새 ${kind}:`, JSON.stringify(input));

        try {
          await createContact({
            name: input.name,
            company: input.company,
            contact: input.contact ?? null,
            solution: solution ?? null,
            message: message ?? null,
          });
        } catch (e) {
          // 저장 실패로 방문자에게 오류를 보여주지 않는다. 로그와 웹훅으로 남는다.
          console.error("[Contact] DB 저장 실패:", e);
        }

        const webhook = process.env.CONTACT_WEBHOOK_URL;
        if (webhook) {
          try {
            await fetch(webhook, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                text: `[디노스튜디오] 새 ${kind}\n${summary}`,
                ...input,
                inquiryType: isVoucher
                  ? EXPORT_VOUCHER_SOLUTION
                  : "partnership",
              }),
            });
          } catch (e) {
            console.warn("[Contact] 웹훅 전달 실패:", e);
          }
        }

        try {
          await notifyOwner({
            title: `[디노스튜디오] 새 ${kind}: ${input.company}`,
            content: summary,
          });
        } catch (e) {
          console.warn("[Notify] Failed to send notification:", e);
        }
        return { success: true };
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      // §13.1 — 역할은 이메일로 해석한다. 세션의 role 필드는 어댑터가 "user"로
      // 고정해 넣으므로 admin 비교만으로는 아무도 통과하지 못한다(죽은 조건).
      // 경영관리 시스템 접근 권한이 있는 구성원이면 문의 접수 내역을 볼 수 있다.
      const allowed =
        ctx.user.role === "admin" || resolveErpRole(ctx.user.email) !== null;
      if (!allowed) return [];
      return listContacts();
    }),
  }),
});

export type AppRouter = typeof appRouter;
