import { useState } from 'react';
import { demoOffers, demoReviews } from '../campus/demo';
import { matchesSearch } from '../lib/search';
import { Empty, Filters, PageHead } from '../ui/parts';
import { OfferPoster, ReviewPoster } from '../ui/posters';
import { Wall, type WallItem } from '../ui/Wall';

const KINDS = ['Stage', 'Alternance', 'Retours'] as const;
const PAPERS = ['rose', 'paper', 'sky'] as const;

export function Announcements() {
  const [search, setSearch] = useState('');
  const [kind, setKind] = useState<(typeof KINDS)[number] | null>(null);

  const offers = demoOffers()
    .map((offer, index) => ({ offer, paper: PAPERS[index % PAPERS.length] }))
    .filter(
      ({ offer }) =>
        (!kind || offer.kind === kind) &&
        matchesSearch(search, [offer.title, offer.company, offer.city, offer.description, ...offer.skills]),
    )
    .map(({ offer, paper }): WallItem => ({
      key: offer.id,
      weight: 4,
      node: <OfferPoster offer={offer} paper={paper} />,
    }));
  const reviews = demoReviews()
    .filter(
      (review) =>
        (!kind || kind === 'Retours') && matchesSearch(search, [review.company, review.position, review.text]),
    )
    .map((review): WallItem => ({ key: review.id, weight: 3, node: <ReviewPoster review={review} /> }));

  // Un retour de stage entre deux offres.
  const items = Array.from({ length: Math.max(offers.length, reviews.length) }, (_, index) => [
    offers[index],
    reviews[index],
  ])
    .flat()
    .filter(Boolean);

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
      {items.length > 0 ? (
        <Wall items={items} widths={[4, 3, 4]} />
      ) : (
        <Empty title="Aucune annonce ne correspond">
          <p>Essayez une ville ou un langage, ou revoyez toutes les annonces.</p>
          <button
            type="button"
            className="btn btn--plain"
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
