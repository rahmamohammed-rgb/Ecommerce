import './Home.css';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    return (
        <main className="hero">
            <div className="tint"></div>

            <section className="copy">
                <p className="chip">New arrivals · Free delivery over 500 EGP</p>
                <h1>
                    Décor That
                    <br />
                    <span>Transforms</span>
                    <br />
                    Your Space
                </h1>
                <p className="sub">
                    Hand-picked furniture, wall art and accessories at honest prices, delivered to your door in 3–5 days.
                </p>
                <div className="actions">
                    <button className="pill big" onClick={() => navigate('/Products')}>
                        Shop Collection{' '}
                        <svg viewBox="0 0 24 24">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </button>
                    <button className="deals" onClick={() => navigate('/Offers')}>
                        <i>
                            <svg viewBox="0 0 24 24">
                                <path d="M3 12V4h8l10 10-8 8z" />
                                <circle cx="7.5" cy="8.5" r="1" />
                            </svg>
                        </i>
                        Today’s Deals
                    </button>
                </div>
            </section>

            <div className="stats">
                <div>
                    <svg viewBox="0 0 24 24">
                        <rect x="3" y="4" width="18" height="16" rx="2" />
                        <path d="M3 9h18M9 14h6" />
                    </svg>
                    <strong>2,000+</strong>
                    <small>Products</small>
                </div>
                <div>
                    <svg viewBox="0 0 24 24">
                        <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
                    </svg>
                    <strong>98%</strong>
                    <small>Happy customers</small>
                </div>
                <div>
                    <svg viewBox="0 0 24 24">
                        <path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5" />
                    </svg>
                    <strong>14 Days</strong>
                    <small>Easy returns</small>
                </div>
            </div>
        </main>
    );
}