class UserProfile {
  constructor() {
    this.currentUser = {
      id: '',
      name: 'Guest Traveler',
      avatar: 'assets/default-avatar.jpg',
      respectPoints: 0,
      savedPlaces: [],       // Array of place IDs with metadata
      travelHistory: [],     // Array of visit records
      preferences: {
        travelStyle: '',
        interests: []
      }
    };
    this.loadUser();
  }

  loadUser() {
    const savedUser = localStorage.getItem('discoverNepalUser');
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
    } else {
      this.createNewUser();
    }
    this.updateUI();
  }

  createNewUser() {
    this.currentUser = {
      id: 'user_' + Math.random().toString(36).substr(2, 9),
      name: 'Guest Traveler',
      avatar: 'assets/default-avatar.jpg',
      respectPoints: 0,
      savedPlaces: [],
      travelHistory: [],
      preferences: {
        travelStyle: '',
        interests: []
      },
      createdAt: new Date().toISOString()
    };
    this.saveUser();
  }

  // SAVE PLACE with metadata
  savePlace(destination) {
    if (!this.currentUser.savedPlaces.some(p => p.id === destination.id)) {
      this.currentUser.savedPlaces.push({
        id: destination.id,
        name: destination.name,
        region: destination.region,
        image: destination.image,
        savedAt: new Date().toISOString(),
        notes: ''
      });
      this.addPoints(10); // Points for saving
      this.saveUser();
      return true;
    }
    return false;
  }

  // ADD TRAVEL HISTORY with duration
  addToHistory(destination, durationDays, visitDate = new Date()) {
    const visit = {
      id: destination.id,
      name: destination.name,
      date: visitDate.toISOString(),
      duration: durationDays,
      pointsEarned: destination.respectPoints,
      experience: '', // User can add notes later
      companions: []  // Can track who they traveled with
    };
    
    this.currentUser.travelHistory.unshift(visit); // Newest first
    this.addPoints(destination.respectPoints);
    this.saveUser();
  }

  // REMOVE SAVED PLACE
  removeSavedPlace(placeId) {
    this.currentUser.savedPlaces = this.currentUser.savedPlaces.filter(
      place => place.id !== placeId
    );
    this.saveUser();
  }

  // UPDATE VISIT DETAILS
  updateVisit(visitId, updates) {
    const visit = this.currentUser.travelHistory.find(v => v.id === visitId);
    if (visit) {
      Object.assign(visit, updates);
      this.saveUser();
    }
  }

  // GETTERS
  getSavedPlaces() {
    return [...this.currentUser.savedPlaces].reverse(); // Newest saves first
  }

  getTravelHistory() {
    return [...this.currentUser.travelHistory]; // Already sorted by date
  }

  // HELPER METHODS
  addPoints(points) {
    this.currentUser.respectPoints += points;
    this.updateUI();
  }

  saveUser() {
    localStorage.setItem('discoverNepalUser', JSON.stringify(this.currentUser));
  }

  updateUI() {
    document.getElementById('username').textContent = this.currentUser.name;
    document.getElementById('respect-points').textContent = this.currentUser.respectPoints;
    document.getElementById('user-avatar').src = this.currentUser.avatar;
  }
}