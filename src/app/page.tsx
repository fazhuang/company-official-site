import Link from "next/link";
import { ArrowRight, CheckCircle, Star, Users, TrendingUp, Award } from "lucide-react";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-blue-50 via-white to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-[#0066ff] text-sm font-medium mb-6">
                <Star size={16} />
                行业领先的数字化解决方案
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                让企业数字化
                <br />
                <span style={{ color: "#0066ff" }}>变得更简单</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg">
                我们致力于为企业提供最优质的数字化解决方案，帮助企业在数字化时代保持竞争优势。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0066ff] text-white rounded-xl font-semibold hover:bg-[#0052cc] transition-all shadow-lg hover:shadow-xl"
                >
                  立即咨询
                  <ArrowRight size={20} />
                </Link>
                <Link
                  href="/cases"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-[#0066ff] hover:text-[#0066ff] transition-all"
                >
                  查看案例
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-[#0066ff] to-blue-400 p-1">
                <div className="w-full h-full bg-white rounded-3xl flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl font-bold text-[#0066ff] mb-2">500+</div>
                    <div className="text-gray-600 text-lg">企业客户的选择</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="text-green-600" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">98%</div>
                  <div className="text-sm text-gray-500">客户满意度</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "500+", label: "企业客户" },
              { icon: Award, value: "50+", label: "荣誉奖项" },
              { icon: TrendingUp, value: "200%", label: "平均增长" },
              { icon: CheckCircle, value: "10+", label: "年经验" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-2xl mb-4">
                  <stat.icon className="text-[#0066ff]" size={28} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                关于 <span style={{ color: "#0066ff" }}>我们</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                我们是一家专注于企业数字化转型的科技公司，自成立以来，已帮助500+企业实现数字化升级。
              </p>
              <p className="text-lg text-gray-600 mb-8">
                我们的团队由行业资深专家组成，拥有丰富的技术经验和创新思维，致力于为客户创造最大价值。
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#0066ff] font-semibold hover:gap-3 transition-all"
              >
                了解更多 <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-4xl font-bold text-[#0066ff] mb-2">50+</div>
                <div className="text-gray-600">核心技术专利</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm mt-8">
                <div className="text-4xl font-bold text-[#0066ff] mb-2">20+</div>
                <div className="text-gray-600">行业解决方案</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-4xl font-bold text-[#0066ff] mb-2">100%</div>
                <div className="text-gray-600">项目交付率</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm mt-8">
                <div className="text-4xl font-bold text-[#0066ff] mb-2">24/7</div>
                <div className="text-gray-600">技术支持响应</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              我们的 <span style={{ color: "#0066ff" }}>服务</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              为企业提供全方位的数字化解决方案
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "软件开发",
                desc: "定制化企业软件解决方案",
                features: ["Web应用开发", "移动应用开发", "系统集成"],
              },
              {
                title: "云服务",
                desc: "安全可靠的云端解决方案",
                features: ["云迁移", "云架构设计", "运维托管"],
              },
              {
                title: "数据分析",
                desc: "数据驱动的业务决策",
                features: ["数据可视化", "商业智能", "预测分析"],
              },
              {
                title: "数字化咨询",
                desc: "专业的数字化转型咨询",
                features: ["战略规划", "流程优化", "组织变革"],
              },
              {
                title: "AI 解决方案",
                desc: "智能化业务升级",
                features: ["机器学习", "自然语言处理", "智能客服"],
              },
              {
                title: "网络安全",
                desc: "全方位安全防护",
                features: ["安全评估", "渗透测试", "合规咨询"],
              },
            ].map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-500">
                      <CheckCircle size={16} className="text-[#0066ff]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#0066ff] text-[#0066ff] rounded-xl font-semibold hover:bg-[#0066ff] hover:text-white transition-all"
            >
              查看全部服务 <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              成功 <span style={{ color: "#0066ff" }}>案例</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              来自各行业客户的真实案例展示
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "某知名电商平台",
                category: "电商",
                desc: "通过数字化转型实现业务增长300%",
              },
              {
                title: "大型金融机构",
                category: "金融",
                desc: "建立安全可靠的数据分析平台",
              },
              {
                title: "连锁零售企业",
                category: "零售",
                desc: "全渠道数字化解决方案",
              },
            ].map((caseItem, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-[#0066ff] to-blue-400 flex items-center justify-center">
                  <span className="text-white/80 text-lg font-medium">项目图片</span>
                </div>
                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-blue-100 text-[#0066ff] text-sm rounded-full mb-3">
                    {caseItem.category}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{caseItem.title}</h3>
                  <p className="text-gray-600">{caseItem.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/cases"
              className="inline-flex items-center gap-2 text-[#0066ff] font-semibold hover:gap-3 transition-all"
            >
              查看更多案例 <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-[#0066ff] to-blue-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            准备好开始您的数字化转型了吗？
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            立即联系我们，获取免费咨询和方案报价
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-white text-[#0066ff] rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg"
          >
            立即咨询 <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
