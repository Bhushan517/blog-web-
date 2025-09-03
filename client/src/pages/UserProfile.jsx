import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { userAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const UserProfile = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const [profileUser, setProfileUser] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [following, setFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);

  useEffect(() => {
    fetchUserProfile();
  }, [username]);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getProfile(username);
      setProfileUser(response.data.user);
      setBlogs(response.data.blogs);
    } catch (err) {
      setError('User not found');
      console.error('Error fetching user profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!currentUser) return;

    try {
      setFollowLoading(true);
      const response = await userAPI.follow(profileUser._id);
      setFollowing(response.data.isFollowing);
      setProfileUser(prev => ({
        ...prev,
        followers: response.data.isFollowing 
          ? [...prev.followers, currentUser._id]
          : prev.followers.filter(id => id !== currentUser._id)
      }));
    } catch (err) {
      console.error('Error following user:', err);
    } finally {
      setFollowLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const isOwnProfile = currentUser && profileUser && currentUser._id === profileUser._id;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error || !profileUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">User Not Found</h1>
          <p className="text-gray-600 mb-6">The user you're looking for doesn't exist.</p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="card p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <img
              src={profileUser.profilePic}
              alt={profileUser.username}
              className="w-24 h-24 rounded-full ring-2 ring-white shadow"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${profileUser.username}&background=random&color=fff&size=96`;
              }}
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {profileUser.username}
              </h1>
              {profileUser.bio && (
                <p className="text-gray-600 mb-4">{profileUser.bio}</p>
              )}
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <span>Joined {formatDate(profileUser.createdAt)}</span>
                <span>{blogs.length} {blogs.length === 1 ? 'Blog' : 'Blogs'}</span>
                <span>{profileUser.followers.length} {profileUser.followers.length === 1 ? 'Follower' : 'Followers'}</span>
                <span>{profileUser.following.length} Following</span>
              </div>
            </div>
            <div className="flex space-x-3">
              {!isOwnProfile && currentUser && (
                <button
                  onClick={handleFollow}
                  disabled={followLoading}
                  className={`btn ${following ? 'btn-outline' : 'btn-primary'} disabled:opacity-50 hover:-translate-y-0.5`}
                >
                  {followLoading ? 'Loading...' : following ? 'Following' : 'Follow'}
                </button>
              )}
              {isOwnProfile && (
                <Link to="/profile/edit" className="btn btn-outline hover:-translate-y-0.5">
                  Edit Profile
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Blogs Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {isOwnProfile ? 'Your Blogs' : `${profileUser.username}'s Blogs`}
          </h2>

          {blogs.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {blogs.map((blog) => (
                <article key={blog._id} className="card overflow-hidden hover:shadow-lg transition-shadow">
                  {blog.featuredImage && (
                    <img
                      src={blog.featuredImage}
                      alt={blog.title}
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                      <Link to={`/blogs/${blog.slug}`} className="hover:text-primary-600">
                        {blog.title}
                      </Link>
                    </h3>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span>{formatDate(blog.createdAt)}</span>
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                          </svg>
                          {blog.likeCount || 0}
                        </span>
                        <span className="flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                          </svg>
                          {blog.commentCount || 0}
                        </span>
                        <span>{blog.readTime} min read</span>
                      </div>
                    </div>
                    
                    {blog.tags && blog.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {blog.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="tag"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {isOwnProfile ? 'No blogs yet' : 'No blogs published'}
              </h3>
              <p className="text-gray-600 mb-6">
                {isOwnProfile 
                  ? 'Start writing your first blog post to share your thoughts with the world!'
                  : `${profileUser.username} hasn't published any blogs yet.`
                }
              </p>
              {isOwnProfile && (
                <Link to="/create" className="btn btn-primary">
                  Write Your First Blog
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

