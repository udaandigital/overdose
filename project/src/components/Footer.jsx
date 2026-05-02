import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { APP_CONFIG } from '../config.js';
import { productService } from '../api/productService.js';

const DEFAULT_ABOUT_TEXT = `Your trusted partner in fitness nutrition. We provide premium quality supplements to help you achieve your fitness goals and build the body you've always wanted.`;

const getPlainText = (html = '') => {
  const element = document.createElement('div');
  element.innerHTML = html;
  return element.textContent?.replace(/\s+/g, ' ').trim() || '';
};

const Footer = () => {
  const [aboutText, setAboutText] = useState(DEFAULT_ABOUT_TEXT);

  useEffect(() => {
    let isMounted = true;

    const fetchAboutText = async () => {
      try {
        const response = await productService.getAbout();
        const content = getPlainText(response.data?.content);

        if (isMounted && content) {
          setAboutText(content);
        }
      } catch (err) {
        console.error('Failed to fetch footer about content:', err);
      }
    };

    fetchAboutText();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/brand/bullfier-logo.jpeg"
                alt="Bullfier"
                className="h-14 w-auto shrink-0 object-contain sm:h-16"
              />
              <span className="font-heading text-xl font-bold uppercase leading-tight text-white sm:text-2xl">
                BULLFIRE
              </span>
            </div>
            <p className="font-body text-neutral-300 mb-4 max-w-md">
              {aboutText}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-neutral-300 hover:text-white transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <a href="/about" className="font-body text-neutral-300 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          {/* <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products?category=Whey Protein" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Whey Protein
                </Link>
              </li>
              <li>
                <Link to="/products?category=Mass Gainer" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Mass Gainer
                </Link>
              </li>
              <li>
                <Link to="/products?category=Creatine" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Creatine
                </Link>
              </li>
              <li>
                <Link to="/products?category=Pre-Workout" className="font-body text-neutral-300 hover:text-white transition-colors">
                  Pre-Workout
                </Link>
              </li>
            </ul>
          </div> */}
        </div>

        <hr className="border-primary/30 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="font-body text-neutral-300 text-sm">
            © 2024 {APP_CONFIG.BRAND_NAME}. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="font-body text-neutral-300 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-body text-neutral-300 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
          </div>
 <p className="mt-4 text-center font-body text-neutral-400 text-xs">
  Designed and developed by Udaan Digital
</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
