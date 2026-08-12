import { useState } from "react";
import { DATA_LOCAL_EXPLANATION } from "../copy";

type SettingsProps = {
  onResetData: () => void;
};

function Settings({ onResetData }: SettingsProps) {
  const [confirming, setConfirming] = useState(false);

  function handleResetClick() {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    onResetData();
    setConfirming(false);
  }

  return (
    <div className="screen settings-screen">
      <h1 className="screen-title">Ayarlar</h1>

      <p className="settings-explanation">{DATA_LOCAL_EXPLANATION}</p>

      <div className="settings-danger-zone">
        <h2 className="event-card__title">Verileri Sıfırla</h2>
        <p>Bu işlem tüm biriken TL'yi, kartları ve geçmişi siler. Geri alınamaz.</p>

        {!confirming && (
          <button type="button" className="btn btn-danger" onClick={handleResetClick}>
            Tüm Verileri Sıfırla
          </button>
        )}

        {confirming && (
          <div className="confirm-row">
            <p className="confirm-text">Emin misin? Bu geri alınamaz.</p>
            <div className="confirm-actions">
              <button type="button" className="btn btn-danger" onClick={handleResetClick}>
                Evet, Sıfırla
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)}>
                Vazgeç
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Settings;
