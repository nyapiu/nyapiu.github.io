function timeAgo(iso) {
  const ts = iso ? Date.parse(iso) : NaN;
  if (isNaN(ts)) return { text: "", cls: "noage" };
  const diff = Math.max(0, Date.now() - ts);
  const h = diff / 3600000;
  const cls = h < 2 ? "age0" : h < 48 ? "age1" : "age2";
  const ru = S.lang === "ru";
  const s = (n) => (n === 1 && !ru ? "" : "s");
  if (diff < 60000) return { text: ru ? "только что" : "just now", cls };
  if (diff < 3600000) {
    const n = Math.round(diff / 60000);
    return { text: ru ? `${n} мин. назад` : `${n} minute${s(n)} ago`, cls };
  }
  if (diff < 86400000) {
    const n = Math.round(h);
    return { text: ru ? `${n} ч. назад` : `${n} hour${s(n)} ago`, cls };
  }
  if (diff < 2592000000) {
    const n = Math.round(diff / 86400000);
    return { text: ru ? `${n} дн. назад` : `${n} day${s(n)} ago`, cls };
  }
  if (diff < 31536000000) {
    const n = Math.round(diff / 2592000000);
    return { text: ru ? `${n} мес. назад` : `${n} month${s(n)} ago`, cls };
  }
  const n = Math.round(diff / 31536000000);
  return { text: ru ? `${n} г. назад` : `${n} year${s(n)} ago`, cls };
}
