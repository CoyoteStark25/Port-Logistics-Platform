const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center text-white font-bold">
              P
            </div>
            <span className="text-gray-600">© 2024 Port Delivery Network. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;