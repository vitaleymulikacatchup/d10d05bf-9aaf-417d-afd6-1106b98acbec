import ContentSection from './ContentSection'

const ContentSections = () => {
  const sections = [
    {
      title: 'Зараз у трендах',
      items: [
        { title: 'Елізабет', type: 'Серіал', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Сім', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Вовк', type: 'Серіал', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Зима', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Дім', type: 'Серіал', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Місто', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' }
      ]
    },
    {
      title: 'Прем\'єри в стрічці новинок',
      items: [
        { title: 'Новий фільм 1', type: 'Фільм', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Новий серіал 1', type: 'Серіал', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Новий фільм 2', type: 'Фільм', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Новий серіал 2', type: 'Серіал', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Новий фільм 3', type: 'Фільм', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Новий серіал 3', type: 'Серіал', rating: 'NEW', image: '/images/placeholder.jpg' }
      ]
    },
    {
      title: 'Прем\'єри',
      items: [
        { title: 'Прем\'єра 1', type: 'Фільм', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Прем\'єра 2', type: 'Серіал', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Прем\'єра 3', type: 'Фільм', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Прем\'єра 4', type: 'Серіал', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Прем\'єра 5', type: 'Фільм', rating: 'NEW', image: '/images/placeholder.jpg' },
        { title: 'Прем\'єра 6', type: 'Серіал', rating: 'NEW', image: '/images/placeholder.jpg' }
      ]
    },
    {
      title: 'У жанрі детектив',
      items: [
        { title: 'Детектив 1', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Детектив 2', type: 'Серіал', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Детектив 3', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Детектив 4', type: 'Серіал', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Детектив 5', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Детектив 6', type: 'Серіал', rating: 'HD', image: '/images/placeholder.jpg' }
      ]
    },
    {
      title: 'Топ серіали MEGOGO',
      items: [
        { title: 'Топ серіал 1', type: 'Серіал', rating: 'TOP', image: '/images/placeholder.jpg' },
        { title: 'Топ серіал 2', type: 'Серіал', rating: 'TOP', image: '/images/placeholder.jpg' },
        { title: 'Топ серіал 3', type: 'Серіал', rating: 'TOP', image: '/images/placeholder.jpg' },
        { title: 'Топ серіал 4', type: 'Серіал', rating: 'TOP', image: '/images/placeholder.jpg' },
        { title: 'Топ серіал 5', type: 'Серіал', rating: 'TOP', image: '/images/placeholder.jpg' },
        { title: 'Топ серіал 6', type: 'Серіал', rating: 'TOP', image: '/images/placeholder.jpg' }
      ]
    },
    {
      title: 'Топи сімейних фільмів',
      items: [
        { title: 'Сімейний фільм 1', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Сімейний фільм 2', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Сімейний фільм 3', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Сімейний фільм 4', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Сімейний фільм 5', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Сімейний фільм 6', type: 'Фільм', rating: 'HD', image: '/images/placeholder.jpg' }
      ]
    },
    {
      title: 'Серіали в жанрі мелодрама',
      items: [
        { title: 'Мелодрама 1', type: 'Серіал', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Мелодрама 2', type: 'Серіал', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Мелодрама 3', type: 'Серіал', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Мелодрама 4', type: 'Серіал', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Мелодрама 5', type: 'Серіал', rating: 'HD', image: '/images/placeholder.jpg' },
        { title: 'Мелодрама 6', type: 'Серіал', rating: 'HD', image: '/images/placeholder.jpg' }
      ]
    },
    {
      title: 'Що дивлять зараз',
      items: [
        { title: 'Популярний 1', type: 'Фільм', rating: 'HOT', image: '/images/placeholder.jpg' },
        { title: 'Популярний 2', type: 'Серіал', rating: 'HOT', image: '/images/placeholder.jpg' },
        { title: 'Популярний 3', type: 'Фільм', rating: 'HOT', image: '/images/placeholder.jpg' },
        { title: 'Популярний 4', type: 'Серіал', rating: 'HOT', image: '/images/placeholder.jpg' },
        { title: 'Популярний 5', type: 'Фільм', rating: 'HOT', image: '/images/placeholder.jpg' },
        { title: 'Популярний 6', type: 'Серіал', rating: 'HOT', image: '/images/placeholder.jpg' }
      ]
    },
    {
      title: 'Серіали HBO',
      items: [
        { title: 'HBO серіал 1', type: 'Серіал', rating: 'HBO', image: '/images/placeholder.jpg' },
        { title: 'HBO серіал 2', type: 'Серіал', rating: 'HBO', image: '/images/placeholder.jpg' },
        { title: 'HBO серіал 3', type: 'Серіал', rating: 'HBO', image: '/images/placeholder.jpg' },
        { title: 'HBO серіал 4', type: 'Серіал', rating: 'HBO', image: '/images/placeholder.jpg' },
        { title: 'HBO серіал 5', type: 'Серіал', rating: 'HBO', image: '/images/placeholder.jpg' },
        { title: 'HBO серіал 6', type: 'Серіал', rating: 'HBO', image: '/images/placeholder.jpg' }
      ]
    },
    {
      title: 'Пошук фільмів українською мовою',
      items: [
        { title: 'Український фільм 1', type: 'Фільм', rating: 'UA', image: '/images/placeholder.jpg' },
        { title: 'Український фільм 2', type: 'Фільм', rating: 'UA', image: '/images/placeholder.jpg' },
        { title: 'Український фільм 3', type: 'Фільм', rating: 'UA', image: '/images/placeholder.jpg' },
        { title: 'Український фільм 4', type: 'Фільм', rating: 'UA', image: '/images/placeholder.jpg' },
        { title: 'Український фільм 5', type: 'Фільм', rating: 'UA', image: '/images/placeholder.jpg' },
        { title: 'Український фільм 6', type: 'Фільм', rating: 'UA', image: '/images/placeholder.jpg' }
      ]
    }
  ]

  return (
    <div className="bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {sections.map((section, index) => (
          <ContentSection
            key={index}
            title={section.title}
            items={section.items}
          />
        ))}
        
        {/* Special section for age verification */}
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold text-white mb-8">
            Вибирайте на смак - дивіться на всіх пристроях
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="bg-gray-800 rounded-lg p-6 aspect-square flex items-center justify-center">
              <span className="text-white text-sm">TV</span>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 aspect-square flex items-center justify-center">
              <span className="text-white text-sm">Mobile</span>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 aspect-square flex items-center justify-center">
              <span className="text-white text-sm">Tablet</span>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 aspect-square flex items-center justify-center">
              <span className="text-white text-sm">Desktop</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContentSections