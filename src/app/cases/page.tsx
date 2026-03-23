"use client";

import { useState } from "react";
import { Metadata } from "next";
import { Filter, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "成功案例 | 公司官网",
  description: "查看我们的成功案例，了解我们如何帮助企业实现数字化转型",
};

const categories = ["全部", "电商", "金融", "零售", "制造", "教育"];

const cases = [
  {
    id: 1,
    title: "某知名电商平台数字化转型",
    category: "电商",
    client: "某知名电商平台",
    challenge: "传统业务模式增长乏力,需要数字化转型提升竞争力",
    solution: "构建全渠道数字化平台,实现线上线下融合",
    result: "业务增长300%,用户满意度提升50%",
    year: "2023",
  },
  {
    id: 2,
    title: "大型金融机构数据分析平台",
    category: "金融",
    client: "某大型金融机构",
    challenge: "数据分散,无法有效支持业务决策",
    solution: "建立统一的数据分析平台,实现数据可视化",
    result: "决策效率提升60%,运营成本降低30%",
    year: "2023",
  },
  {
    id: 3,
    title: "连锁零售企业全渠道解决方案",
    category: "零售",
    client: "某连锁零售企业",
    challenge: "线上线下渠道割裂,用户体验不一致",
    solution: "打造全渠道数字化解决方案,统一用户画像",
    result: "线上销售增长200%,会员活跃度提升80%",
    year: "2022",
  },
  {
    id: 4,
    title: "制造业智能工厂建设",
    category: "制造",
    client: "某制造企业",
    challenge: "生产效率低,设备维护成本高",
    solution: "部署IoT平台,实现设备远程监控和预测性维护",
    result: "生产效率提升40%,维护成本降低50%",
    year: "2022",
  },
  {
    id: 5,
    title: "教育机构在线学习平台",
    category: "教育",
    client: "某教育机构",
    challenge: "传统教学模式无法满足在线需求",
    solution: "开发在线学习平台,支持直播和录播",
    result: "学员数量增长500%,完课率达到90%",
    year: "2021",
  },
  {
    id: 6,
    title: "电商平台智能推荐系统",
    category: "电商",
    client: "某电商平台",
    challenge: "用户转化率低,推荐精准度不足",
    solution: "搭建AI推荐系统,实现个性化推荐",
    result: "转化率提升150%,客单价增长40%",
    year: "2023",
  },
];

export default function CasesPage() {
  const [activeCategory, setActiveCategory] = useState("全部");

  const filteredCases = activeCategory === "全部" 
    ? cases 
    : cases.filter(c => c.category === activeCategory);

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              成功 <span style={{ color: "#0066ff" }}>案例</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              来自各行业客户的真实案例展示，见证我们为客户创造的价值
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <Filter size={20} className="text-gray-400 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full font-medium transition-all whitespace-nowrap ${
                  activeCategory === category
                    ? "bg-[#0066ff] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((caseItem) => (
              <div
                key={caseItem.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-[#0066ff] to-blue-400 flex items-center justify-center relative">
                  <span className="text-white/60 text-lg">项目图片</span>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/20 text-white text-sm rounded-full">
                      {caseItem.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{caseItem.client} · {caseItem.year}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{caseItem.title}</h3>
                  
                  <div className="space-y-3 mb-6">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">挑战</div>
                      <div className="text-sm text-gray-700">{caseItem.challenge}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">解决方案</div>
                      <div className="text-sm text-gray-700">{caseItem.solution}</div>
                    </div>
                    <div>
                      <div className="text-sm text-[#0066ff] font-medium mb-1">成果</div>
                      <div className="text-sm text-gray-700 font-medium">{caseItem.result}</div>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-[#0066ff] font-medium hover:gap-3 transition-all"
                  >
                    咨询类似方案 <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500">暂无该分类的案例</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-[#0066ff] to-blue-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            准备好开启您的数字化转型了吗？
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            联系我们，获取免费咨询和定制化方案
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
