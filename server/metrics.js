// server/metrics.js

// =====================
// route を正規化（ID違いを同一ページ扱いにする）
// =====================
function normalizeRoute(route) {
  if (!route) return "";
  return route
    .replace(/\/product\/\d+(\?.*)?$/, "/product/:id")
    .replace(/\/category\/[^/?]+(\?.*)?$/, "/category/:id")
    .replace(/\/brand\/[^/?]+(\?.*)?$/, "/brand/:id");
}

// =====================
// route をページ種別に分類
// =====================
function pageType(route) {
  const r = route || "";
  if (r === "/" || r.startsWith("/?")) return "home";
  if (r.startsWith("/products")) return "products";
  if (r.startsWith("/ranking")) return "ranking";
  if (r.startsWith("/trend")) return "trend";
  if (r.startsWith("/product/")) return "product";
  if (r.startsWith("/cart")) return "cart";
  if (r.startsWith("/coupon")) return "coupon";
  if (r.startsWith("/checkout")) return "checkout";
  if (r.startsWith("/complete")) return "complete";
  if (r.startsWith("/survey")) return "survey";
  return "other";
}

// =====================
// events → 指標 変換メイン関数
// =====================
export function computeMetricsFromEvents(eventsRaw) {
  const events = [...(eventsRaw ?? [])].sort(
    (a, b) => (a.ts ?? 0) - (b.ts ?? 0)
  );

  // ---------- route 系 ----------
  const routes = events
    .filter((e) => e.type === "route" && e.route)
    .map((e) => String(e.route));

  const normRoutes = routes.map(normalizeRoute);

  const routeCount = routes.length;
  const uniqueRoutes = new Set(normRoutes.filter(Boolean)).size;
  const productViews = routes.filter((r) => r.startsWith("/product/")).length;

  // ---------- 迷い：再訪 ----------
  let revisitCount = 0;
  const seen = new Set();
  for (const r of normRoutes) {
    if (!r) continue;
    if (seen.has(r)) revisitCount += 1;
    else seen.add(r);
  }

  // ---------- 迷い：往復 A→B→A ----------
  let bounceCount = 0;
  for (let i = 0; i + 2 < normRoutes.length; i++) {
    const a = normRoutes[i];
    const b = normRoutes[i + 1];
    const c = normRoutes[i + 2];
    if (a && b && c && a === c && a !== b) bounceCount += 1;
  }

  // ---------- 迷い：一覧へ戻る ----------
  const isListLike = (r) =>
    r.startsWith("/products") ||
    r.startsWith("/ranking") ||
    r.startsWith("/trend") ||
    r.startsWith("/category");

  let backtrackCount = 0;
  for (let i = 0; i + 1 < routes.length; i++) {
    if (routes[i].startsWith("/product/") && isListLike(routes[i + 1])) {
      backtrackCount += 1;
    }
  }

  const hesitationScore = revisitCount + bounceCount + backtrackCount;

  // ---------- 離脱 / 成果 ----------
  const hasPurchase = events.some((e) => e.type === "purchase_complete");
  const hasSessionEnd = events.some((e) => e.type === "session_end");
  const outcome = hasPurchase ? "purchase" : hasSessionEnd ? "leave" : "unknown";

  const lastRoute =
    routes[routes.length - 1] ??
    events.map((e) => e.route).filter(Boolean).slice(-1)[0] ??
    "";

  const dropoutPageType = pageType(lastRoute);

  // ---------- 購入数量 ----------
  let purchaseQty = 0;
  for (const e of events) {
    if (e.type !== "purchase_complete") continue;
    try {
      const meta = e.meta ? JSON.parse(e.meta) : {};
      const q = Number(meta.quantity ?? 0);
      if (Number.isFinite(q)) purchaseQty += q;
    } catch {}
  }

  // ---------- 直線性 ----------
  const SHORTEST_PATH_LEN = 6; // home→products→product→cart→checkout→complete
  const safeRouteCount = routeCount > 0 ? routeCount : 1;

  const pathEfficiency = Math.min(
    1,
    SHORTEST_PATH_LEN / safeRouteCount
  );

  const revisitRate = revisitCount / safeRouteCount;
  const backtrackRate = backtrackCount / safeRouteCount;

  const isLinearPurchase =
    hasPurchase &&
    revisitCount <= 1 &&
    backtrackCount <= 1 &&
    routeCount <= SHORTEST_PATH_LEN + 2;

  // ---------- 出力 ----------
  return {
    // 探索
    route_count: routeCount,
    unique_routes: uniqueRoutes,
    product_views: productViews,

    // 迷い
    revisit_count: revisitCount,
    bounce_count: bounceCount,
    backtrack_count: backtrackCount,
    hesitation_score: hesitationScore,

    // 直線性
    path_efficiency: Number(pathEfficiency.toFixed(3)),
    revisit_rate: Number(revisitRate.toFixed(3)),
    backtrack_rate: Number(backtrackRate.toFixed(3)),
    is_linear_purchase: isLinearPurchase ? 1 : 0,

    // 結果
    outcome,
    dropout_page_type: dropoutPageType,

    // 購入
    purchase_qty: purchaseQty,
  };
}
