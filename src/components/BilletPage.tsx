import React, { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { PublishPage } from './PublishPage';
import { RewardsModal } from './RewardsModal';

interface BilletPageProps {
  user: any;
  onBack?: () => void;
}

export const BilletPage: React.FC<BilletPageProps> = ({ user, onBack }) => {
  const [showPublishPage, setShowPublishPage] = useState(false);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'KAMB',
      phone: '00****46',
      content: 'Merci',
      images: [
        'https://images.pexels.com/photos/590020/pexels-photo-590020.jpg?auto=compress&cs=tinysrgb&w=300',
        'https://images.pexels.com/photos/590016/pexels-photo-590016.jpg?auto=compress&cs=tinysrgb&w=300'
      ]
    }
  ]);

  const handlePublish = (content: string, images: string[]) => {
    const newPost = {
      id: posts.length + 1,
      author: user?.name || 'CVH',
      phone: '016****879',
      content,
      images
    };
    setPosts([newPost, ...posts]);
  };

  if (showPublishPage) {
    return (
      <PublishPage
        onBack={() => setShowPublishPage(false)}
        onPublish={handlePublish}
      />
    );
  }

  return (
    <div className="min-h-screen bg-blue-600 pb-20">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center">
          {onBack && (
            <button onClick={onBack} className="mr-3">
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          <h1 className="text-xl font-bold flex-1 text-center">Blog</h1>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 mt-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setShowPublishPage(true)}
            className="bg-blue-500 bg-opacity-60 text-white rounded-lg p-4 flex items-center justify-between hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-white">📝</span>
              </div>
              <div className="text-left">
                <p className="font-medium">Publier</p>
                <p className="text-sm opacity-90">Aller publier</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5" />
          </button>

          <button className="bg-orange-500 bg-opacity-60 text-white rounded-lg p-4 flex items-center justify-between hover:bg-opacity-80 transition-all duration-300 transform hover:scale-105">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <span className="text-white">📋</span>
              </div>
              <div className="text-left">
                <p className="font-medium">Règles</p>
                <p className="text-sm opacity-90">Explication des règles</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Posts Section */}
      <div className="px-4 mt-6 space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg p-4 shadow-sm animate-slideIn">
            <div className="flex items-center space-x-3 mb-4">
              <div>
                <p className="font-medium text-gray-900">{post.author}</p>
                <p className="text-sm text-gray-500">{post.phone}</p>
              </div>
            </div>
            
            <p className="text-gray-800 mb-4">{post.content}</p>
            
            {/* Screenshots */}
            {post.images.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {post.images.map((image, index) => (
                  <div key={index} className="bg-gray-900 rounded-lg aspect-[3/4] overflow-hidden relative group">
                    <img 
                      src={image} 
                      alt={`Screenshot ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-50"></div>
                    <div className="absolute bottom-2 left-2 text-white text-xs z-10">
                      <div className="mb-1">📱</div>
                      <div>Screenshot {index + 1}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Rewards Section */}
      <div className="px-4 mt-6">
        <div 
          onClick={() => setShowRewardsModal(true)}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg p-4 text-white cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-2xl">🎁</span>
            </div>
            <div className="flex-1">
              <p className="font-bold text-lg">Récompenses Spéciales!</p>
              <p className="text-sm opacity-90">Partagez vos captures pour gagner</p>
            </div>
          </div>
        </div>
      </div>

      <RewardsModal 
        isOpen={showRewardsModal}
        onClose={() => setShowRewardsModal(false)}
      />
    </div>
  );
};