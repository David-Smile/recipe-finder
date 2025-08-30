const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Left side - Links */}
          <div className="flex space-x-8 mb-6 md:mb-0">
            <a 
              href="#terms" 
              className="text-gray-300 hover:text-white transition-all duration-300 font-medium hover:scale-105"
            >
              Terms & Conditions
            </a>
            <a 
              href="#privacy" 
              className="text-gray-300 hover:text-white transition-all duration-300 font-medium hover:scale-105"
            >
              Privacy Policy
            </a>
          </div>
          
          {/* Right side - Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-300 font-medium">
              Copyright 2025 Recipes React Project -{' '}
              <span className="text-orange-500 font-bold">
                Powered by Vercel
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 