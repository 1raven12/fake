import { SHOP_STAGES } from "../progression";

type ShopSceneProps = {
  stageIndex: number;
  dimmed?: boolean;
};

function ShopScene({ stageIndex, dimmed = false }: ShopSceneProps) {
  const stage = SHOP_STAGES[stageIndex];

  return (
    <div className={`shop-scene stage-${stageIndex}${dimmed ? " dimmed" : ""}`} role="img" aria-label={`Dükkan aşaması: ${stage.name}`}>
      <div className="shop-scene__sky">
        <div className="shop-scene__moon" />
        <div className="shop-scene__star star-1" />
        <div className="shop-scene__star star-2" />
        <div className="shop-scene__star star-3" />
      </div>

      <div className="shop-scene__stage-wrap">
        {stageIndex === 0 && (
          <div className="scene-empty-lot">
            <div className="lot-sign">
              <span>YAKINDA</span>
            </div>
            <div className="lot-grass" />
          </div>
        )}

        {stageIndex === 1 && (
          <div className="scene-cart">
            <div className="cart-umbrella" />
            <div className="cart-body">
              <div className="cart-wheel" />
              <div className="cart-wheel wheel-2" />
            </div>
          </div>
        )}

        {stageIndex === 2 && (
          <div className="scene-kiosk">
            <div className="kiosk-roof" />
            <div className="kiosk-body">
              <div className="kiosk-window" />
            </div>
          </div>
        )}

        {stageIndex === 3 && (
          <div className="scene-storefront">
            <div className="storefront-roof" />
            <div className="storefront-body">
              <div className="storefront-door" />
              <div className="storefront-window" />
            </div>
          </div>
        )}

        {stageIndex === 4 && (
          <div className="scene-storefront neon">
            <div className="neon-sign">
              <span>DÜKKAN</span>
            </div>
            <div className="storefront-roof" />
            <div className="storefront-body">
              <div className="storefront-door" />
              <div className="storefront-window lit" />
            </div>
          </div>
        )}

        {stageIndex === 5 && (
          <div className="scene-building">
            <div className="neon-sign small">
              <span>DÜKKAN</span>
            </div>
            <div className="building-floor floor-2">
              <div className="building-window lit" />
              <div className="building-window lit" />
            </div>
            <div className="building-floor floor-1">
              <div className="storefront-door" />
              <div className="building-window lit" />
            </div>
          </div>
        )}

        {stageIndex === 6 && (
          <div className="scene-building rooftop">
            <div className="rooftop-terrace">
              <div className="rooftop-light" />
              <div className="rooftop-light" />
              <div className="rooftop-light" />
            </div>
            <div className="neon-sign small">
              <span>DÜKKAN</span>
            </div>
            <div className="building-floor floor-2">
              <div className="building-window lit" />
              <div className="building-window lit" />
            </div>
            <div className="building-floor floor-1">
              <div className="storefront-door" />
              <div className="building-window lit" />
            </div>
          </div>
        )}

        {stageIndex === 7 && (
          <div className="scene-building popular">
            <div className="rooftop-terrace">
              <div className="rooftop-light" />
              <div className="rooftop-light" />
              <div className="rooftop-light" />
            </div>
            <div className="neon-sign small">
              <span>DÜKKAN</span>
            </div>
            <div className="building-floor floor-2">
              <div className="building-window lit" />
              <div className="building-window lit" />
            </div>
            <div className="building-floor floor-1">
              <div className="storefront-door" />
              <div className="building-window lit" />
            </div>
            <div className="queue">
              <div className="queue-person" />
              <div className="queue-person" />
              <div className="queue-person" />
              <div className="queue-person" />
            </div>
          </div>
        )}

        {stageIndex === 8 && (
          <div className="scene-building iconic">
            <div className="rooftop-terrace wide">
              <div className="rooftop-light" />
              <div className="rooftop-light" />
              <div className="rooftop-light" />
              <div className="rooftop-light" />
            </div>
            <div className="neon-sign big">
              <span>KENDİ DÜKKÂNIN</span>
            </div>
            <div className="building-floor floor-3">
              <div className="building-window lit" />
              <div className="building-window lit" />
              <div className="building-window lit" />
            </div>
            <div className="building-floor floor-2 wide">
              <div className="building-window lit" />
              <div className="building-window lit" />
              <div className="building-window lit" />
            </div>
            <div className="building-floor floor-1 wide">
              <div className="storefront-door" />
              <div className="building-window lit" />
              <div className="building-window lit" />
            </div>
            <div className="queue">
              <div className="queue-person" />
              <div className="queue-person" />
              <div className="queue-person" />
              <div className="queue-person" />
              <div className="queue-person" />
            </div>
          </div>
        )}
      </div>

      <div className="shop-scene__ground" />
    </div>
  );
}

export default ShopScene;
