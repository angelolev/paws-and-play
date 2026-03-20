const photos = [
  'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=300&h=300&fit=crop',
]

export default function Community() {
  return (
    <section className="px-8 py-24">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface">
          Tag us @pawsandplay
        </h2>
        <p className="mt-3 text-on-surface-variant text-lg">
          Join our community of pet lovers and show off playtime!
        </p>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-5">
          {photos.map((src, i) => (
            <div
              key={i}
              className="group aspect-square rounded-[2rem] overflow-hidden bg-surface-variant cursor-pointer"
            >
              <img
                src={src}
                alt={`Community pet photo ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
