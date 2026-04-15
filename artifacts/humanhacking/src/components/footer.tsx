export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">HH</span>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">HumanHacking</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
            Premium wellness supplements and recovery tools for people serious about their health and performance.
          </p>
          <p className="text-gray-600 text-xs">
            * These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-5">Shop</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#performance" className="hover:text-white transition-colors">Performance</a></li>
            <li><a href="#recovery" className="hover:text-white transition-colors">Recovery</a></li>
            <li><a href="#longevity" className="hover:text-white transition-colors">Longevity</a></li>
            <li><a href="#email-capture" className="hover:text-white transition-colors">Bundles</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-5">Company</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#trust" className="hover:text-white transition-colors">Our Science</a></li>
            <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
            <li><a href="#email-capture" className="hover:text-white transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-600 text-sm">© {year} HumanHacking.org. All rights reserved.</p>
        <div className="flex items-center gap-6 text-gray-600 text-sm">
          <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-gray-400 transition-colors">Shipping</a>
        </div>
      </div>
    </footer>
  );
}
