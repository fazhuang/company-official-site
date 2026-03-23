import { Metadata } from "next";
import { Users, Award, TrendingUp, Calendar, Target, Lightbulb } from "lucide-react";

export const metadata: Metadata = {
  title: "关于我们 | 公司官网",
  description: "了解我们的团队、发展历程和企业文化",
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              关于 <span style={{ color: "#0066ff" }}>我们</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              我们是一家专注于企业数字化转型的科技公司，致力于为客户提供最优质的解决方案
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              核心 <span style={{ color: "#0066ff" }}>团队</span>
            </h2>
            <p className="text-lg text-gray-600">行业资深专家组成的高效团队</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "张总", role: "创始人 & CEO", desc: "15年+互联网行业经验" },
              { name: "李总", role: "技术总监", desc: "前BAT技术专家" },
              { name: "王总", role: "产品总监", desc: "资深产品经理" },
              { name: "刘总", role: "运营总监", desc: "10年+运营经验" },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 mx-auto bg-gray-200 rounded-full mb-4 flex items-center justify-center">
                  <Users size={48} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-[#0066ff] font-medium mb-1">{member.role}</p>
                <p className="text-gray-500 text-sm">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              发展 <span style={{ color: "#0066ff" }}>历程</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {[
              { year: "2014", title: "公司成立", desc: "从3人团队起步" },
              { year: "2016", title: "获得融资", desc: "完成A轮融资" },
              { year: "2018", title: "规模扩大", desc: "团队扩展至50人" },
              { year: "2020", title: "行业认可", desc: "获得多项行业大奖" },
              { year: "2024", title: "行业领先", desc: "服务500+企业客户" },
            ].map((item, index) => (
              <div key={index} className="flex gap-6 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-[#0066ff]" />
                  {index < 4 && <div className="w-0.5 h-full bg-blue-200 mt-2" />}
                </div>
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm">
                  <div className="text-2xl font-bold text-[#0066ff] mb-1">{item.year}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              核心 <span style={{ color: "#0066ff" }}>价值观</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "客户至上", desc: "始终以客户需求为导向" },
              { icon: Lightbulb, title: "创新驱动", desc: "用技术创新解决业务问题" },
              { icon: TrendingUp, title: "追求卓越", desc: "不断超越,做到最好" },
            ].map((value, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-4">
                  <value.icon className="text-[#0066ff]" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
