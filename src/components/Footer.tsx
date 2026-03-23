import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">
              <span style={{ color: "#0066ff" }}>Company</span>
            </h3>
            <p className="text-gray-400 mb-6 max-w-md">
              致力于为企业提供最优质的数字化解决方案，帮助企业在数字化时代保持竞争优势。
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-[#0066ff]" />
                <span>400-888-8888</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#0066ff]" />
                <span>contact@company.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-[#0066ff]" />
                <span>上海市浦东新区科技园区</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">快速链接</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="hover:text-[#0066ff] transition-colors">关于我们</Link></li>
              <li><Link href="/services" className="hover:text-[#0066ff] transition-colors">服务项目</Link></li>
              <li><Link href="/cases" className="hover:text-[#0066ff] transition-colors">成功案例</Link></li>
              <li><Link href="/contact" className="hover:text-[#0066ff] transition-colors">联系我们</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">服务领域</h4>
            <ul className="space-y-3">
              <li><span className="cursor-not-allowed">软件开发</span></li>
              <li><span className="cursor-not-allowed">云服务</span></li>
              <li><span className="cursor-not-allowed">数据分析</span></li>
              <li><span className="cursor-not-allowed">数字化咨询</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500">© 2024 Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
