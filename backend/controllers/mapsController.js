const axios = require('axios');

// Normalize Google Places Nearby Search results into a concise shape for the frontend.
exports.getNearbyHospitals = async (req, res, next) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ message: 'Latitude and longitude are required.' });
    }

    const latitude = Number(lat);
    const longitude = Number(lng);
    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      return res.status(400).json({ message: 'Latitude and longitude must be valid numbers.' });
    }

    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ message: 'Google Maps API key is not configured.' });
    }

    const params = {
      location: `${latitude},${longitude}`,
      radius: 5000,
      type: 'hospital',
      key: apiKey,
    };

    const response = await axios.get(
      'https://maps.googleapis.com/maps/api/place/nearbysearch/json',
      { params }
    );

    if (response.data.status !== 'OK' && response.data.status !== 'ZERO_RESULTS') {
      return res
        .status(502)
        .json({ message: `Google Places API error: ${response.data.status}` });
    }

    const hospitals = (response.data.results || []).map((place) => {
      const placeId = place.place_id;
      const name = place.name;
      const address = place.vicinity || place.formatted_address || '';
      const rating = typeof place.rating === 'number' ? place.rating : null;
      const userRatingsTotal =
        typeof place.user_ratings_total === 'number' ? place.user_ratings_total : null;
      const openNow =
        place.opening_hours && typeof place.opening_hours.open_now === 'boolean'
          ? place.opening_hours.open_now
          : null;

      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query_place_id=${encodeURIComponent(
        placeId
      )}`;

      return {
        placeId,
        name,
        address,
        rating,
        userRatingsTotal,
        openNow,
        location: {
          lat: place.geometry && place.geometry.location ? place.geometry.location.lat : null,
          lng: place.geometry && place.geometry.location ? place.geometry.location.lng : null,
        },
        googleMapsUrl,
      };
    });

    return res.json({
      center: { lat: latitude, lng: longitude },
      hospitals,
    });
  } catch (err) {
    return next(err);
  }
};

