import React, { createContext, useContext, useReducer } from 'react';

const TravelContext = createContext();

const initialState = {
  // User authentication
  user: null,
  isAuthenticated: false,
  
  // Destinations (now includes monuments/museums)
  destinations: [
    {
      id: 1,
      name: 'Taj Mahal',
      hindiName: 'ताज महल',
      image: '/TAJ MAHAL.jpg',
      description: 'The iconic white marble mausoleum, a UNESCO World Heritage Site and one of the Seven Wonders of the World',
      location: 'Agra, Uttar Pradesh',
      duration: '2-3 hours',
      bestTime: 'October - March',
      basePrice: 250,
      type: 'monument',
      highlights: ['Main Mausoleum', 'Gardens', 'Mosque', 'Museum'],
      culturalSignificance: 'Mughal architecture, symbol of love, UNESCO World Heritage'
    },
    {
      id: 2,
      name: 'Red Fort',
      hindiName: 'लाल किला',
      image: '/red fort.jpg',
      description: 'Historic fort complex that served as the main residence of Mughal emperors',
      location: 'Delhi',
      duration: '2-4 hours',
      bestTime: 'October - March',
      basePrice: 200,
      type: 'monument',
      highlights: ['Diwan-i-Aam', 'Diwan-i-Khas', 'Museum', 'Light Show'],
      culturalSignificance: 'Mughal architecture, Independence Day celebrations, UNESCO World Heritage'
    },
    {
      id: 3,
      name: 'Hawa Mahal',
      hindiName: 'हवा महल',
      image: '/HAWA MAHAL.jpg',
      description: 'The Palace of Winds - a stunning five-story palace with 953 windows',
      location: 'Jaipur, Rajasthan',
      duration: '1-2 hours',
      bestTime: 'October - March',
      basePrice: 150,
      type: 'monument',
      highlights: ['Palace Facade', 'Museum', 'City Views', 'Architecture'],
      culturalSignificance: 'Rajasthani architecture, royal heritage, pink city symbol'
    },
    {
      id: 4,
      name: 'Kerala Backwaters',
      hindiName: 'केरल बैकवाटर',
      image: '/KERELA.jpg',
      description: 'A network of brackish lagoons and lakes lying parallel to the Arabian Sea coast',
      location: 'Kerala',
      duration: '4-6 hours',
      bestTime: 'September - March',
      basePrice: 300,
      type: 'natural',
      highlights: ['Houseboat Cruise', 'Village Life', 'Bird Watching', 'Sunset Views'],
      culturalSignificance: 'Traditional lifestyle, biodiversity, sustainable tourism'
    },
    {
      id: 5,
      name: 'Udaipur City Palace',
      hindiName: 'उदयपुर सिटी पैलेस',
      image: '/Udaipur.jpg',
      description: 'A magnificent palace complex on the banks of Lake Pichola',
      location: 'Udaipur, Rajasthan',
      duration: '2-3 hours',
      bestTime: 'October - March',
      basePrice: 200,
      type: 'monument',
      highlights: ['Palace Museum', 'Crystal Gallery', 'Lake Views', 'Architecture'],
      culturalSignificance: 'Rajput architecture, royal heritage, lake city beauty'
    }
  ],
  selectedDestinations: [],
  itinerary: [],
  bookings: []
};

const travelReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true
      };
    
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false
      };
    
    case 'REGISTER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true
      };
    
    case 'ADD_TO_ITINERARY':
      return {
        ...state,
        selectedDestinations: [...state.selectedDestinations, action.payload],
        itinerary: [...state.itinerary, {
          id: Date.now(),
          destination: action.payload,
          startDate: '',
          endDate: '',
          activities: [],
          notes: ''
        }]
      };
    
    case 'REMOVE_FROM_ITINERARY':
      return {
        ...state,
        selectedDestinations: state.selectedDestinations.filter(dest => dest.id !== action.payload),
        itinerary: state.itinerary.filter(item => item.destination.id !== action.payload)
      };
    
    case 'UPDATE_ITINERARY_ITEM':
      return {
        ...state,
        itinerary: state.itinerary.map(item =>
          item.id === action.payload.id ? { ...item, ...action.payload.updates } : item
        )
      };
    
    case 'ADD_BOOKING':
      return {
        ...state,
        bookings: [...state.bookings, action.payload]
      };
    
    case 'UPDATE_BOOKING':
      return {
        ...state,
        bookings: state.bookings.map(booking =>
          booking.id === action.payload.id ? action.payload : booking
        )
      };
    
    case 'ADD_CUSTOM_DESTINATION':
      return {
        ...state,
        destinations: [...state.destinations, action.payload]
      };
    
    default:
      return state;
  }
};

export const TravelProvider = ({ children }) => {
  const [state, dispatch] = useReducer(travelReducer, initialState);

  const login = (user) => {
    dispatch({ type: 'LOGIN', payload: user });
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const register = (user) => {
    dispatch({ type: 'REGISTER', payload: user });
  };

  const addToItinerary = (destination) => {
    if (!state.selectedDestinations.find(dest => dest.id === destination.id)) {
      dispatch({ type: 'ADD_TO_ITINERARY', payload: destination });
    }
  };

  const removeFromItinerary = (destinationId) => {
    dispatch({ type: 'REMOVE_FROM_ITINERARY', payload: destinationId });
  };

  const updateItineraryItem = (id, updates) => {
    dispatch({ type: 'UPDATE_ITINERARY_ITEM', payload: { id, updates } });
  };

  const addBooking = (booking) => {
    dispatch({ type: 'ADD_BOOKING', payload: booking });
  };

  const updateBooking = (booking) => {
    dispatch({ type: 'UPDATE_BOOKING', payload: booking });
  };

  const addCustomDestination = (destination) => {
    dispatch({ type: 'ADD_CUSTOM_DESTINATION', payload: destination });
  };

  const value = {
    ...state,
    login,
    logout,
    register,
    addToItinerary,
    removeFromItinerary,
    updateItineraryItem,
    addBooking,
    updateBooking,
    addCustomDestination
  };

  return (
    <TravelContext.Provider value={value}>
      {children}
    </TravelContext.Provider>
  );
};

export const useTravel = () => {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error('useTravel must be used within a TravelProvider');
  }
  return context;
};
