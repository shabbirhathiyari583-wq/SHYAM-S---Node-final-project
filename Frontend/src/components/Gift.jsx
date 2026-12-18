import React from "react";
import { Link } from "react-router-dom";
import "../ui/Gift.css";

const gifts = [
    {
        id: "beauty",
        title: "Beauty Must-Haves",
        image: "/images/gift/banner-1.webp",
        to: "/collection",
        className: "gift-beauty",
    },
    {
        id: "summer",
        title: "Trendy Summer",
        image: "/images/gift/banner_2.webp",
        to: "/collection",
        className: "gift-summer",
    },
    {
        id: "electronics",
        title: "Top Electronics Deals Picks",
        image: "/images/gift/banner_3.webp",
        to: "/collection",
        className: "gift-electronics",
    },
];

const kids = {
    title: "50% Off Select Baby Clothing",
    image: "/images/gift/banner_4.webp",
    to: "/collection",
};

function Gift() {
    return (
        <section className="gift-section">
            <div className="container">
                <h2 className="gift-heading">Find the perfect gift</h2>

                <div className="gift-grid">
                    {gifts.map((gift) => (
                        <Link
                            to={gift.to}
                            key={gift.id}
                            className={`gift-tile ${gift.className}`}
                        >
                            <img src={gift.image} alt={gift.title} loading="lazy" />
                            <span className="gift-label">{gift.title}</span>
                        </Link>
                    ))}

                    <Link to={kids.to} className="gift-tile gift-kids">
                        <img src={kids.image} alt={kids.title} loading="lazy" />
                        <span className="gift-caption">{kids.title}</span>
                    </Link>

                </div>

            </div>
        </section>
    );
}

export default Gift;