/**
 * 수출바우처 12월 캠페인 — 노출 기간과 "오늘 하루 보지 않기"를 한국시간(KST) 기준으로 판정한다.
 *
 * - 12월 캠페인: 2026-12-01 00:00 KST ≤ now < 2027-01-01 00:00 KST
 *   → 12월 띠배너·12월 섹션 제목·진입 팝업
 * - 그 외(캠페인 전/후): 상시 문구, 팝업 없음
 *
 * 방문자 PC의 시간대와 상관없이 같은 결과가 나오도록 epoch(ms)만 비교한다.
 * 실제 수주 가능 일정에 따라 먼저 내려야 하면 DECEMBER_END 를 앞당긴다.
 */

export const DECEMBER_START = Date.parse("2026-12-01T00:00:00+09:00");
export const DECEMBER_END = Date.parse("2027-01-01T00:00:00+09:00");

export type VoucherPhase = "december" | "evergreen";

export function getVoucherPhase(nowMs: number): VoucherPhase {
  return nowMs >= DECEMBER_START && nowMs < DECEMBER_END
    ? "december"
    : "evergreen";
}

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** KST 달력 날짜 "YYYY-MM-DD" — 하루 보지 않기는 이 값이 바뀌면(KST 자정) 풀린다. */
export function kstDateKey(nowMs: number): string {
  return new Date(nowMs + KST_OFFSET_MS).toISOString().slice(0, 10);
}

export const POPUP_HIDE_KEY = "dino_voucher_popup_hide_date";

/** 저장된 날짜가 오늘(KST)과 같으면 숨김 상태 */
export function isPopupHiddenToday(
  storedDate: string | null,
  nowMs: number
): boolean {
  return storedDate !== null && storedDate === kstDateKey(nowMs);
}

export function shouldShowPopup(
  nowMs: number,
  storedDate: string | null
): boolean {
  return (
    getVoucherPhase(nowMs) === "december" &&
    !isPopupHiddenToday(storedDate, nowMs)
  );
}

/**
 * 테스트용 시각 주입 — 개발 서버에서만 `?voucherNow=2027-01-01T00:00:00+09:00` 처럼
 * URL로 현재 시각을 바꿔 날짜 경계를 확인한다. 프로덕션 빌드에서는 무시된다.
 */
export function getCampaignNow(): number {
  if (import.meta.env?.DEV && typeof window !== "undefined") {
    const override = new URLSearchParams(window.location.search).get(
      "voucherNow"
    );
    if (override) {
      const parsed = Date.parse(override);
      if (!Number.isNaN(parsed)) return parsed;
    }
  }
  return Date.now();
}

export function readPopupHideDate(): string | null {
  try {
    return window.localStorage.getItem(POPUP_HIDE_KEY);
  } catch {
    return null;
  }
}

export function writePopupHideDate(nowMs: number): void {
  try {
    window.localStorage.setItem(POPUP_HIDE_KEY, kstDateKey(nowMs));
  } catch {
    // 저장이 막힌 브라우저(사생활 보호 모드 등)에서는 이번 방문에만 닫힌다.
  }
}

// ── 문의폼 연결 ────────────────────────────────────────────────────

/** 문의폼 select 의 수출바우처 값 — 서버·경영관리 문의함과 같은 값을 쓴다 */
export const EXPORT_VOUCHER_SOLUTION = "export-voucher";

export const VOUCHER_INQUIRY_EVENT = "dino:voucher-inquiry";

let pendingVoucherPreset = false;

/** ContactSection 이 lazy 로 늦게 마운트돼도 프리셋을 놓치지 않도록 한 번 꺼내 쓴다 */
export function consumePendingVoucherPreset(): boolean {
  const pending = pendingVoucherPreset;
  pendingVoucherPreset = false;
  return pending;
}

/**
 * 모든 수출바우처 CTA 공통 동작: #contact 로 이동하고 '수출바우처 상담'을 자동 선택한다.
 * QR 이나 외부 링크로 대체하지 않는다 — 사이트 문의폼이 유일한 접수 경로.
 */
export function openVoucherInquiry(): void {
  pendingVoucherPreset = true;
  window.dispatchEvent(new CustomEvent(VOUCHER_INQUIRY_EVENT));

  let tries = 0;
  const go = () => {
    const el = document.getElementById("contact");
    // 팝업에서 눌렀으면 팝업의 스크롤 잠금(data-scroll-locked)이 풀린 뒤에 이동한다
    const locked = document.body.hasAttribute("data-scroll-locked");
    if (el && !locked) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    // 문의 섹션이 아직 lazy 로딩 중이면 잠시 기다린다
    if (tries++ < 40) window.setTimeout(go, 100);
  };
  go();
}
