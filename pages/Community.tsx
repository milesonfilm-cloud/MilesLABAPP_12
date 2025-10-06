import React from 'react';
import { Icon } from '../components/Icon';

// A reusable component for announcement cards
const AnnouncementCard: React.FC<{
    icon: string;
    title: string;
    details: string;
    children: React.ReactNode;
}> = ({ icon, title, details, children }) => (
  <div className="bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-none dark:shadow-neumorphic-dark p-6 rounded-3xl flex flex-col">
    <div className="flex items-center gap-4 mb-3">
      <div className="bg-accent/10 dark:bg-dark-accent/20 p-3 rounded-2xl flex-shrink-0">
        <Icon name={icon} className="w-6 h-6 text-accent dark:text-dark-accent" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">{title}</h3>
        <p className="text-sm text-muted-text dark:text-dark-muted-text">{details}</p>
      </div>
    </div>
    <p className="text-muted-text dark:text-dark-muted-text mb-4 flex-grow">{children}</p>
    <button disabled className="w-full text-center bg-gray-200 dark:bg-dark-border text-gray-500 dark:text-dark-muted-text font-semibold py-2.5 px-4 rounded-xl cursor-not-allowed mt-auto">
      Details Coming Soon
    </button>
  </div>
);

// A reusable component for section headers
const SectionHeader: React.FC<{
    title: string;
    icon: string;
}> = ({ title, icon }) => (
  <div className="flex items-center gap-3 mb-6 pb-2 border-b border-gray-200/80 dark:border-dark-border">
    <Icon name={icon} className="w-6 h-6 text-muted-text dark:text-dark-muted-text" />
    <h2 className="text-2xl font-display tracking-wider text-light-text dark:text-dark-text">{title}</h2>
  </div>
);

const Community: React.FC = () => {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display tracking-wider text-heading-color">Community Hub</h1>
        <p className="mt-2 text-muted-text dark:text-dark-muted-text">Connect with fellow photographers and get involved.</p>
      </div>
      
      <div className="space-y-12">
        {/* Photowalks Section */}
        <section>
          <SectionHeader title="Photowalks" icon="users" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnnouncementCard icon="camera" title="Urban Exploration Walk" details="Los Angeles, CA - Oct 28th">
              Join us for a walk through the architectural wonders and hidden alleys of downtown. All skill levels and film formats are welcome.
            </AnnouncementCard>
            <AnnouncementCard icon="camera" title="Golden Hour at the Beach" details="Santa Monica, CA - Nov 12th">
              We'll be capturing the beautiful coastal light as the sun sets. A perfect opportunity for landscape and portrait photographers.
            </AnnouncementCard>
          </div>
        </section>

        {/* Workshops Section */}
        <section>
          <SectionHeader title="Workshops" icon="bulb" />
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnnouncementCard icon="book-open" title="Intro to B&W Developing" details="Online - Nov 5th">
              Learn the fundamentals of developing your own black and white film at home in this live, interactive online workshop.
            </AnnouncementCard>
            <AnnouncementCard icon="adjustments" title="Advanced Darkroom Printing" details="In-Person - Nov 19th">
             Take your printing skills to the next level. This workshop covers dodging, burning, and contrast control techniques.
            </AnnouncementCard>
          </div>
        </section>

        {/* Exhibitions Section */}
        <section>
          <SectionHeader title="Exhibitions" icon="photo" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnnouncementCard icon="photo" title="Annual Community Showcase" details="Gallery Name - Opens Dec 1st">
              Featuring a curated selection of work from our talented community members. Come celebrate the art of film photography.
            </AnnouncementCard>
          </div>
        </section>

         {/* Zine Submissions Section */}
        <section>
          <SectionHeader title="Zine Submissions" icon="import" />
          <div className="grid grid-cols-1 gap-4">
            <AnnouncementCard icon="import" title="Call for Submissions: 'Transitions'" details="Deadline: Nov 30th">
              Our next zine explores the theme of "Transitions". We are looking for compelling single images and series that interpret this theme.
            </AnnouncementCard>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Community;