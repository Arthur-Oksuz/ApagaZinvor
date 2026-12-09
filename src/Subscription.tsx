
import "./css/Subscription.css";

const subscriptions = [
  {
    name: "Starter",
    price: "€4.99",
    description: "A simple way to support our community.",
    features: [
      "Support Armenian heritage",
      "Community updates",
      "Membership recognition",
    ],
    style: "starter",
  },
  {
    name: "Premium",
    price: "€9.99",
    description: "For those who want to be more involved.",
    features: [
      "Everything in Starter",
      "Premium community updates",
      "Access to member content",
    ],
    style: "premium",
  },
  {
    name: "Ultimate",
    price: "€19.99",
    description: "For dedicated supporters of our future.",
    features: [
      "Everything in Premium",
      "Ultimate member recognition",
      "Support for future initiatives",
    ],
    style: "ultimate",
  },
];

export function Subscription() {
  return (
    <div className="subscription-grid">
      {subscriptions.map((subscription) => (
        <article
          className={`subscription-card ${subscription.style}`}
          key={subscription.name}
        >
          {subscription.name === "Premium" && (
            <span className="popular-label">MOST POPULAR</span>
          )}

          <span className="subscription-plan">
            {subscription.name}
          </span>

          <h3>{subscription.price}</h3>
          <span className="subscription-period">per month</span>

          <p className="subscription-description">
            {subscription.description}
          </p>

          <div className="subscription-divider" />

          <ul>
            {subscription.features.map((feature) => (
              <li key={feature}>
                <span className="feature-check" aria-hidden="true">
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <a href="/register" className="subscription-button">
            Choose {subscription.name}
            <span aria-hidden="true">↗</span>
          </a>
        </article>
      ))}
    </div>
  );
}
