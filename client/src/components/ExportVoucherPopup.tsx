import { useEffect, useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { t } from "@/lib/i18n";
import {
  getCampaignNow,
  getVoucherPhase,
  openVoucherInquiry,
  readPopupHideDate,
  shouldShowPopup,
  writePopupHideDate,
} from "@/lib/voucherCampaign";

/**
 * 12월(KST) 진입 팝업. 2027-01-01 00:00 KST 이후에는 열리지 않는다.
 * Radix Dialog 가 포커스 가두기·ESC·배경 클릭 닫기·스크롤 잠금·포커스 복귀를 맡는다.
 */
export default function ExportVoucherPopup() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [hideToday, setHideToday] = useState(false);
  const goingToInquiry = useRef(false);

  useEffect(() => {
    if (!shouldShowPopup(getCampaignNow(), readPopupHideDate())) return;
    // 첫 화면이 그려진 뒤 띄운다
    const timer = window.setTimeout(() => {
      // 지연 사이에 캠페인이 끝났으면 띄우지 않는다
      if (getVoucherPhase(getCampaignNow()) === "december") setOpen(true);
    }, 700);
    return () => window.clearTimeout(timer);
  }, []);

  const handleOpenChange = (next: boolean) => {
    if (!next && hideToday) writePopupHideDate(getCampaignNow());
    setOpen(next);
  };

  const handleCta = () => {
    goingToInquiry.current = true;
    handleOpenChange(false);
    openVoucherInquiry();
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          data-testid="voucher-popup"
          onCloseAutoFocus={e => {
            // CTA 로 닫을 때는 문의폼이 포커스를 가져가므로 원래 위치로 돌려보내지 않는다
            if (goingToInquiry.current) {
              e.preventDefault();
              goingToInquiry.current = false;
            }
          }}
          className="fixed left-1/2 top-1/2 z-[101] -translate-x-1/2 -translate-y-1/2 w-[calc(100%-32px)] max-w-[440px] max-h-[calc(100dvh-32px)] overflow-y-auto overscroll-contain rounded-2xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
          style={{
            background: "linear-gradient(180deg, #15152e 0%, #0e0e22 100%)",
            border: "1px solid rgba(124,58,237,0.35)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
          }}
        >
          <div className="px-6 pt-7 pb-6 sm:px-8">
            <div
              className="text-sm font-black text-white mb-5 tracking-tight"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              aria-hidden="true"
            >
              DINO STUDIO
            </div>

            <div
              className="inline-flex px-3 py-1.5 mb-4 text-xs font-bold rounded-full"
              style={{
                background: "rgba(124,58,237,0.2)",
                color: "var(--voucher-lime)",
              }}
            >
              {t("voucher", "popupBadge", lang)}
            </div>

            <DialogPrimitive.Title
              className="font-black text-3xl sm:text-4xl text-white mb-4"
              style={{
                fontFamily: "'Space Grotesk', 'Pretendard', sans-serif",
                letterSpacing: "-0.04em",
                lineHeight: "1.2",
                wordBreak: "keep-all",
              }}
            >
              {t("voucher", "popupTitle1", lang)}
              <br />
              {t("voucher", "popupTitle2", lang)}
              <br />
              <span style={{ color: "var(--voucher-lime)" }}>
                {t("voucher", "popupTitle3", lang)}
              </span>
            </DialogPrimitive.Title>

            <DialogPrimitive.Description
              className="text-base sm:text-lg text-white/80 leading-snug mb-5"
              style={{ wordBreak: "keep-all" }}
            >
              {t("voucher", "popupDesc1", lang)}
              <br />
              {t("voucher", "popupDesc2", lang)}
            </DialogPrimitive.Description>

            <p
              className="text-sm text-white/75 leading-relaxed rounded-lg px-4 py-3 mb-6"
              style={{
                background: "rgba(124,58,237,0.14)",
                wordBreak: "keep-all",
              }}
            >
              {t("voucher", "popupSub", lang)}
            </p>

            <button
              type="button"
              onClick={handleCta}
              data-cta="voucher-popup"
              className="btn-voucher w-full flex items-center justify-between gap-4 px-5 py-4 text-base"
            >
              {t("voucher", "popupCta", lang)}
              <ArrowRight size={18} aria-hidden="true" />
            </button>

            <p
              className="text-xs text-white/50 leading-relaxed mt-4"
              style={{ wordBreak: "keep-all" }}
            >
              {t("voucher", "popupFoot1", lang)}
              <br />
              {t("voucher", "popupFoot2", lang)}
            </p>
          </div>

          <div
            className="flex items-center justify-between gap-3 px-6 py-4 sm:px-8"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            <label className="flex items-center gap-2 text-sm text-white/60 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={hideToday}
                onChange={e => setHideToday(e.target.checked)}
                className="voucher-focus w-4 h-4 accent-[#dcfb7a]"
              />
              {t("voucher", "popupHideToday", lang)}
            </label>
            <DialogPrimitive.Close className="voucher-focus text-sm text-white/70 hover:text-white px-2 py-1 rounded">
              {t("voucher", "popupClose", lang)}
            </DialogPrimitive.Close>
          </div>

          {/* 시각적으로는 오른쪽 위, 탭 순서는 마지막 — 열리면 CTA 에 먼저 포커스가 간다 */}
          <DialogPrimitive.Close
            aria-label={t("voucher", "popupCloseAria", lang)}
            className="voucher-focus absolute right-4 top-4 p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10"
          >
            <X size={20} aria-hidden="true" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
