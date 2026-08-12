import { ABANDON_LINE } from "../copy";

type AbandonedProps = {
  onContinue: () => void;
};

function Abandoned({ onContinue }: AbandonedProps) {
  return (
    <div className="screen abandoned-screen">
      <h1 className="screen-title">Bu Sefer Olmadı</h1>
      <p className="abandon-line">{ABANDON_LINE}</p>
      <button type="button" className="btn btn-primary btn-large" onClick={onContinue}>
        Ana Sayfaya Dön
      </button>
    </div>
  );
}

export default Abandoned;
