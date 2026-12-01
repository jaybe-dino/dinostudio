/**
 * 수출바우처 12월 캠페인 — 한국시간(KST) 경계와 "오늘 하루 보지 않기".
 */
import { describe, expect, it } from "vitest";
import {
  getVoucherPhase,
  isPopupHiddenToday,
  kstDateKey,
  shouldShowPopup,
} from "./voucherCampaign";

const at = (iso: string) => Date.parse(iso);

describe("캠페인 단계 (KST)", () => {
  it("2026-12-01 00:00 KST 직전은 상시", () => {
    expect(getVoucherPhase(at("2026-11-30T23:59:59.999+09:00"))).toBe(
      "evergreen"
    );
  });
  it("2026-12-01 00:00 KST 부터 12월", () => {
    expect(getVoucherPhase(at("2026-12-01T00:00:00+09:00"))).toBe("december");
    // UTC 로는 아직 11월 30일 15:00
    expect(getVoucherPhase(at("2026-11-30T15:00:00Z"))).toBe("december");
  });
  it("2026-12-31 23:59:59 KST 까지 12월", () => {
    expect(getVoucherPhase(at("2026-12-31T23:59:59.999+09:00"))).toBe(
      "december"
    );
  });
  it("2027-01-01 00:00 KST 부터 상시 — UTC 로는 아직 12월 31일이어도", () => {
    expect(getVoucherPhase(at("2027-01-01T00:00:00+09:00"))).toBe("evergreen");
    expect(getVoucherPhase(at("2026-12-31T15:00:00Z"))).toBe("evergreen");
  });
});

describe("KST 날짜 키", () => {
  it("KST 자정에 날짜가 넘어간다", () => {
    expect(kstDateKey(at("2026-12-10T23:59:59+09:00"))).toBe("2026-12-10");
    expect(kstDateKey(at("2026-12-11T00:00:00+09:00"))).toBe("2026-12-11");
    // 미국 시간대 방문자라도 KST 기준
    expect(kstDateKey(at("2026-12-10T10:00:00-05:00"))).toBe("2026-12-11");
  });
});

describe("진입 팝업 노출", () => {
  const dec10 = at("2026-12-10T14:00:00+09:00");

  it("12월이고 숨김 기록이 없으면 띄운다", () => {
    expect(shouldShowPopup(dec10, null)).toBe(true);
  });
  it("오늘 하루 보지 않기를 고르면 같은 KST 날짜 동안 숨긴다", () => {
    expect(isPopupHiddenToday("2026-12-10", dec10)).toBe(true);
    expect(shouldShowPopup(at("2026-12-10T23:59:00+09:00"), "2026-12-10")).toBe(
      false
    );
  });
  it("다음 날(KST 자정 이후)에는 다시 띄운다", () => {
    expect(shouldShowPopup(at("2026-12-11T00:00:00+09:00"), "2026-12-10")).toBe(
      true
    );
  });
  it("2027-01-01 00:00 KST 이후에는 띄우지 않는다", () => {
    expect(shouldShowPopup(at("2027-01-01T00:00:00+09:00"), null)).toBe(false);
  });
  it("캠페인 전에는 띄우지 않는다", () => {
    expect(shouldShowPopup(at("2026-11-30T12:00:00+09:00"), null)).toBe(false);
  });
});
