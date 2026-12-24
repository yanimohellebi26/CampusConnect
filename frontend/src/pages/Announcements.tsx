import { useState } from 'react';
import { demoOffers, demoReviews } from '../campus/demo';
import { matchesSearch } from '../lib/search';
import { FranceMap } from '../ui/FranceMap';
import { Empty, Filters, PageHead } from '../ui/parts';
import { OfferPoster, ReviewNote } from '../ui/posters';

const KINDS = ['Stage', 'Alternance', 'Retours'] as const;

export function Announcements() {
  const [search, setSearch] = useState('');
  const [kind, setKind] = useState<(typeof KINDS)[number] | null>(null);

  const offers = demoOffers().filter(
    (offer) =>
      (!kind || offer.kind === kind) &&
      matchesSearch(search, [offer.title, offer.company, offer.city, offer.description, ...offer.skills]),
  );
  const reviews = demoReviews().filter(
    (review) => (!kind || kind === 'Retours') && matchesSearch(search, [review.company, review.position, review.text]),
  );
  const notes = reviews.map((review) => <ReviewNote key={review.id} review={review} />);

  return (
    <>
      <PageHead
        title="Annonces"
        intro="Stages, alternances, et ce qu’en disent ceux qui y étaient. Entreprises inventées, pour l’exemple."
      />
      <Filters
        search={search}
        onSearch={setSearch}
        searchLabel="Métier, ville, langage"
        choices={KINDS}
        choice={kind}
        onChoice={setKind}
        allLabel="Tout"
      />
      {offers.length > 0 && (
        <div className="jobs">
          <div className="jobs__offers">
            {offers.map((offer) => (
              <OfferPoster key={offer.id} offer={offer} />
            ))}
          </div>
          <div className="jobs__side">
            <div className="jobs__map">
              <FranceMap offers={offers} />
            </div>
            {notes}
          </div>
        </div>
      )}
      {offers.length === 0 && reviews.length > 0 && <div className="jobs__notes">{notes}</div>}
      {offers.length + reviews.length === 0 && (
        <Empty title="Aucune annonce ne correspond">
          <p>Essayez une ville ou un langage, ou revoyez toutes les annonces.</p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setSearch('');
              setKind(null);
            }}
          >
            Tout revoir
          </button>
        </Empty>
      )}
    </>
  );
}
