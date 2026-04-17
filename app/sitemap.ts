import { MetadataRoute } from 'next';
import { getAllDistricts } from '@/lib/indianDistricts';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.schoolmanagementsoftwares.com";
  const currentDate = new Date();

  // 1. Aapke saare Static & Feature Pages (Naye SEO Pages added)
  const staticRoutes = [
    // Main Pages
    { path: '', priority: 1.0, changefreq: 'weekly' },
    { path: '/features', priority: 0.9, changefreq: 'monthly' },
    { path: '/pricing', priority: 0.9, changefreq: 'monthly' },
    { path: '/contact', priority: 0.8, changefreq: 'monthly' },
    
    // Top Ranked SEO Page (Masterstroke)
    { path: '/top-school-management-erp', priority: 0.9, changefreq: 'weekly' },
    
    // Feature SEO Pages
    { path: '/features/fee-management', priority: 0.9, changefreq: 'monthly' },
    { path: '/features/parent-app', priority: 0.9, changefreq: 'monthly' },
    { path: '/features/attendance-management', priority: 0.9, changefreq: 'monthly' },
    { path: '/features/exam-management', priority: 0.9, changefreq: 'monthly' },
    { path: '/features/timetable-generator', priority: 0.9, changefreq: 'monthly' },
    
    // Board Specific Solution Pages
    { path: '/solutions/cbse', priority: 0.9, changefreq: 'monthly' },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: currentDate,
    changeFrequency: route.changefreq as any, 
    priority: route.priority,
  }));

  // 2. Aapke 700+ Dynamic Location Pages
  const allDistricts = getAllDistricts();
  
  const dynamicRoutes = allDistricts.map((city) => ({
    url: `${baseUrl}/locations/${city.toLowerCase()}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as any,
    priority: 0.8, // Location pages ke liye 0.8 theek hai, taaki feature pages upar rahein
  }));

  // Dono lists ko combine karke return kar dein
  return [...staticRoutes, ...dynamicRoutes];
}