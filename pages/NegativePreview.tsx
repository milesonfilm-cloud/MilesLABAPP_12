import React from 'react';

const photographyTopics = [
  {
    title: 'Rule of Thirds',
    description: 'Imagine your frame is divided into a 3x3 grid. Place key subjects along these lines or at their intersections to create a more balanced and engaging composition.',
    imageUrl: 'https://digital-photography-school.com/wp-content/uploads/2021/05/rule-of-thirds-image-1.jpg',
  },
  {
    title: 'Framing',
    description: 'Use elements in the foreground, like doorways, windows, or branches, to create a natural frame around your subject. This adds depth and draws the viewer\'s eye.',
    imageUrl: 'https://images.unsplash.com/photo-1519892300165-22442642a573?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
  },
  {
    title: 'Leading Lines',
    description: 'Incorporate lines—roads, fences, rivers—that guide the viewer\'s eye through the image, often leading towards the main subject to create a sense of direction and depth.',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80',
  },
  {
    title: 'Layering',
    description: 'Create a sense of three-dimensionality by including distinct foreground, middle ground, and background elements. This technique adds complexity and depth to your scene.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
  },
  {
    title: 'Storytelling',
    description: 'Go beyond a simple snapshot. Capture a moment, an emotion, or a relationship that implies a larger narrative, leaving the viewer to wonder about the story behind the image.',
    imageUrl: 'https://images.unsplash.com/photo-1588483933282-1c7136f0145c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80',
  },
  {
    title: 'Composition',
    description: 'Composition is the art of arranging elements within your frame. It combines techniques like balance, symmetry, and patterns to create a visually pleasing and impactful photograph.',
    imageUrl: 'https://images.unsplash.com/photo-1568283661138-02483860dc66?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80',
  },
];

const TopicCard: React.FC<{ topic: typeof photographyTopics[0] }> = ({ topic }) => {
  return (
    <div className="bg-card-bg rounded-4xl overflow-hidden flex flex-col transition-transform duration-200 hover:scale-105 border border-gray-200/80">
      <img src={topic.imageUrl} alt={topic.title} className="w-full h-48 object-cover" loading="lazy" />
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-display tracking-wider text-dark-text mb-2">{topic.title}</h3>
        <p className="text-muted-text leading-relaxed flex-grow">{topic.description}</p>
      </div>
    </div>
  );
};

const Learn: React.FC = () => {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display tracking-wider text-dark-text">Learn Photography</h1>
        <p className="mt-2 text-muted-text">Master the fundamentals of analog photography with these key techniques.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {photographyTopics.map((topic, index) => (
          <TopicCard key={index} topic={topic} />
        ))}
      </div>
    </div>
  );
};

export default Learn;