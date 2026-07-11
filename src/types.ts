/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NutritionInfo {
  calories: number; // kcal la 100g
  protein: number;  // g la 100g
  fat: number;      // g la 100g
  carbs: number;    // g la 100g
  salt?: number;    // g la 100g
}

export interface Product {
  id: string;
  name: string;
  category: 'salamuri' | 'cârnați' | 'specialități' | 'afumături' | 'paté';
  description: string;
  image: string;
  nutrition: NutritionInfo;
  isSignature?: boolean;
  ingredients: string[];
  smokeType: string; // ex: "Lemn de fag și cireș"
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  summary: string;
  content: string[]; // Paragrafe multiple sau structură Markdown
  metaDescription: string;
  tags: string[];
}

export interface OutletStore {
  id: string;
  county: 'Suceava' | 'Botoșani' | 'Iași' | 'Neamț' | 'Bacău';
  city: string;
  address: string;
  phone?: string;
  hours: string;
  mapEmbedUrl?: string; // Pentru Google Maps sau vizualizare modernă
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  text: string;
  rating: number;
}
