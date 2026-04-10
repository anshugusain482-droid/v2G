import { Zap, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-blue-900" />
              <span className="text-xl font-bold text-gray-900">V2G India Hub</span>
            </div>
            <p className="text-sm text-gray-600">
              Empowering EV owners across India to earn from Vehicle-to-Grid technology.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-900">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#calculator" className="hover:text-blue-900 transition-colors">
                  Calculator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-900 transition-colors">
                  About V2G
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-900 transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-900">Get in Touch</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@v2gindiahub.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Pan-India Service</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pt-8 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center mb-4">
            <strong>Disclaimer:</strong> This platform provides estimated data based on early V2G pilots in India.
            Actual earnings may vary depending on location, vehicle model, battery condition, usage patterns, and
            electricity provider rates. V2G technology is still in pilot and trial phases in most Indian cities.
          </p>
          <p className="text-xs text-gray-600 text-center">
            © 2026 V2G India Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
