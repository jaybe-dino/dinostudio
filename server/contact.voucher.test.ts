/**
 * 수출바우처 상담 문의 — 기존 접수 경로(로그·DB·웹훅·알림) 그대로, 수출바우처임을 식별 가능하게.
 * 실제 발송 없이 fetch 를 가로채 확인한다.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { appRouter, formatVoucherDetails } from "./routers.js";

function caller() {
  return appRouter.createCaller({
    req: { ip: null, headers: {} } as never,
    res: {} as never,
    user: null,
  });
}

const base = {
  name: "테스트",
  company: "테스트회사",
  contact: "test@example.com",
  message: "상담 희망",
};

describe("수출바우처 상담 문의", () => {
  const originalUrl = process.env.DATABASE_URL;
  const originalWebhook = process.env.CONTACT_WEBHOOK_URL;

  beforeEach(() => {
    delete process.env.DATABASE_URL;
    delete process.env.CONTACT_WEBHOOK_URL;
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalUrl) process.env.DATABASE_URL = originalUrl;
    if (originalWebhook) process.env.CONTACT_WEBHOOK_URL = originalWebhook;
  });

  it("선택 항목을 모두 비워도 접수된다", async () => {
    await expect(
      caller().contact.submit({ ...base, solution: "export-voucher" })
    ).resolves.toEqual({ success: true });
  });

  it("로그에 수출바우처 문의로 남는다", async () => {
    await caller().contact.submit({
      ...base,
      solution: "export-voucher",
      voucher: { budget: "2,000만원" },
    });
    const calls = (console.log as unknown as { mock: { calls: unknown[][] } })
      .mock.calls;
    expect(calls.some(c => String(c[0]).includes("수출바우처 상담 문의"))).toBe(
      true
    );
  });

  it("웹훅 본문에 수출바우처 구분과 상세가 들어간다", async () => {
    process.env.CONTACT_WEBHOOK_URL = "https://example.com/hook";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response("ok"));
    await caller().contact.submit({
      ...base,
      solution: "export-voucher",
      voucher: {
        programUnknown: true,
        budget: "2,000만원",
        deadline: "2026-12-31",
        countries: "미국",
        services: ["tiktok-onboarding", "creator-marketing"],
      },
    });
    const body = JSON.parse(
      String((fetchSpy.mock.calls[0][1] as RequestInit).body)
    );
    expect(body.inquiryType).toBe("export-voucher");
    expect(body.text).toContain("수출바우처 상담 문의");
    expect(body.text).toContain("사업명/발급기관: 확인 필요");
    expect(body.text).toContain(
      "희망 서비스: 틱톡샵 온보딩, 현지 크리에이터 마케팅"
    );
  });

  it("일반 문의는 기존처럼 파트너십 문의로 남는다", async () => {
    process.env.CONTACT_WEBHOOK_URL = "https://example.com/hook";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response("ok"));
    await caller().contact.submit({ ...base, solution: "ip" });
    const body = JSON.parse(
      String((fetchSpy.mock.calls[0][1] as RequestInit).body)
    );
    expect(body.inquiryType).toBe("partnership");
    expect(body.text).toContain("새 파트너십 문의");
    expect(body.text).not.toContain("수출바우처");
  });

  it("알 수 없는 서비스 값은 거부한다", async () => {
    await expect(
      caller().contact.submit({
        ...base,
        solution: "export-voucher",
        // @ts-expect-error 잘못된 값 검증
        voucher: { services: ["unknown"] },
      })
    ).rejects.toThrow();
  });

  it("상세 서식", () => {
    expect(formatVoucherDetails({ program: "  A사업 / B기관 " })).toBe(
      [
        "[수출바우처 상담]",
        "사업명/발급기관: A사업 / B기관",
        "잔여 예산: -",
        "사용기한: -",
        "희망 국가: -",
        "희망 서비스: -",
      ].join("\n")
    );
  });
});
