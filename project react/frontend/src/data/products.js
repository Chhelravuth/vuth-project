const ageCategories = ['Kids', 'Teens', 'Adults']
const clothingCategories = ['អាវយឺត', 'អាវធំ', 'ខោ', 'រ៉ូប', 'សំពត់', 'ឈុតកីឡា']
const unsplashClothingImages = [
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
]

export const demoProducts = Array.from({ length: 120 }, (_, index) => {
  const id = index + 1
  const ageCategory = ageCategories[index % ageCategories.length]
  const category = clothingCategories[index % clothingCategories.length]
  const priceUsd = Number((12 + (id % 15) * 2.5).toFixed(2))
  const priceKhr = Math.round(priceUsd * 4100)

  return {
    id,
    name: `ផលិតផល #${id}`,
    khmerDescription: `${category} គុណភាពខ្ពស់ សម្រាប់ ${ageCategory}`,
    ageCategory,
    category,
    imageUrl: unsplashClothingImages[index % unsplashClothingImages.length],
    priceUsd,
    priceKhr,
    stock: 15 + (id % 20),
  }
})
