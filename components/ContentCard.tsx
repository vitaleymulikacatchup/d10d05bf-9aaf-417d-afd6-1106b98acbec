import Image from 'next/image'

interface ContentCardProps {
  title: string
  type: string
  rating: string
  image: string
}

const ContentCard = ({ title, type, rating, image }: ContentCardProps) => {
  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'NEW':
        return 'bg-green-500'
      case 'HD':
        return 'bg-blue-500'
      case 'TOP':
        return 'bg-yellow-500'
      case 'HOT':
        return 'bg-red-500'
      case 'HBO':
        return 'bg-purple-500'
      case 'UA':
        return 'bg-blue-400'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <div className="content-card group cursor-pointer">
      <div className="relative aspect-[3/4] bg-gray-800 rounded-lg overflow-hidden mb-3">
        {/* Placeholder for image */}
        <div className="w-full h-full bg-gray-700 flex items-center justify-center">
          <div className="text-gray-400 text-xs text-center">
            <div className="w-12 h-12 bg-gray-600 rounded-full mx-auto mb-2 flex items-center justify-center">
              <span className="text-2xl">▶</span>
            </div>
            <div>Poster</div>
          </div>
        </div>
        
        {/* Rating badge */}
        <div className={`absolute top-2 left-2 ${getRatingColor(rating)} text-white text-xs px-2 py-1 rounded`}>
          {rating}
        </div>
        
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <span className="text-white text-xl">▶</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-1">
        <h3 className="text-white text-sm font-medium line-clamp-2 group-hover:text-blue-400 transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-xs">{type}</p>
      </div>
    </div>
  )
}

export default ContentCard