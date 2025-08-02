const Footer = () => {
  return (
    <footer className="bg-palette-1 text-white py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="text-sm">
            &copy; {new Date().getFullYear()} RustRetail. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
