import DiscoverCard from '../components/DiscoverCard'
import CollectionCard from '../components/CollectionCard'
import TopicTile from '../components/TopicTile'
import { featuredSpaces, curatedCollections, topics } from '../data/discoverData'

function DiscoverSpace() {
  return (
    <div className="space-y-12 pb-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-3">Discover</h1>
        <p className="text-gray-400 text-lg">
          Explore curated learning spaces and AI-powered recommendations
        </p>
      </div>

      {/* Featured Themes */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Featured Themes</h2>
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
          {featuredSpaces.map((space) => (
            <DiscoverCard key={space.id} space={space} />
          ))}
        </div>
      </section>

      {/* Curated Collections */}
      <section className="space-y-8">
        {curatedCollections.map((collectionGroup) => (
          <div key={collectionGroup.id}>
            <h2 className="text-2xl font-bold text-white mb-4">{collectionGroup.title}</h2>
            <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
              {collectionGroup.collections.map((collection) => (
                <CollectionCard key={collection.id} collection={collection} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Topics Grid */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Explore Topics</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {topics.map((topic) => (
            <TopicTile key={topic.id} topic={topic} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default DiscoverSpace

