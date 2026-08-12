import { useMemo, useState } from "react";
import type { GeneratedMenuItem, GeneratedRestaurant } from "../data/restaurantGenerator";
import { searchCatalog } from "../data/restaurantGenerator";
import { UMBRELLA_CATEGORIES, getRestaurantsForSubcategory, getRestaurantsForUmbrella, getWorldTourPicks, pickSurpriseRestaurant } from "../data/umbrellaCategories";
import {
  ADD_TO_CRISIS_BASKET_LABEL,
  FICTIONAL_RESTAURANT_NOTE,
  MARKETPLACE_DISCLAIMER,
  MARKETPLACE_SEARCH_PLACEHOLDER,
  SHOW_MORE_LABEL,
  SURPRISE_ME_LABEL,
  WORLD_TOUR_TITLE,
  getWorldTourLine,
} from "../copy";

const PAGE_SIZE = 12;

type MarketplaceProps = {
  cartQuantities: Record<string, number>;
  onSetItemQuantity: (restaurant: GeneratedRestaurant, item: GeneratedMenuItem, quantity: number) => void;
  cartItemCount: number;
  cartTotalTL: number;
  onReviewCart: () => void;
};

function RestaurantCard({ restaurant, onOpen }: { restaurant: GeneratedRestaurant; onOpen: () => void }) {
  return (
    <button type="button" className="restaurant-card" onClick={onOpen}>
      <span className="restaurant-card__name">{restaurant.name}</span>
      <span className="restaurant-card__breadcrumb">{restaurant.breadcrumbTR}</span>
      <div className="restaurant-card__tags">
        {restaurant.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="chip chip--tag">
            {tag}
          </span>
        ))}
      </div>
      <span className="restaurant-card__price">
        {restaurant.priceRangeTL[0]}–{restaurant.priceRangeTL[1]} TL
      </span>
    </button>
  );
}

