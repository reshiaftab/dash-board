import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ChevronDown,
  Check,
  Star,
  Flag,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const RatingsAndReviews = () => {
  // Providers data
  const [providers] = useState([
    { id: 1, name: 'Bob Jones', service: 'Plumbing', avgRating: 4.8, totalReviews: 45 },
    { id: 2, name: 'Alice Williams', service: 'Cleaning', avgRating: 4.9, totalReviews: 67 },
    { id: 3, name: 'Charlie Brown', service: 'Electrical', avgRating: 4.5, totalReviews: 32 },
    { id: 4, name: 'David Miller', service: 'Carpenter', avgRating: 4.7, totalReviews: 38 },
  ]);

  // Reviews data
  const [reviews, setReviews] = useState([
    {
      id: 1,
      residentName: 'Sarah Smith',
      providerName: 'Bob Jones',
      service: 'Plumbing',
      rating: 5,
      date: 'Apr 2, 2024',
      text: 'Excellent service! Very professional and fixed the issue quickly.',
      isFlagged: false,
    },
    {
      id: 2,
      residentName: 'John Doe',
      providerName: 'Bob Jones',
      service: 'Plumbing',
      rating: 4,
      date: 'Apr 5, 2024',
      text: 'Good work, arrived on time and got the job done.',
      isFlagged: false,
    },
    {
      id: 3,
      residentName: 'Mike Johnson',
      providerName: 'Alice Williams',
      service: 'Cleaning',
      rating: 5,
      date: 'Apr 8, 2024',
      text: 'Amazing cleaning service! House looks spotless.',
      isFlagged: false,
    },
    {
      id: 4,
      residentName: 'Emily Davis',
      providerName: 'Charlie Brown',
      service: 'Electrical',
      rating: 2,
      date: 'Apr 10, 2024',
      text: 'Service was okay but took longer than expected.',
      isFlagged: true,
    },
    {
      id: 5,
      residentName: 'Lisa Anderson',
      providerName: 'David Miller',
      service: 'Carpenter',
      rating: 2,
      date: 'Apr 12, 2024',
      text: 'Work quality was poor and had to be redone.',
      isFlagged: true,
    },
    {
      id: 6,
      residentName: 'Tom Wilson',
      providerName: 'Alice Williams',
      service: 'Cleaning',
      rating: 1,
      date: 'Apr 14, 2024',
      text: 'Never showed up for the appointment.',
      isFlagged: true,
    },
  ]);

  // Section 1 - Provider Ratings filters
  const [providerSearch, setProviderSearch] = useState('');
  const [providerRatingFilter, setProviderRatingFilter] = useState('All Ratings');
  const [providerServiceFilter, setProviderServiceFilter] = useState('All Services');
  const [ratingDrop1Open, setRatingDrop1Open] = useState(false);
  const [serviceDrop1Open, setServiceDrop1Open] = useState(false);

  // Section 2 - Reviews filters
  const [reviewSearch, setReviewSearch] = useState('');
  const [reviewRatingFilter, setReviewRatingFilter] = useState('All Ratings');
  const [reviewServiceFilter, setReviewServiceFilter] = useState('All Services');
  const [showFlaggedOnly, setShowFlaggedOnly] = useState(false);
  const [ratingDrop2Open, setRatingDrop2Open] = useState(false);
  const [serviceDrop2Open, setServiceDrop2Open] = useState(false);

  // Refs for outside click detection
  const ratingDrop1Ref = useRef(null);
  const serviceDrop1Ref = useRef(null);
  const ratingDrop2Ref = useRef(null);
  const serviceDrop2Ref = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ratingDrop1Ref.current && !ratingDrop1Ref.current.contains(event.target)) {
        setRatingDrop1Open(false);
      }
      if (serviceDrop1Ref.current && !serviceDrop1Ref.current.contains(event.target)) {
        setServiceDrop1Open(false);
      }
      if (ratingDrop2Ref.current && !ratingDrop2Ref.current.contains(event.target)) {
        setRatingDrop2Open(false);
      }
      if (serviceDrop2Ref.current && !serviceDrop2Ref.current.contains(event.target)) {
        setServiceDrop2Open(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Render stars
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            w={16}
            h={16}
            className={i <= rating ? 'w-4 h-4 fill-yellow-400 text-yellow-400' : 'w-4 h-4 text-gray-200'}
          />
        ))}
      </div>
    );
  };

  // Filter providers
  const filteredProviders = providers.filter((provider) => {
    const matchesSearch = provider.name.toLowerCase().includes(providerSearch.toLowerCase());
    const matchesService =
      providerServiceFilter === 'All Services' || provider.service === providerServiceFilter;
    let matchesRating = true;
    if (providerRatingFilter !== 'All Ratings') {
      const ratingMap = {
        '5 Stars': 5,
        '4 Stars': 4,
        '3 Stars': 3,
        '2 Stars': 2,
        '1 Star': 1,
      };
      const targetRating = ratingMap[providerRatingFilter];
      matchesRating = Math.floor(provider.avgRating) === targetRating;
    }
    return matchesSearch && matchesService && matchesRating;
  });

  // Filter reviews
  const filteredReviews = reviews.filter((review) => {
    if (showFlaggedOnly && !review.isFlagged) return false;
    const matchesSearch = review.residentName.toLowerCase().includes(reviewSearch.toLowerCase()) ||
      review.providerName.toLowerCase().includes(reviewSearch.toLowerCase()) ||
      review.text.toLowerCase().includes(reviewSearch.toLowerCase());
    const matchesService =
      reviewServiceFilter === 'All Services' || review.service === reviewServiceFilter;
    let matchesRating = true;
    if (reviewRatingFilter !== 'All Ratings') {
      const ratingMap = {
        '5 Stars': 5,
        '4 Stars': 4,
        '3 Stars': 3,
        '2 Stars': 2,
        '1 Star': 1,
      };
      const targetRating = ratingMap[reviewRatingFilter];
      matchesRating = review.rating === targetRating;
    }
    return matchesSearch && matchesService && matchesRating;
  });

  // Toggle flag
  const toggleFlag = (reviewId) => {
    setReviews(
      reviews.map((review) =>
        review.id === reviewId ? { ...review, isFlagged: !review.isFlagged } : review
      )
    );
  };

  // Delete review
  const deleteReview = (reviewId) => {
    setReviews(reviews.filter((review) => review.id !== reviewId));
  };

  // Dropdown component
  const CustomDropdown = ({ label, options, value, onChange, isOpen, setIsOpen, dropdownRef }) => (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 bg-white"
      >
        {value}
        <ChevronDown className="w-4 h-4" />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-max">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
            >
              {value === option && <Check className="w-4 h-4 text-blue-500" />}
              {value !== option && <span className="w-4" />}
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const ratingOptions = ['All Ratings', '5 Stars', '4 Stars', '3 Stars', '2 Stars', '1 Star'];
  const serviceOptions = ['All Services', 'Plumbing', 'Cleaning', 'Electrical', 'Carpenter'];
  const flaggedCount = reviews.filter((r) => r.isFlagged).length;

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Flagged Alert Banner */}
        <div className="mx-6 mt-6 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-600">
            {flaggedCount} review{flaggedCount !== 1 ? 's' : ''} flagged for moderation — Review and resolve flagged items below
          </p>
        </div>

        {/* Section 1: Provider Ratings Overview */}
        <div className="mx-6 mt-4 bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Provider Ratings Overview</h2>

          {/* Toolbar */}
          <div className="flex items-center gap-3 mb-5">
            {/* Search */}
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search provider..."
                value={providerSearch}
                onChange={(e) => setProviderSearch(e.target.value)}
                className="w-full bg-gray-100 rounded-xl px-4 py-2 pl-10 text-sm focus:outline-none"
              />
            </div>

            {/* Rating Dropdown 1 */}
            <CustomDropdown
              label="Rating"
              options={ratingOptions}
              value={providerRatingFilter}
              onChange={setProviderRatingFilter}
              isOpen={ratingDrop1Open}
              setIsOpen={setRatingDrop1Open}
              dropdownRef={ratingDrop1Ref}
            />

            {/* Service Dropdown 1 */}
            <CustomDropdown
              label="Service"
              options={serviceOptions}
              value={providerServiceFilter}
              onChange={setProviderServiceFilter}
              isOpen={serviceDrop1Open}
              setIsOpen={setServiceDrop1Open}
              dropdownRef={serviceDrop1Ref}
            />
          </div>

          {/* Provider Table */}
          <div className="w-full text-sm">
            <div className="grid grid-cols-4 border-b border-gray-200 py-3">
              <div className="font-semibold text-gray-800">Provider Name</div>
              <div className="font-semibold text-gray-800">Service</div>
              <div className="font-semibold text-gray-800">Avg Rating</div>
              <div className="font-semibold text-gray-800">Total Reviews</div>
            </div>
            {filteredProviders.length > 0 ? (
              filteredProviders.map((provider) => (
                <div key={provider.id} className="grid grid-cols-4 border-b border-gray-100 py-4 text-gray-700">
                  <div>{provider.name}</div>
                  <div>{provider.service}</div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    {provider.avgRating}
                  </div>
                  <div>{provider.totalReviews} reviews</div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-gray-500">No providers match your filters</div>
            )}
          </div>
        </div>

        {/* Section 2: Resident Reviews & Feedback */}
        <div className="mx-6 mt-4 mb-6 bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Resident Reviews & Feedback</h2>

          {/* Toolbar */}
          <div className="flex items-center gap-3 mb-4">
            {/* Search */}
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search reviews..."
                value={reviewSearch}
                onChange={(e) => setReviewSearch(e.target.value)}
                className="w-full bg-gray-100 rounded-xl px-4 py-2 pl-10 text-sm focus:outline-none"
              />
            </div>

            {/* Rating Dropdown 2 */}
            <CustomDropdown
              label="Rating"
              options={ratingOptions}
              value={reviewRatingFilter}
              onChange={setReviewRatingFilter}
              isOpen={ratingDrop2Open}
              setIsOpen={setRatingDrop2Open}
              dropdownRef={ratingDrop2Ref}
            />

            {/* Service Dropdown 2 */}
            <CustomDropdown
              label="Service"
              options={serviceOptions}
              value={reviewServiceFilter}
              onChange={setReviewServiceFilter}
              isOpen={serviceDrop2Open}
              setIsOpen={setServiceDrop2Open}
              dropdownRef={serviceDrop2Ref}
            />

            {/* Show Flagged Only Button */}
            <button
              onClick={() => setShowFlaggedOnly(!showFlaggedOnly)}
              className={`flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 text-sm cursor-pointer transition ${
                showFlaggedOnly
                  ? 'bg-gray-100 font-medium text-gray-700 border-gray-300'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Flag className="w-4 h-4" />
              Show Flagged Only
            </button>
          </div>

          {/* Review Cards */}
          <div>
            {filteredReviews.length > 0 ? (
              filteredReviews.map((review) => (
                <div
                  key={review.id}
                  className={`rounded-xl p-4 mb-3 ${
                    review.isFlagged
                      ? 'border border-red-300 bg-white'
                      : 'bg-white border border-gray-200'
                  }`}
                >
                  {/* Flagged Badge */}
                  {review.isFlagged && (
                    <div className="bg-red-100 text-red-500 text-xs px-2 py-0.5 rounded-full font-medium mb-2 w-fit">
                      Flagged for moderation
                    </div>
                  )}

                  {/* Top Row: Resident → Provider | Service + Icons */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-800">{review.residentName}</span>
                      <span className="text-gray-600">→</span>
                      <span className="text-gray-600">{review.providerName}</span>
                      <span className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-md font-medium">
                        {review.service}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {!review.isFlagged ? (
                        <>
                          <button
                            onClick={() => toggleFlag(review.id)}
                            className="cursor-pointer transition"
                            title="Flag this review for moderation"
                          >
                            <Flag className="w-4 h-4 text-gray-300 hover:text-red-400" />
                          </button>
                          <button
                            onClick={() => deleteReview(review.id)}
                            className="cursor-pointer transition"
                            title="Delete this review"
                          >
                            <Trash2 className="w-4 h-4 text-red-300 hover:text-red-500" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => toggleFlag(review.id)}
                            className="cursor-pointer transition"
                            title="Unflag this review"
                          >
                            <Flag className="w-4 h-4 text-red-400 hover:text-gray-400 fill-red-400" />
                          </button>
                          <button
                            onClick={() => deleteReview(review.id)}
                            className="cursor-pointer transition"
                            title="Delete this review"
                          >
                            <Trash2 className="w-4 h-4 text-red-400 hover:text-red-600" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Second Row: Stars + Date */}
                  <div className="flex items-center gap-2 mb-2">
                    {renderStars(review.rating)}
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>

                  {/* Third Row: Review Text */}
                  <p className="text-sm text-gray-600">{review.text}</p>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-gray-500">No reviews match your filters</div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RatingsAndReviews;
