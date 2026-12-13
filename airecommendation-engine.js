class AIRecommender {
    constructor() {
        // Load destinations data with null checks
        this.destinations = (window.destinationsData && window.destinationsData.destinations) || [];
        this.experiences = (window.destinationsData && window.destinationsData.experiences) || [];
    }

    getRecommendations(userProfile) {
        if (!userProfile) return [];
        
        let results = this.destinations.map(destination => {
            let score = 0;
            
            // Match travel style (+50)
            if (userProfile.travelStyle) {
                if (destination.aiTags?.includes(userProfile.travelStyle.toLowerCase())) {
                    score += 50;
                } else if (destination.type === userProfile.travelStyle) {
                    score += 50;
                }
            }

            // Match interests (+30 for each match)
            if (userProfile.interests?.length > 0) {
                userProfile.interests.forEach(interest => {
                    const matchHighlight = destination.highlights?.some(h => h.toLowerCase().includes(interest.toLowerCase()));
                    const matchTag = destination.aiTags?.some(t => t.toLowerCase().includes(interest.toLowerCase()));
                    if (matchHighlight || matchTag) {
                        score += 30;
                    }
                });
            }

            // Match duration exactly based on user freeform input (+25 target match, +10 for close flex match)
            if (userProfile.duration) {
                const requestedDuration = parseInt(userProfile.duration) || 0;
                const matchDur = destination.duration.match(/\d+/);
                const destDur = matchDur ? parseInt(matchDur[0]) : 0;
                
                if (requestedDuration === destDur) {
                    score += 25;
                } else if (Math.abs(requestedDuration - destDur) <= 4) {
                    score += 10;
                }
            }
            
            return { ...destination, matchScore: score };
        });

        // Always sort by match score first, then respect points
        results.sort((a, b) => {
            if (b.matchScore !== a.matchScore) {
                return b.matchScore - a.matchScore;
            }
            return (b.respectPoints || 0) - (a.respectPoints || 0);
        });

        // Drop destinations with 0 points if ANY filters were applied, strictly generating varied results
        const hasFilters = userProfile.travelStyle || (userProfile.interests && userProfile.interests.length > 0) || userProfile.duration;
        let finalResults = hasFilters ? results.filter(r => r.matchScore > 0) : results;
        
        return finalResults.slice(0, 5);
    }
}

// Safer global availability check
if (typeof window !== 'undefined' && !window.AIRecommender) {
    window.AIRecommender = AIRecommender;
}

document.addEventListener('DOMContentLoaded', () => {
    // Get the form from the primary ai-demo container (not the first broken one)
    const form = document.querySelector('.ai-form #recommendation-form') || document.getElementById('recommendation-form');
    const resultsContainer = document.getElementById('recommendations-container');
    
    if (form && resultsContainer && window.destinationsData) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const travelStyle = document.getElementById('travel-style').value;
            const duration = document.getElementById('travel-duration').value;
            
            const interestCheckboxes = document.querySelectorAll('input[name="interests"]:checked');
            const interests = Array.from(interestCheckboxes).map(cb => cb.value);
            
            const userProfile = {
                travelStyle: travelStyle,
                duration: duration,
                interests: interests
            };
            
            const recommender = new AIRecommender();
            const results = recommender.getRecommendations(userProfile);
            
            renderRecommendations(results);
        });
    }

    function renderRecommendations(destinations) {
        if (!destinations || destinations.length === 0) {
            resultsContainer.innerHTML = `
                <div class="empty-state" style="text-align: center; padding: 4rem; background: #fff; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
                    <i class="fas fa-search-location" style="font-size: 4rem; color: #e9ecef; margin-bottom: 1.5rem;"></i>
                    <h3 style="color: #343a40; margin-bottom: 0.5rem; font-size:1.5rem;">No Matches Found</h3>
                    <p style="color: #6c757d; font-size:1.1rem;">Try adjusting your preferences to discover hidden gems!</p>
                </div>
            `;
            return;
        }
        
        resultsContainer.innerHTML = '';
        destinations.forEach((dest, index) => {
            const animationDelay = index * 0.1;
            const card = document.createElement('div');
            card.className = 'premium-destination-card';
            card.style.animationDelay = `${animationDelay}s`;
            
            // Inject a unique, consistent premium placeholder image for every single destination using its name as the seed
            const imageUrl = dest.image ? (dest.image.startsWith('http') ? dest.image : `assets/${dest.image}`) : `https://picsum.photos/seed/${encodeURIComponent(dest.name)}/1000/500`;
            
            card.innerHTML = `
                <div class="pdc-image-header" style="background-image: url('${imageUrl}');">
                    <div class="pdc-badge-top">
                        <i class="fas fa-star" style="color: #FFD700;"></i> ${dest.matchScore ? dest.matchScore + ' Match Score' : 'Top Choice'}
                    </div>
                    <div class="pdc-title-area">
                        <h4>${dest.name}</h4>
                        <p><i class="fas fa-map-marker-alt"></i> ${dest.region}</p>
                    </div>
                </div>
                
                <div class="pdc-body">
                    <div class="pdc-stats-row">
                        <span class="pdc-stat"><i class="fas fa-clock" style="color: var(--primary-green);"></i> ${dest.duration || 'Flexible'}</span>
                        <span class="pdc-stat"><i class="fas fa-hiking" style="color: var(--primary-green);"></i> ${dest.difficulty || 'Moderate'}</span>
                        <span class="pdc-stat pdc-stat-bold"><i class="fas fa-medal"></i> +${dest.respectPoints || 0} pts</span>
                    </div>
                    
                    <p class="pdc-desc">${dest.description}</p>
                    
                    ${dest.history ? `
                    <div class="pdc-info-block history">
                        <h5 class="pdc-info-title history"><i class="fas fa-landmark"></i> Historical Context</h5>
                        <p class="pdc-info-text">${dest.history}</p>
                    </div>` : ''}
                    
                    ${dest.localFood ? `
                    <div class="pdc-info-block food">
                        <h5 class="pdc-info-title food"><i class="fas fa-utensils"></i> Local Cuisine</h5>
                        <p class="pdc-info-text">${dest.localFood}</p>
                    </div>` : ''}
                    
                    <div class="pdc-tags">
                        ${(dest.highlights || []).map(h => `<span class="pdc-tag">#${h}</span>`).join('')}
                    </div>
                </div>
            `;
            
            if (!document.getElementById('card-animations')) {
                const style = document.createElement('style');
                style.id = 'card-animations';
                style.innerHTML = `
                    @keyframes slideUp {
                        from { opacity: 0; transform: translateY(30px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                `;
                document.head.appendChild(style);
            }
            
            resultsContainer.appendChild(card);
        });
    }
});