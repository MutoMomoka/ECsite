// src/pages/Home.tsx
import HeroBanner from '../components/HeroBanner'
import CategorySection from '../components/CategorySection'
import RankingSection from '../components/RankingSection'
import TrendSection from '../components/TrendSection'
import BrandLogos from '../components/BrandLogos'
import CouponBanner from '../components/CouponBanner'
import HomeSearchBar from '../components/HomeSearchBar'
import TopSlider from '../components/TopSlider'

export default function Home() {
  // ✅ 遷移ローディングは DelayedLayout が一括で担当するので
  // Home内の LoadingUI / usePageDelay は不要（＝二重表示の原因）
  return (
    <div className="space-y-12">
      <HomeSearchBar />
      <TopSlider />
      <HeroBanner />
      <CategorySection />
      <RankingSection />
      <TrendSection />
      <BrandLogos />
      <CouponBanner />
    </div>
  )
}
