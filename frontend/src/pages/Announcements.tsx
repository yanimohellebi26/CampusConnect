import { demoOffers, demoReviews, type Offer, type Review } from '../campus/demo';
import { useKeptOffers } from '../campus/kept';
import { offerPhoto } from '../campus/visuals';
import { of, plural, shortDate } from '../lib/format';
import { matchesSearch } from '../lib/search';
import { useUrlFilters } from '../lib/urlFilters';
import { Choices, FilterForm, SearchBox, SelectFilter } from '../ui/Filter';
import { Notice, PageTitle } from '../ui/parts';

const KINDS = ['Stage', 'Alternance'] as const;

function OfferRow({ offer, review }: { offer: Offer; review?: Review }) {
  const isKept = useKeptOffers((state) => state.ids.includes(offer.id));
  const toggle = useKeptOffers((state) => state.toggle);
  const photo = offerPhoto(offer.id);
  return (
    <li className="offer" id={offer.id}>
      <div className="offer__main">
        <h2 className="offer__title">{offer.title}</h2>
        <p className="quiet">
          {offer.company}, {offer.city}
        </p>
        <p className="offer__text">{offer.description}</p>
        <p className="offer__terms">
          <span>
            {offer.kind} de {offer.duration}
          </span>
          <span>{offer.pay}</span>
          {offer.posts > 1 && <span>{plural(offer.posts, 'poste')}</span>}
          <span>{offer.skills.join(', ')}</span>
        </p>
        <p className="offer__deadline">Candidature avant le {shortDate(offer.deadline)}</p>
        <div className="offer__actions">
          <button
            type="button"
            className="button button--small button--quiet"
            aria-pressed={isKept}
            onClick={() => toggle(offer.id)}
          >
            {isKept ? 'Offre gardée' : 'Garder l’offre'}
            <span className="sr-only"> : {offer.title}</span>
          </button>
          {review && <a href={`#${review.id}`}>Lire le retour {of(review.author)}</a>}
        </div>
      </div>
      {photo && <img className="offer__photo" src={photo.src} alt="" width={260} height={180} loading="lazy" />}
    </li>
  );
}

function Reviews({ reviews }: { reviews: Review[] }) {
  return (
    <section className="reviews">
      <h2>Ils y ont fait leur stage</h2>
      <ul>
        {reviews.map((review) => (
          <li key={review.id} id={review.id}>
            <h3>{review.company}</h3>
            <p className="quiet">
              {review.author}, {review.position.replace('Stage, ', '')}, {review.period.toLowerCase()}
            </p>
            <p className="reviews__text">{review.text}</p>
            <dl>
              <dt>Le mieux</dt>
              <dd>{review.good}</dd>
              <dt>Le moins bien</dt>
              <dd>{review.bad}</dd>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Announcements() {
  const { get, set, clear } = useUrlFilters();
  const search = get('q');
  const kind = get('type');
  const city = get('ville');
  const all = demoOffers().sort((a, b) => a.deadline.localeCompare(b.deadline));
  const reviews = demoReviews();
  const pool = all.filter(
    (offer) =>
      (!city || offer.city === city) &&
      matchesSearch(search, [offer.title, offer.company, offer.city, offer.description, ...offer.skills]),
  );
  const shown = pool.filter((offer) => !kind || offer.kind === kind);

  return (
    <div className="wrap">
      <PageTitle title="Stages et alternances" />
      <div className="results">
        <FilterForm>
          <SearchBox
            label="Rechercher une offre"
            placeholder="Métier, ville, langage"
            value={search}
            onChange={(value) => set('q', value)}
          />
          <Choices
            legend="Contrat"
            name="type"
            all="Tous"
            options={KINDS}
            value={kind}
            onChange={(value) => set('type', value)}
            count={(option) => pool.filter((offer) => !option || offer.kind === option).length}
          />
          <SelectFilter
            label="Ville"
            all="Toutes les villes"
            options={all.map((offer) => offer.city).sort()}
            value={city}
            onChange={(value) => set('ville', value)}
          />
        </FilterForm>
        <div>
          <div className="results__head">
            <p role="status">{plural(shown.length, 'offre')}</p>
            <p>Entreprises inventées</p>
          </div>
          {shown.length > 0 ? (
            <ul className="offerlist">
              {shown.map((offer) => (
                <OfferRow
                  key={offer.id}
                  offer={offer}
                  review={reviews.find((review) => review.company === offer.company)}
                />
              ))}
            </ul>
          ) : (
            <Notice title="Aucune offre ne correspond">
              <p>Essayez une autre ville ou un autre langage.</p>
              <button type="button" className="button button--quiet" onClick={clear}>
                Effacer les filtres
              </button>
            </Notice>
          )}
          <Reviews reviews={reviews} />
        </div>
      </div>
    </div>
  );
}
