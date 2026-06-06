/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Dish {
  id: string;
  name: string;
  description: string;
  category: 'parantha' | 'curry' | 'beverage' | 'combo';
  price: number;
  image: string;
  popular: boolean;
  spicyLevel?: 1 | 2 | 3;
}

export interface ValueProposition {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'food' | 'ambience' | 'kitchen';
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar: string; // fallback initials or standard image
  verified: boolean;
}

export interface OperatingHours {
  dayRange: string;
  timeRange: string;
  status: string;
}

export interface InquiryFormInput {
  name: string;
  phone: string;
  message: string;
}