function RestaurantDetail({
  restaurant,
  cartQuantities,
  onSetItemQuantity,
  onBack,
}: {
  restaurant: GeneratedRestaurant;
  cartQuantities: Record<string, number>;
  onSetItemQuantity: (restaurant: GeneratedRestaurant, item: GeneratedMenuItem, quantity: number) => void;
  onBack: () => void;
}) {
  const sections = restaurant.menuSections;

  return (
    <div className="restaurant-detail">
      <button type="button" className="btn btn-ghost btn-small" onClick={onBack}>
        ← Pazara Dön
      </button>
      <h2 className="screen-title">{restaurant.name}</h2>
      <p className="screen-subtitle">{restaurant.breadcrumbTR}</p>
      <p className="fictional-note">{FICTIONAL_RESTAURANT_NOTE}</p>

      {sections.map((section) => (
        <div className="menu-section" key={section}>
          <h3 className="menu-section__title">{section}</h3>
          {restaurant.menu
            .filter((item) => item.section === section)
            .map((item) => {
              const qty = cartQuantities[item.id] ?? 0;
              return (
                <div className="menu-item-row" key={item.id}>
                  <div className="menu-item-row__info">
                    <span className="menu-item-row__name">
                      {item.name} {item.isPopular && <span className="popular-badge">★ Popüler</span>}
                    </span>
                    <span className="menu-item-row__description">{item.description}</span>
                    <span className="menu-item-row__price">{item.price} TL</span>
                  </div>
                  {qty === 0 ? (
                    <button type="button" className="btn btn-secondary btn-small" onClick={() => onSetItemQuantity(restaurant, item, 1)}>
                      Sepete Ekle
                    </button>
                  ) : (
                    <div className="quantity-stepper">
                      <button type="button" onClick={() => onSetItemQuantity(restaurant, item, qty - 1)} aria-label={`${item.name} azalt`}>
                        −
                      </button>
                      <span>{qty}</span>
                      <button type="button" onClick={() => onSetItemQuantity(restaurant, item, qty + 1)} aria-label={`${item.name} artır`}>
                        +
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      ))}
    </div>
  );
}

function Marketplace({ cartQuantities, onSetItemQuantity, cartItemCount, cartTotalTL, onReviewCart }: MarketplaceProps) {
  const [query, setQuery] = useState("");
  const [activeUmbrellaId, setActiveUmbrellaId] = useState<string | null>(null);
  const [activeSubcategoryId, setActiveSubcategoryId] = useState<string | null>(null);
  const [activeRestaurant, setActiveRestaurant] = useState<GeneratedRestaurant | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const worldTourPicks = useMemo(() => getWorldTourPicks(5), []);
  const activeUmbrella = UMBRELLA_CATEGORIES.find((u) => u.id === activeUmbrellaId);

  const restaurantList = useMemo(() => {
    if (query.trim().length > 0) return searchCatalog(query);
    if (activeUmbrellaId && activeSubcategoryId) return getRestaurantsForSubcategory(activeUmbrellaId, activeSubcategoryId);
    if (activeUmbrellaId) return getRestaurantsForUmbrella(activeUmbrellaId);
    return getRestaurantsForUmbrella("populer");
  }, [query, activeUmbrellaId, activeSubcategoryId]);

  function openRestaurant(restaurant: GeneratedRestaurant) {
    setActiveRestaurant(restaurant);
  }

  function handleSurpriseMe() {
    setActiveRestaurant(pickSurpriseRestaurant());
  }

  function selectUmbrella(id: string) {
    setActiveUmbrellaId((prev) => (prev === id ? null : id));
    setActiveSubcategoryId(null);
    setVisibleCount(PAGE_SIZE);
  }

  function selectSubcategory(id: string) {
    setActiveSubcategoryId((prev) => (prev === id ? null : id));
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="marketplace">
      {activeRestaurant ? (
        <RestaurantDetail
          restaurant={activeRestaurant}
          cartQuantities={cartQuantities}
          onSetItemQuantity={onSetItemQuantity}
          onBack={() => setActiveRestaurant(null)}
        />
      ) : (
        <>
          <p className="marketplace-disclaimer">{MARKETPLACE_DISCLAIMER}</p>

          <input
            type="text"
            className="marketplace-search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder={MARKETPLACE_SEARCH_PLACEHOLDER}
            aria-label="Pazarda ara"
          />

          {query.trim().length === 0 && (
            <>
              <div className="world-tour">
                <h3 className="menu-section__title">{WORLD_TOUR_TITLE}</h3>
                <div className="world-tour__list">
                  {worldTourPicks.map(
                    (pick) =>
                      pick.restaurant && (
                        <button type="button" key={pick.nodeId} className="world-tour__chip" onClick={() => openRestaurant(pick.restaurant!)}>
                          {getWorldTourLine(pick.labelTR)}
                        </button>
                      ),
                  )}
                </div>
              </div>

              <button type="button" className="btn btn-secondary" onClick={handleSurpriseMe}>
                {SURPRISE_ME_LABEL}
              </button>

              <div className="umbrella-chips">
                {UMBRELLA_CATEGORIES.map((umbrella) => (
                  <button
                    key={umbrella.id}
                    type="button"
                    className={`chip chip--umbrella ${activeUmbrellaId === umbrella.id ? "active" : ""}`}
                    onClick={() => selectUmbrella(umbrella.id)}
                  >
                    {umbrella.labelTR}
                  </button>
                ))}
              </div>

              {activeUmbrella && activeUmbrella.subcategories.length > 0 && (
                <div className="umbrella-chips umbrella-chips--sub">
                  {activeUmbrella.subcategories.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      className={`chip chip--sub ${activeSubcategoryId === sub.id ? "active" : ""}`}
                      onClick={() => selectSubcategory(sub.id)}
                    >
                      {sub.labelTR}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          <div className="restaurant-grid">
            {restaurantList.slice(0, visibleCount).map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} onOpen={() => openRestaurant(restaurant)} />
            ))}
          </div>

          {restaurantList.length === 0 && <p className="empty-state">Bu kategoride kurgusal restoran bulunamadı. Başka bir kategori dene.</p>}

          {restaurantList.length > visibleCount && (
            <button type="button" className="btn btn-secondary" onClick={() => setVisibleCount((v) => v + PAGE_SIZE)}>
              {SHOW_MORE_LABEL}
            </button>
          )}
        </>
      )}

      {cartItemCount > 0 && (
        <div className="marketplace-cart-bar">
          <span>
            {cartItemCount} ürün · {cartTotalTL} TL
          </span>
          <button type="button" className="btn btn-primary" onClick={onReviewCart}>
            {ADD_TO_CRISIS_BASKET_LABEL}
          </button>
        </div>
      )}
    </div>
  );
}

export default Marketplace;
