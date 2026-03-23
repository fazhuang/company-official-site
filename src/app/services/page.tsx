import { Metadata } from "next";
import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "服务项目 | 公司官网",
  description: "为企业提供全方位的数字化解决方案",
};

const services = [
  {
    id: "software",
    title: "软件开发",
    shortDesc: "定制化企业软件解决方案",
    fullDesc: "我们提供全面的软件开发服务，包括Web应用、移动应用、企业级系统等定制化开发。",
    features: ["Web应用开发", "移动应用开发", "系统集成", "API开发", "技术咨询"],
    benefits: ["提升业务效率", "降低运营成本", "增强用户体验", "快速响应市场"],
  },
  {
    id: "cloud",
    title: "云服务",
    shortDesc: "安全可靠的云端解决方案",
    fullDesc: "提供专业的云服务解决方案，帮助企业实现云迁移、云架构设计和运维托管。",
    features: ["云迁移服务", "云架构设计", "运维托管", "容器化部署", "DevOps服务"],
    benefits: ["弹性扩展", "成本优化", "高可用性", "安全合规"],
  },
  {
    id: "data",
    title: "数据分析",
    shortDesc: "数据驱动的业务决策",
    fullDesc: "利用先进的数据分析技术，帮助企业从数据中获取洞察，支持业务决策。",
    features: ["数据可视化", "商业智能", "预测分析", "数据治理", "报表平台"],
    benefits: ["洞察市场趋势", "优化业务流程", "精准营销", "风险控制"],
  },
  {
    id: "consulting",
    title: "数字化咨询",
    shortDesc: "专业的数字化转型咨询",
    fullDesc: "提供专业的数字化转型咨询服务，帮助企业制定数字化战略和实施路径。",
    features: ["战略规划", "流程优化", "组织变革", "技术选型", "培训服务"],
    benefits: ["明确转型方向", "降低转型风险", "加速转型进程", "持续创新"],
  },
  {
    id: "ai",
    title: "AI 解决方案",
    shortDesc: "智能化业务升级",
    fullDesc: "运用人工智能技术，为企业提供智能化的业务升级解决方案。",
    features: ["机器学习", "自然语言处理", "智能客服", "图像识别", "智能推荐"],
    benefits: ["提升效率", "降低成本", "改善体验", "创新业务"],
  },
  {
    id: "security",
    title: "网络安全",
    shortDesc: "全方位安全防护",
    fullDesc: "提供全面的网络安全服务，保障企业信息资产安全。",
    features: ["安全评估", "渗透测试", "合规咨询", "安全培训", "应急响应"],
    benefits: ["风险识别", "合规达标", "数据保护", "业务连续性"],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              服务 <span style={{ color: "#0066ff" }}>项目</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              为企业提供全方位的数字化解决方案，助力企业实现数字化转型
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={service.id} id={service.id}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="inline-block px-4 py-2 bg-blue-100 text-[#0066ff] rounded-full text-sm font-medium mb-4">
                      0{index + 1}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-[#0066ff] font-medium mb-4">
                      {service.shortDesc}
                    </p>
                    <p className="text-gray-600 mb-8">
                      {service.fullDesc}
                    </p>
                    
                    <h3 className="font-bold text-gray-900 mb-4">服务内容</h3>
                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-gray-600">
                          <CheckCircle size={18} className="text-[#0066ff]" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <h3 className="font-bold text-gray-900 mb-4">客户收益</h3>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {service.benefits.map((benefit, i) => (
                        <span key={i} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm">
                          {benefit}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-[#0066ff] font-semibold hover:gap-3 transition-all"
                    >
                      咨询此服务 <ArrowRight size={18} />
                    </Link>
                  </div>
                  
                  <div className={`bg-gradient-to-br from-[#0066ff] to-blue-400 rounded-3xl p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="aspect-square bg-white/10 rounded-2xl flex items-center justify-center">
                      <span className="text-white/60 text-lg">{service.title}示意图</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            需要定制化服务方案？
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            我们的专家团队将为您提供免费的咨询服务
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-[#0066ff] text-white rounded-xl font-semibold text-lg hover:bg-[#0052cc] transition-all shadow-lg"
          >
            立即咨询 <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
