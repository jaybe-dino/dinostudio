import { useEffect, useState } from "react";
import {
  getCampaignNow,
  getVoucherPhase,
  type VoucherPhase,
} from "@/lib/voucherCampaign";

/**
 * 현재 캠페인 단계(12월/상시). 탭을 띄워 둔 채 2027-01-01 00:00 KST 를 넘겨도
 * 1분 안에 상시 문구로 바뀌도록 주기적으로 다시 판정한다.
 */
export function useVoucherPhase(): VoucherPhase {
  const [phase, setPhase] = useState<VoucherPhase>(() =>
    getVoucherPhase(getCampaignNow())
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhase(getVoucherPhase(getCampaignNow()));
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return phase;
}
