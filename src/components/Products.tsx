import { ShoppingBag } from 'lucide-react'

interface Product {
  name: string
  price: string
  tag?: string
  tagColor: string
  image: string
}

const products: Product[] = [
  {
    name: 'Plush Bone',
    price: '$24.00',
    tag: 'New',
    tagColor: 'bg-primary-container text-on-primary-container',
    image: 'https://images.unsplash.com/photo-1535008652995-e95986556e32?w=400&h=400&fit=crop',
  },
  {
    name: 'Rope Tug',
    price: '$18.00',
    tag: 'Bestseller',
    tagColor: 'bg-secondary-container text-on-secondary-container',
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400&h=400&fit=crop',
  },
  {
    name: 'Squeaky Ball',
    price: '$12.00',
    tagColor: '',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop',
  },
]

export default function Products() {
  return (
    <section id="shop" className="px-8 py-24 bg-surface-container">
      <div className="max-w-7xl mx-auto">
        <div className="text-left mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface">
            Our Favorites
          </h2>
          <p className="mt-3 text-on-surface-variant text-lg max-w-md">
            Hand-picked essentials that pet personalities can't get enough of.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <div
              key={product.name}
              className={`group rounded-[3rem] bg-surface-container-lowest overflow-hidden transition-all hover:shadow-[0_8px_32px_rgba(49,47,35,0.08)] ${i === 1 ? 'md:translate-y-5' : ''}`}
            >
              {/* Image */}
              <div className="relative aspect-square bg-surface-variant overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.tag && (
                  <span className={`absolute top-5 left-5 px-4 py-1.5 rounded-full text-sm font-semibold ${product.tagColor}`}>
                    {product.tag}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-8 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-on-surface">{product.name}</h3>
                  <p className="text-on-surface-variant font-medium mt-1">{product.price}</p>
                </div>
                <button
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dim text-on-primary flex items-center justify-center shadow-[0_4px_16px_rgba(0,104,79,0.2)] hover:shadow-[0_6px_24px_rgba(0,104,79,0.3)] transition-all hover:-translate-y-0.5"
                  aria-label={`Add ${product.name} to cart`}
                >
                  <ShoppingBag size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
