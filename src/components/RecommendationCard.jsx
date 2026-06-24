import ComfortFeatureSummary from "./ComfortFeatureSummary";
import {
  formatComfortRecommendationLabel,
  getComfortRecommendation,
} from "../utils/comfortScore";

function getUvLabel(uv) {
  if (uv == null) return "Unavailable";
  if (uv <= 2) return "Low";
  if (uv <= 5) return "Moderate";
  if (uv <= 7) return "High";
  if (uv <= 10) return "Very High";
  return "Extreme";
}

function RecommendationCard({ recommendation }) {
  if (!recommendation) return null;

  const comfortRecommendation = getComfortRecommendation(
    recommendation.comfortScore
  );

  return (
    <section
      className="section recommendation-section"
      id="recommendation"
    >
      <div className="section-heading recommendation-heading">
        <div>
          <span className="small-label">Recommended result</span>
          <h2>Best Place to Go Now</h2>
        </div>
        <span>Based on weather, comfort, and your selected activity</span>
      </div>

      <div
        className={`recommendation-card recommendation-highlight recommendation-${comfortRecommendation.tone}`}
      >
        <div className="recommendation-top-row">
          <div>
            <span className="small-label">Best Recommendation</span>
            <h2>{recommendation.place.name}</h2>
            <p>{recommendation.place.address}</p>
          </div>

          <div className="recommendation-score-box">
            <span>Comfort Score</span>
            <strong>{Math.round(recommendation.comfortScore)}/100</strong>
          </div>
        </div>

        <div className="badge-row">
          <span className="badge badge-green">
            {recommendation.place.category}
          </span>

          <span className={`badge badge-${comfortRecommendation.tone}`}>
            {formatComfortRecommendationLabel(recommendation.comfortScore)}
          </span>

          {recommendation.weather?.uvIndex != null && (
            <span className="badge badge-blue">
              UV {recommendation.weather.uvIndex} (
              {getUvLabel(recommendation.weather.uvIndex)})
            </span>
          )}
        </div>

        <div className="recommendation-explanation-box">
          <strong>Why this place?</strong>
          <p>{comfortRecommendation.summary}</p>
          <p>{recommendation.suitabilityReason}</p>
        </div>

        <div className="place-link-row">
          <a
            href={getGoogleMapsUrl(
              recommendation.place.lat,
              recommendation.place.lng
            )}
            target="_blank"
            rel="noreferrer"
          >
            Open in Google Maps
          </a>

          <a
            href={getAppleMapsUrl(
              recommendation.place.lat,
              recommendation.place.lng
            )}
            target="_blank"
            rel="noreferrer"
          >
            Open in Apple Maps
          </a>
        </div>

        <ComfortFeatureSummary item={recommendation} />
      </div>
    </section>
  );
}

function getGoogleMapsUrl(lat, lng) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

function getAppleMapsUrl(lat, lng) {
  return `https://maps.apple.com/?q=${lat},${lng}`;
}

export default RecommendationCard;