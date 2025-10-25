import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.scss'],
})
export class Portfolio {
  // Единый источник данных - все категории с превью и фотографиями
  categories = [
    {
      id: 'fashion',
      title: 'Fashion',
      preview: {
        src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop',
        alt: 'Fashion portrait',
        title: 'Fashion',
      },
      photos: [
        {
          id: 1,
          src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&h=1200&fit=crop',
          alt: 'Fashion portrait 1',
          title: 'Urban Style',
        },
        {
          id: 2,
          src: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&h=1200&fit=crop',
          alt: 'Fashion portrait 2',
          title: 'Street Fashion',
        },
        {
          id: 3,
          src: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=1200&fit=crop',
          alt: 'Fashion portrait 3',
          title: 'Editorial',
        },
      ],
    },
    {
      id: 'natural',
      title: 'Natural',
      preview: {
        src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=500&fit=crop',
        alt: 'Natural portrait',
        title: 'Natural',
      },
      photos: [
        {
          id: 1,
          src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=1000&fit=crop',
          alt: 'Natural portrait 1',
          title: 'Soft Light',
        },
        {
          id: 2,
          src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1300&fit=crop',
          alt: 'Natural portrait 2',
          title: 'Morning Light',
        },
        {
          id: 3,
          src: 'https://images.unsplash.com/photo-1502767088097-07d6f4e0f8b9?w=800&h=1200&fit=crop',
          alt: 'Natural portrait 3',
          title: 'Golden Hour',
        },
      ],
    },
    {
      id: 'beauty',
      title: 'Beauty',
      preview: {
        src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=550&fit=crop',
        alt: 'Beauty portrait',
        title: 'Beauty',
      },
      photos: [
        {
          id: 1,
          src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1100&fit=crop',
          alt: 'Beauty portrait 1',
          title: 'Elegance',
        },
        {
          id: 2,
          src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=1060&fit=crop',
          alt: 'Beauty portrait 2',
          title: 'Grace',
        },
      ],
    },
    {
      id: 'men',
      title: 'Men',
      preview: {
        src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=650&fit=crop',
        alt: 'Male portrait',
        title: 'Men',
      },
      photos: [
        {
          id: 1,
          src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1300&fit=crop',
          alt: 'Male portrait 1',
          title: 'Character',
        },
        {
          id: 2,
          src: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=800&h=1140&fit=crop',
          alt: 'Male portrait 2',
          title: 'Focus',
        },
      ],
    },
    {
      id: 'women',
      title: 'Women',
      preview: {
        src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=620&fit=crop',
        alt: 'Female portrait',
        title: 'Women',
      },
      photos: [
        {
          id: 1,
          src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=1240&fit=crop',
          alt: 'Female portrait 1',
          title: 'Thoughtful',
        },
        {
          id: 2,
          src: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=800&h=1160&fit=crop',
          alt: 'Female portrait 2',
          title: 'Joy',
        },
      ],
    },
    {
      id: 'corporate',
      title: 'Corporate',
      preview: {
        src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=530&fit=crop',
        alt: 'Business portrait',
        title: 'Corporate',
      },
      photos: [
        {
          id: 1,
          src: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=1060&fit=crop',
          alt: 'Business portrait 1',
          title: 'Professional',
        },
        {
          id: 2,
          src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&h=1000&fit=crop',
          alt: 'Business portrait 2',
          title: 'Executive',
        },
      ],
    },
    {
      id: 'creative',
      title: 'Creative',
      preview: {
        src: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=570&fit=crop',
        alt: 'Creative portrait',
        title: 'Creative',
      },
      photos: [
        {
          id: 1,
          src: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=800&h=1140&fit=crop',
          alt: 'Creative portrait 1',
          title: 'Focus',
        },
        {
          id: 2,
          src: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=1200&fit=crop',
          alt: 'Creative portrait 2',
          title: 'Artistic',
        },
      ],
    },
    {
      id: 'art',
      title: 'Art',
      preview: {
        src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=590&fit=crop',
        alt: 'Art portrait',
        title: 'Art',
      },
      photos: [
        {
          id: 1,
          src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&h=1180&fit=crop',
          alt: 'Art portrait 1',
          title: 'Inspiration',
        },
        {
          id: 2,
          src: 'https://images.unsplash.com/photo-1544717301-9cdcb1f5940f?w=800&h=1100&fit=crop',
          alt: 'Art portrait 2',
          title: 'Expression',
        },
      ],
    },
    {
      id: 'lifestyle',
      title: 'Lifestyle',
      preview: {
        src: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=580&fit=crop',
        alt: 'Lifestyle portrait',
        title: 'Lifestyle',
      },
      photos: [
        {
          id: 1,
          src: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=800&h=1160&fit=crop',
          alt: 'Lifestyle portrait 1',
          title: 'Joy',
        },
        {
          id: 2,
          src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=1200&fit=crop',
          alt: 'Lifestyle portrait 2',
          title: 'Family',
        },
      ],
    },
  ];

  selectedCategory: any = null;
  currentPhotoIndex = 0;

  openCategory(category: any) {
    this.selectedCategory = category;
    this.currentPhotoIndex = 0;
  }

  closeCarousel() {
    this.selectedCategory = null;
    this.currentPhotoIndex = 0;
  }

  nextPhoto() {
    if (this.selectedCategory) {
      this.currentPhotoIndex = (this.currentPhotoIndex + 1) % this.selectedCategory.photos.length;
    }
  }

  prevPhoto() {
    if (this.selectedCategory) {
      this.currentPhotoIndex =
        (this.currentPhotoIndex - 1 + this.selectedCategory.photos.length) %
        this.selectedCategory.photos.length;
    }
  }

  get currentPhoto() {
    return this.selectedCategory ? this.selectedCategory.photos[this.currentPhotoIndex] : null;
  }
}
