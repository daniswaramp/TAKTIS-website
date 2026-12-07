import logoTitle from '../../assets/logos/Logo+Title.svg';
import logoTagline from '../../assets/logos/Logo+Title+Tagline.svg';
import glyph from '../../assets/taktis-glyph-background.svg';
import mod01 from '../../assets/iso/01_warehouse_stock.svg';
import mod02 from '../../assets/iso/02_production_tracking.svg';
import mod03 from '../../assets/iso/03_web_api_taktis_core.svg';
import mod04 from '../../assets/iso/04_sales_orders.svg';
import mod05 from '../../assets/iso/05_content_automation.svg';
import mod06 from '../../assets/iso/06_crm_database.svg';
import mod07 from '../../assets/iso/07_ai_chatbot_service.svg';
import extMarket from '../../assets/iso/how_it_works_sync.svg';
import extAnalytics from '../../assets/iso/taktis_system_flow.svg';
import extOutreach from '../../assets/iso/contact_dispatch.svg';
import extLearning from '../../assets/iso/approach_delivery_path.svg';
import extTracking from '../../assets/iso/items/shared_record_hub.svg';
import heroHome from '../../assets/iso-hero-home.svg';
import mascot from '../../assets/taktis-mascot.webp';
import mascotChart from '../../assets/taktis-mascot-chart.webp';

export const assets = {
  mascot,
  mascotChart,
  logoTitle,
  logoTagline,
  glyph,
  heroHome,
  modules: {
    '01': mod01, '02': mod02, '03': mod03, '04': mod04, '05': mod05, '06': mod06, '07': mod07,
    // Extension modules reuse existing artwork until dedicated icons are drawn.
    '08': extMarket, '09': extAnalytics, '10': mod04, '11': extOutreach, '12': extLearning, '13': extTracking,
  },
} as const;
