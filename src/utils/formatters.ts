export const formatPrice = (price: number): string =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price)

export const discountedPrice = (price: number, discount: number): number =>
  price * (1 - discount / 100)

export const truncate = (str: string, maxLen: number): string =>
  str.length <= maxLen ? str : str.slice(0, maxLen).trimEnd() + '…'

export const stockBadgeStyle = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'in stock': return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    case 'low stock': return 'bg-amber-50 text-amber-700 border-amber-200'
    case 'out of stock': return 'bg-red-50 text-red-700 border-red-200'
    default: return 'bg-gray-50 text-gray-600 border-gray-200'
  }
}

export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1)

export const formatCategory = (category: string): string =>
  category.split('-').map(capitalize).join(' ')